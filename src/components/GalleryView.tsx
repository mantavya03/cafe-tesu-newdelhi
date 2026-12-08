import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import {
  CAFE_TESU_INFO,
  CAFE_TESU_PHOTOS,
  GALLERY_PHOTOS,
  IMAGE_CREDITS,
} from '../data/cafeTesuData';
import { EditorialFade, StaggerHeadline } from './Reveal';

export function GalleryView() {
  const [filter, setFilter] = useState<'all' | 'plates' | 'coffee'>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const visiblePhotos =
    filter === 'all' ? GALLERY_PHOTOS : GALLERY_PHOTOS.filter((p) => p.category === filter);

  const authenticCredits = IMAGE_CREDITS.filter((item) => item.isAuthenticTesu);
  const representativeCredits = IMAGE_CREDITS.filter((item) => !item.isAuthenticTesu);

  const closeLightbox = () => {
    setLightboxIdx(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  useEffect(() => {
    if (lightboxIdx === null) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % visiblePhotos.length));
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIdx, visiblePhotos.length]);

  return (
    <main id="main-content" tabIndex={-1} className="bg-[#F8F2E5] text-[#03090D] outline-none">
      {/* Header Banner */}
      <section className="relative w-full h-[440px] sm:h-[520px] lg:h-[600px] bg-[#03090D] overflow-hidden flex items-center justify-center text-center px-6">
        <img
          src={CAFE_TESU_PHOTOS.pancakesBerriesHero.src}
          alt={CAFE_TESU_PHOTOS.pancakesBerriesHero.alt}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/55" aria-hidden="true" />
        <div className="relative z-10 max-w-3xl pt-12">
          <span className="tesu-kicker text-[#F8F2E5]/90 block mb-3">Gallery</span>
          <StaggerHeadline
            as="h1"
            text="Atmosphere built through light and warmth"
            className="text-[#F8F2E5] text-[clamp(2rem,4.4vw,3.5rem)]"
          />
        </div>
        <p className="absolute bottom-4 inset-x-6 sm:inset-x-auto sm:right-6 z-10 text-center sm:text-right font-display text-[10px] tracking-[0.1em] uppercase text-[#F8F2E5]/80">
          Representative brunch photography · {CAFE_TESU_PHOTOS.pancakesBerriesHero.creditLabel}
        </p>
      </section>

      <section className="max-w-[1280px] mx-auto px-6 sm:px-10 py-14 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-[#03090D]/15">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: 'All Photographs' },
                { id: 'plates', label: 'Pastries & Brunch' },
                { id: 'coffee', label: 'Coffee & Bar' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setFilter(tab.id);
                  setLightboxIdx(null);
                }}
                className={`px-4 py-2 rounded-[2.5px] font-display text-[11px] uppercase tracking-[0.12em] cursor-pointer transition-colors whitespace-nowrap ${
                  filter === tab.id
                    ? 'bg-[#03090D] text-[#F8F2E5]'
                    : 'border border-[#03090D]/20 text-[#03090D] hover:bg-[#03090D]/5'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <a
            href={CAFE_TESU_INFO.links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-display text-[11px] uppercase tracking-[0.12em] text-[#03090D] hover:opacity-70 whitespace-nowrap"
          >
            Follow @cafetesu on Instagram <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        <p className="pt-6 font-body text-[13px] text-[#03090D]/75 max-w-2xl">
          Genuine Café Tesu Essex Farms interior and table photography appears across the Home, About, and Location pages. The curated studies below present licensed representative culinary and beverage pairings that complement our menu categories.
        </p>

        {/* Editorial Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-8">
          {visiblePhotos.map((photo, idx) => (
            <EditorialFade key={photo.id} delay={idx * 0.04}>
              <button
                type="button"
                onClick={(e) => {
                  lastTriggerRef.current = e.currentTarget;
                  setLightboxIdx(idx);
                }}
                className="group w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#03090D]"
              >
                <div className="relative aspect-[4/5] w-full rounded-[4px] overflow-hidden bg-[#03090D]/10">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-[2.5px] bg-[#03090D]/75 text-[#F8F2E5] font-display text-[9px] tracking-[0.1em] uppercase">
                    {photo.isAuthenticTesu ? 'Café Tesu Photo' : 'Representative Visual'}
                  </span>
                </div>
                <p className="mt-3 font-body text-[13px] text-[#03090D]/90">{photo.caption}</p>
                <p className="mt-0.5 font-display text-[10px] tracking-[0.08em] uppercase text-[#03090D]/55">
                  {photo.creditLabel}
                </p>
              </button>
            </EditorialFade>
          ))}
        </div>

        {/* Photography & Licensing Attribution Directory */}
        <div className="mt-20 pt-12 border-t border-[#03090D]/15" id="photo-credits">
          <div className="max-w-2xl mb-10">
            <span className="tesu-kicker text-[#03090D]/60 block mb-2">
              Image Provenance &amp; Licensing
            </span>
            <h2 className="tesu-display-heading text-[#03090D] text-[24px] sm:text-[30px] mb-3">
              Photography &amp; Attribution Credits
            </h2>
            <p className="font-body text-[14px] leading-[1.6] text-[#03090D]/75">
              This project distinguishes genuine Café Tesu photography from Wikimedia Commons representative culinary and coffee studies. Generic licensed photography is never presented as an actual Café Tesu kitchen photograph.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <h3 className="font-display text-[12px] tracking-[0.12em] uppercase text-[#03090D] pb-3 border-b border-[#03090D]/15 mb-4">
                Genuine Café Tesu Photographs ({authenticCredits.length})
              </h3>
              <ul className="flex flex-col gap-3">
                {authenticCredits.map((item) => (
                  <li key={item.id} className="pb-3 border-b border-[#03090D]/10 text-[13px] font-body">
                    <div className="text-[#03090D] font-medium">{item.caption}</div>
                    <div className="text-[#03090D]/65 text-[12px] mt-0.5">{item.creditLabel}</div>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-[12px] tracking-[0.12em] uppercase text-[#03090D] pb-3 border-b border-[#03090D]/15 mb-4">
                Representative Culinary &amp; Coffee Studies ({representativeCredits.length})
              </h3>
              <ul className="flex flex-col gap-3">
                {representativeCredits.map((item) => (
                  <li key={item.id} className="pb-3 border-b border-[#03090D]/10 text-[13px] font-body">
                    <div className="text-[#03090D] font-medium">{item.caption}</div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-[#03090D]/70 mt-0.5">
                      <span>{item.creditLabel}</span>
                      {item.license && <span>· {item.license}</span>}
                      {item.sourceUrl && (
                        <a
                          href={item.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 underline underline-offset-2 text-[#03090D] hover:opacity-70"
                        >
                          Source <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxIdx !== null && visiblePhotos[lightboxIdx] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${visiblePhotos[lightboxIdx].caption} (${lightboxIdx + 1} of ${visiblePhotos.length})`}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              closeLightbox();
            }
          }}
          className="fixed inset-0 z-50 bg-black/90 flex flex-col sm:flex-row items-center justify-center p-4 sm:p-8 gap-4"
        >
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeLightbox}
            aria-label="Close image preview"
            className="absolute top-5 right-5 p-2.5 text-white border border-white/25 rounded-[2.5px] hover:bg-white/15 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() =>
              setLightboxIdx((lightboxIdx - 1 + visiblePhotos.length) % visiblePhotos.length)
            }
            aria-label="Previous image"
            className="hidden sm:inline-flex p-3 text-white border border-white/25 rounded-full hover:bg-white/15 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </button>

          <div className="max-w-3xl max-h-[78vh] flex flex-col items-center gap-2.5">
            <img
              src={visiblePhotos[lightboxIdx].src}
              alt={visiblePhotos[lightboxIdx].alt}
              className="max-h-[62vh] sm:max-h-[68vh] w-auto object-contain rounded-[4px]"
            />
            <p className="font-body text-[13px] text-[#F8F2E5]/95 text-center">
              {visiblePhotos[lightboxIdx].caption}
            </p>
            <p className="font-display text-[10px] tracking-[0.1em] uppercase text-[#F8F2E5]/70 text-center">
              {visiblePhotos[lightboxIdx].creditLabel}
              {visiblePhotos[lightboxIdx].license ? ` · ${visiblePhotos[lightboxIdx].license}` : ''}
            </p>
            <div className="flex sm:hidden items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx - 1 + visiblePhotos.length) % visiblePhotos.length)
                }
                aria-label="Previous image mobile"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-white border border-white/25 rounded-full hover:bg-white/15 cursor-pointer font-display text-[10px] uppercase tracking-[0.1em]"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Prev
              </button>
              <span className="font-display text-[11px] text-[#F8F2E5]/75 tabular-nums">
                {lightboxIdx + 1} / {visiblePhotos.length}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % visiblePhotos.length)}
                aria-label="Next image mobile"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-white border border-white/25 rounded-full hover:bg-white/15 cursor-pointer font-display text-[10px] uppercase tracking-[0.1em]"
              >
                Next <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setLightboxIdx((lightboxIdx + 1) % visiblePhotos.length)}
            aria-label="Next image"
            className="hidden sm:inline-flex p-3 text-white border border-white/25 rounded-full hover:bg-white/15 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
          >
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      )}
    </main>
  );
}
