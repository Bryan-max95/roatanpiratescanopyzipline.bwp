'use client';

import Image from 'next/image';
import { homePhoto } from '@/lib/photos';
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
    <section
      id="inicio"
      aria-label={businessName}
      className="relative flex flex-col items-start overflow-hidden bg-[#090e15] pt-[88px] sm:min-h-[86vh] sm:pb-12 sm:pt-[104px] lg:min-h-[92vh]"
    >
      <div className="relative order-last aspect-[4978/3120] w-full select-none sm:absolute sm:inset-0 sm:aspect-auto">
        <Image
          src={homePhoto}
          alt={lang === 'es' ? 'Grupo vestido de piratas bajo el letrero de bienvenida al canopy de Roatán' : 'Group in pirate costumes beneath the welcome sign at the Roatan canopy'}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
          referrerPolicy="no-referrer"
        />
      </div>

      <h1 className="sr-only">{businessName}</h1>

      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] items-center justify-start px-3 sm:px-7 lg:px-12 xl:px-16">
        <div className="relative mx-auto aspect-[1774/887] w-[54vw] max-w-[260px] sm:mx-0 sm:w-[36vw] sm:max-w-[480px]">
          <Image
            src="/brand/pirates-wordmark.png"
            alt={businessName}
            fill
            priority
            sizes="(max-width: 480px) 54vw, (max-width: 639px) 260px, (max-width: 1333px) 36vw, 480px"
            className="object-contain"
          />
        </div>
      </div>
    </section>
  );
}
