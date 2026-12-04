'use client';

import Image from 'next/image';
import { ownersPhoto } from '@/lib/photos';
import { Language, SiteConfig } from '@/lib/types';

interface HeroProps {
  lang: Language;
  siteConfig: SiteConfig;
  onBookClick?: () => void;
  onExploreClick?: () => void;
}

export function Hero({ lang }: HeroProps) {
  const businessName = 'Roatan Pirates of the Caribbean Xtreme Canopy Zipline';

  return (
    <section id="inicio" aria-label={businessName} className="canopy-hero">
      <h1 className="sr-only">{businessName}</h1>
      <div className="canopy-hero-inner">
        <Image
          src={ownersPhoto.src}
          alt={ownersPhoto.alt[lang]}
          width={ownersPhoto.width}
          height={ownersPhoto.height}
          priority
          sizes="(max-width: 719px) and (orientation: portrait) 130vw, min(65vw, 100svh, 896px)"
          className="canopy-hero-portrait"
        />
        <picture className="contents">
          <source
            type="image/webp"
            srcSet="/brand/pirates-wordmark-384.webp 384w, /brand/pirates-wordmark.webp 960w"
            sizes="(max-width: 719px) and (orientation: portrait) min(55vw, 256px), min(37vw, 512px)"
          />
          <Image
            src="/brand/pirates-wordmark.png"
            alt={businessName}
            width={1774}
            height={887}
            loading="eager"
            fetchPriority="high"
            unoptimized
            className="canopy-hero-wordmark"
          />
        </picture>
      </div>
    </section>
  );
}
