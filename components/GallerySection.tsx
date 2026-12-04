'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import type { GalleryItem, Language } from '@/lib/types';
import { translations } from '@/lib/translations';

interface GallerySectionProps {
  lang: Language;
  gallery: GalleryItem[];
}

export function GallerySection({ lang, gallery }: GallerySectionProps) {
  const labels = translations[lang].gallery;
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeItemId, setActiveItemId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const categoryLabels = {
    tirolesas: labels.ziplines,
    plataformas: labels.platforms,
    visitantes: labels.visitors,
    paisajes: labels.landscapes,
    animales: labels.animals,
    guias: labels.guides,
    equipo: labels.crew,
    instalaciones: labels.facilities,
    videos: labels.videos,
  };
  const categories = new Set<string>(gallery.map((item) => item.category));
  if (gallery.some((item) => item.type === 'video')) categories.add('videos');
  const filters = [
    ['all', labels.all],
    ...Object.entries(categoryLabels).filter(([key]) => categories.has(key)),
  ];
  const items = selectedCategory === 'all' ? gallery : gallery.filter((item) =>
    selectedCategory === 'videos' ? item.type === 'video' : item.category === selectedCategory
  );
  const index = items.findIndex((item) => item.id === activeItemId);
  const activeItem = items[index];
  const isOpen = Boolean(activeItem);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true });
    };
  }, [isOpen]);

  function step(direction: number) {
    const nextIndex = (index + direction + items.length) % items.length;
    setActiveItemId(items[nextIndex].id);
  }

  return (
    <section id="galeria" className="adventure-gallery" aria-labelledby="park-photos-title">
      <div className="adventure-gallery-inner">
        <div className="adventure-gallery-heading">
          <h2 id="park-photos-title">{lang === 'es' ? 'El parque en fotos' : 'The park in photos'}</h2>
          <Link href="/reservar" className="btn-gold-outline rounded-full px-5 py-2.5 text-sm font-semibold">
            {lang === 'es' ? 'Reservar aventura' : 'Book adventure'}
          </Link>
        </div>
        <div className="adventure-gallery-filters" role="group" aria-label={lang === 'es' ? 'Categorías de la galería' : 'Gallery categories'}>
          {filters.map(([key, label]) => (
            <button key={key} type="button" aria-pressed={key === selectedCategory} onClick={() => setSelectedCategory(key)}>
              {label}
            </button>
          ))}
        </div>

        <ul className="adventure-photo-grid">
          {items.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                className="adventure-photo-card"
                aria-haspopup="dialog"
                aria-label={item.title[lang]}
                onClick={() => setActiveItemId(item.id)}
              >
                <span className="adventure-photo-image">
                  <Image
                    src={item.imageUrl}
                    alt={item.title[lang]}
                    fill
                    sizes="(max-width: 560px) 94vw, (max-width: 899px) 47vw, (max-width: 1199px) 31vw, 310px"
                    className="object-contain object-center"
                    draggable={false}
                  />
                  {item.type === 'video' && <span className="adventure-video-mark"><Play className="h-4 w-4" /></span>}
                </span>
                <span className="adventure-photo-caption">
                  <span>{categoryLabels[item.category]}</span>
                  <strong>{item.title[lang]}</strong>
                </span>
              </button>
            </li>
          ))}
        </ul>
        {!items.length && <p className="py-6 text-slate-300">{lang === 'es' ? 'Todavía no hay fotos en esta categoría.' : 'There are no photos in this category yet.'}</p>}
      </div>

      {activeItem && (
        <dialog
          ref={dialogRef}
          id="gallery-lightbox"
          className="adventure-lightbox"
          aria-label={activeItem.title[lang]}
          onCancel={(event) => {
            event.preventDefault();
            setActiveItemId(null);
          }}
          onKeyDown={(event) => {
            if (event.target instanceof HTMLVideoElement) return;
            if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
              event.preventDefault();
              step(event.key === 'ArrowLeft' ? -1 : 1);
            }
          }}
        >
          <button type="button" className="adventure-lightbox-close" onClick={() => setActiveItemId(null)} aria-label={lang === 'es' ? 'Cerrar' : 'Close'}><X className="h-5 w-5" /></button>
          {items.length > 1 && <button type="button" className="adventure-lightbox-arrow is-left" onClick={() => step(-1)} aria-label={lang === 'es' ? 'Anterior' : 'Previous'}><ChevronLeft className="h-6 w-6" /></button>}
          <div className="adventure-lightbox-panel">
            <div className="adventure-lightbox-media">
              {activeItem.type === 'video' && activeItem.videoUrl
                ? <video src={activeItem.videoUrl} controls autoPlay playsInline className="h-full w-full object-contain" />
                : <Image src={activeItem.imageUrl} alt={activeItem.title[lang]} fill sizes="95vw" className="object-contain" priority />}
            </div>
            <div className="adventure-lightbox-info">
              <div aria-live="polite">
                <span>{categoryLabels[activeItem.category]}</span>
                <h3>{activeItem.title[lang]}</h3>
                <p>{index + 1} / {items.length}</p>
              </div>
              <Link href="/reservar">{lang === 'es' ? 'Quiero vivir esta aventura' : 'I want this adventure'}<ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
          {items.length > 1 && <button type="button" className="adventure-lightbox-arrow is-right" onClick={() => step(1)} aria-label={lang === 'es' ? 'Siguiente' : 'Next'}><ChevronRight className="h-6 w-6" /></button>}
        </dialog>
      )}
    </section>
  );
}
