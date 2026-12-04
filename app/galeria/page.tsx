'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useAppStore } from '@/lib/store';
import { PageHeader } from '@/components/PageHeader';
import { GallerySection } from '@/components/GallerySection';
import { ownersPhoto } from '@/lib/photos';

export default function GaleriaPage() {
  const { lang, gallery } = useAppStore();
  const galleryItems = gallery.filter((item) => item.id !== 'local-gallery-video');

  return (
    <div className="bg-[#070b10] min-h-screen">
      {/* Page Header */}
      <PageHeader
        lang={lang}
        badge={lang === 'es' ? 'Recuerdos de Aventura' : 'Adventure Memories'}
        title={
          lang === 'es'
            ? 'Galería de fotos'
            : 'Photo gallery'
        }
        subtitle={
          lang === 'es'
            ? 'Conoce a los dueños del canopy y recorre el parque en fotos, desde las plataformas hasta los encuentros con animales.'
            : 'Meet the owners and explore the park in photos, from the treetop platforms to encounters with island wildlife.'
        }
        breadcrumbs={[
          {
            label: lang === 'es' ? 'Galería' : 'Gallery'
          }
        ]}
      />

      <section aria-labelledby="owners-story" className="border-b border-[#c5a059]/20 bg-[#0c1518] py-9 sm:py-14">
        <div className="mx-auto grid max-w-5xl items-center gap-7 px-5 sm:px-8 md:grid-cols-[.85fr_1.15fr] md:gap-14">
          <div className="md:col-start-2 md:row-start-1">
            <p className="eyebrow">{lang === 'es' ? 'Nuestra historia' : 'Our story'}</p>
            <h2 id="owners-story" className="mt-3 font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
              {lang === 'es' ? 'Los dueños del canopy' : 'The owners behind the canopy'}
            </h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-gray-300">
              {lang === 'es'
                ? 'Los dueños de Pirates Canopy & Zipline querían compartir una vista distinta de Roatán, desde las copas de sus árboles. El recorrido empieza bajo el letrero de bienvenida donde posan en esta foto.'
                : 'The owners of Pirates Canopy & Zipline wanted to share a different view of Roatan from the treetops. The tour begins beneath the welcome sign where they stand in this photograph.'}
            </p>
            <p className="mt-3 max-w-lg text-base leading-7 text-gray-300">
              {lang === 'es'
                ? 'Hoy, guías de la isla acompañan a los visitantes de plataforma en plataforma. Desde lo alto del bosque se alcanza a ver el Caribe.'
                : 'Today, island guides accompany visitors from platform to platform. From high in the forest, the trees open up to a view of the Caribbean.'}
            </p>
            <a href="#galeria" className="mt-6 inline-block font-semibold text-[#e8c56c] underline decoration-[#c5a059]/60 underline-offset-4">
              {lang === 'es' ? 'Ver las fotos del parque' : 'View the park photos'}
            </a>
          </div>
          <Image
            src={ownersPhoto.src}
            alt={ownersPhoto.alt[lang]}
            width={ownersPhoto.width}
            height={ownersPhoto.height}
            sizes="(max-width: 440px) 90vw, 365px"
            className="mx-auto block h-auto w-full max-w-[23rem] rounded-lg border border-[#c5a059]/35 md:col-start-1 md:row-start-1"
          />
        </div>
      </section>

      <GallerySection
        lang={lang}
        gallery={galleryItems}
      />

      {/* Canopy visit invitation */}
      <section className="py-16 bg-[#0c131c] border-t border-[#c5a059]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#111923] border border-[#c5a059]/30 rounded-3xl p-8 sm:p-12">
            <div className="max-w-3xl">
              <span className="text-xs font-bold text-[#c5a059] uppercase tracking-widest block mb-2">
                {lang === 'es' ? 'Visita nuestro canopy' : 'Visit our canopy'}
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-4">
                {lang === 'es'
                  ? 'Vive la aventura desde las alturas de Roatán'
                  : 'Experience Roatan from above'}
              </h2>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-6">
                {lang === 'es'
                  ? 'Ven a conocer Pirates of the Caribbean Zipline y disfruta una experiencia inolvidable entre la naturaleza tropical, las vistas del Caribe y la emoción de nuestro canopy en Roatán.'
                  : 'Visit Pirates of the Caribbean Zipline for an unforgettable experience surrounded by tropical nature, Caribbean views and the excitement of our Roatan canopy adventure.'}
              </p>
              <Link
                href="/reservar"
                className="btn-gold-outline inline-flex rounded-full px-8 py-3.5 text-xs font-bold uppercase tracking-widest"
              >
                {lang === 'es' ? 'Planifica tu visita' : 'Plan your visit'}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
