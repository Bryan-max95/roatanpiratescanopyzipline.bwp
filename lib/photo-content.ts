import { initialGallery, initialTours } from './data';
import { retiredGalleryIds, visitorGallery } from './gallery-photos';
import type { GalleryItem, TourPackage } from './types';

// A saved revision belongs to one collection so editing tours cannot mark the gallery as updated.
export const photoRevisionPrefix = 'lightroom_photos_v1_';
export const galleryPhotoRevision = 'gallery_photos_v2';
export const galleryCaptionRevision = 'gallery_captions_v3';

const updatedCaptionIds = new Set([
  'lightroom-home', 'lightroom-DSC_0004', 'lightroom-DSC_0198', 'lightroom-DSC_0220',
  'lightroom-DSC_0222', 'lightroom-DSC_0230', 'gallery-sloth-visit', 'gallery-guinea-pig-visit',
  'gallery-capuchin-visit', 'gallery-scarlet-macaw-visit', 'gallery-cruise-port-welcome',
]);
const updatedCaptions = new Map(initialGallery.filter((item) => updatedCaptionIds.has(item.id)).map((item) => [item.id, item]));

export function refreshSavedGalleryCaptions(saved: unknown) {
  if (!Array.isArray(saved)) return saved;
  return saved.map((item: GalleryItem) => {
    const caption = updatedCaptions.get(item.id);
    return caption ? { ...item, title: caption.title, category: caption.category } : item;
  });
}

export function refreshSavedGallery(saved: unknown) {
  if (!Array.isArray(saved)) return saved;
  const existingIds = new Set(saved.map((item: GalleryItem) => item.id));
  return [
    ...saved.filter((item: GalleryItem) => !retiredGalleryIds.has(item.id)),
    ...visitorGallery.filter((item) => !existingIds.has(item.id)),
  ];
}

const previousPoster = '/image/homeweb.jpeg';
const previousTourImages: Record<string, string> = {
  'canopy-extrem-classic': previousPoster,
  'zipline-eco-sanctuary': '/image/WhatsApp%20Image%202026-09-21%20at%208.25.05%20PM.jpeg'
};

function isPreviousGalleryPhoto(item: GalleryItem) {
  return item.type === 'image' && /^local-gallery-\d+$/.test(item.id) && (
    item.imageUrl === previousPoster || /^\/image\/WhatsApp Image 2026-09-21 at 8\.25\.\d{2} PM(?: \(\d\))?\.jpeg$/.test(item.imageUrl.replace(/%20/g, ' '))
  );
}

function refreshGallery(saved: GalleryItem[]) {
  const savedById = new Map(saved.map((item) => [item.id, item]));
  const currentPhotos = initialGallery.filter((item) => item.type === 'image');
  const currentIds = new Set(currentPhotos.map((item) => item.id));
  const photos = currentPhotos.map((photo) => {
    const existing = savedById.get(photo.id);
    if (!existing) return photo;
    if (!isPreviousGalleryPhoto(existing)) return existing;

    const number = Number(existing.id.slice('local-gallery-'.length));
    const previousCategory = number <= 10 ? 'paisajes' : number <= 23 ? 'visitantes' : 'instalaciones';
    return {
      ...existing, imageUrl: photo.imageUrl,
      isFeatured: existing.isFeatured === (number <= 12) ? photo.isFeatured : existing.isFeatured,
      category: existing.category === previousCategory ? photo.category : existing.category,
      title: {
        es: existing.title.es === `Experiencia auténtica en Roatán · ${number}` ? photo.title.es : existing.title.es,
        en: existing.title.en === `Authentic Roatan experience · ${number}` ? photo.title.en : existing.title.en
      }
    };
  });
  const poster = initialGallery.find((item) => item.id === 'local-gallery-video')?.imageUrl;
  const remaining = saved.filter((item) => !currentIds.has(item.id) && !retiredGalleryIds.has(item.id) && !isPreviousGalleryPhoto(item));
  return [...photos, ...remaining.map((item) => (
    item.type === 'video' && item.imageUrl === previousPoster && poster ? { ...item, imageUrl: poster } : item
  ))];
}

export function refreshSavedPhotos(key: string, value: unknown) {
  if (!Array.isArray(value)) return value;
  if (key === 'gallery') return refreshGallery(value);
  if (key === 'tours') return value.map((tour: TourPackage) => {
    if (tour.imageUrl !== previousTourImages[tour.id]) return tour;
    const replacement = initialTours.find((item) => item.id === tour.id);
    return replacement ? { ...tour, imageUrl: replacement.imageUrl } : tour;
  });
  return value;
}
