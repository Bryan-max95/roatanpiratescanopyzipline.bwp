import { NextResponse } from 'next/server';
import { audit, db } from '@/lib/db';
import { requireUser } from '@/lib/auth';
import { apiError } from '@/lib/api-response';
import { initialSiteConfig, initialTours, initialPrices, initialGallery, initialFaqs } from '@/lib/data';
import { withoutRetiredGalleryPhotos } from '@/lib/gallery-photos';
import { galleryCaptionRevision, galleryPhotoRevision, photoRevisionPrefix, refreshSavedGallery, refreshSavedGalleryCaptions, refreshSavedPhotos } from '@/lib/photo-content';

export const runtime = 'nodejs';

const allowedKeys = new Set(['siteConfig', 'tours', 'prices', 'gallery', 'faqs']);

export async function GET() {
  try {
    if (!process.env.DATABASE_URL) {
      return NextResponse.json({ siteConfig: initialSiteConfig, tours: initialTours, prices: initialPrices, gallery: initialGallery, faqs: initialFaqs });
    }
    const result = await db.query<{ key: string; value: unknown; photos_current: boolean; gallery_current: boolean; captions_current: boolean }>(
      `SELECT key, value, EXISTS (
         SELECT 1 FROM schema_migrations WHERE version = $1 || site_content.key
       ) AS photos_current, EXISTS (
         SELECT 1 FROM schema_migrations WHERE version = $2
       ) AS gallery_current, EXISTS (
         SELECT 1 FROM schema_migrations WHERE version = $3
       ) AS captions_current FROM site_content`, [photoRevisionPrefix, galleryPhotoRevision, galleryCaptionRevision]
    );
    return NextResponse.json(Object.fromEntries(result.rows.map((row) => {
      if (row.key === 'gallery') {
        const gallery = row.captions_current || row.gallery_current
          ? row.value
          : row.photos_current ? refreshSavedGallery(row.value) : refreshSavedPhotos(row.key, row.value);
        const updated = row.captions_current ? gallery : refreshSavedGalleryCaptions(gallery);
        return [row.key, Array.isArray(updated) ? withoutRetiredGalleryPhotos(updated) : updated];
      }
      return [row.key, row.photos_current ? row.value : refreshSavedPhotos(row.key, row.value)];
    })));
  } catch (error) {
    return apiError(error);
  }
}

export async function PUT(request: Request) {
  try {
    const user = await requireUser();
    const body = await request.json();
    const key = String(body.key ?? '');
    if (!allowedKeys.has(key) || body.value === undefined) return NextResponse.json({ error: 'Invalid content payload' }, { status: 400 });
    await db.query(
      `WITH saved AS (
         INSERT INTO site_content (key, value, updated_by) VALUES ($1, $2::jsonb, $3)
         ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_by = EXCLUDED.updated_by, updated_at = now()
         RETURNING key
       ) INSERT INTO schema_migrations(version)
         SELECT CASE WHEN key = 'gallery' THEN $5 ELSE $4 || key END
         FROM saved WHERE key IN ('gallery', 'tours') ON CONFLICT DO NOTHING`,
      [key, JSON.stringify(body.value), user.id, photoRevisionPrefix, galleryCaptionRevision]
    );
    await audit(user.id, 'updated', 'site_content', key);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return apiError(error);
  }
}
