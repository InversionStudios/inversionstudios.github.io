import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

const STUDIO_EASE = [0.16, 1, 0.3, 1] as const;

type GalleryCategory = 'All' | 'Landscape' | 'Aerial & FPV' | 'Color Graded';

interface SamplePhoto {
  id: string;
  src: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  subtitle: string;
  featured?: boolean;
}

const SAMPLE_PHOTOS: SamplePhoto[] = [
  {
    id: 'sunset-breakwater',
    src: '/assets/photos/sunset-breakwater.webp',
    title: 'Sunset Breakwater',
    category: 'Landscape',
    subtitle: 'Pink and amber sky over calm ocean water',
    featured: true,
  },
  {
    id: 'midnight-avenue',
    src: '/assets/gallery/midnight-avenue.jpg',
    title: 'Midnight Avenue',
    category: 'Aerial & FPV',
    subtitle: 'Top-down night flight over a city street',
  },
  {
    id: 'city-lights',
    src: '/assets/gallery/city-lights.jpg',
    title: 'City Lights',
    category: 'Aerial & FPV',
    subtitle: 'Rising toward the distant skyline',
  },
  {
    id: 'night-boulevard',
    src: '/assets/gallery/night-boulevard.jpg',
    title: 'Night Boulevard',
    category: 'Aerial & FPV',
    subtitle: 'A long, lit avenue seen from above',
  },
  {
    id: 'harbor-dusk',
    src: '/assets/photos/harbor-dusk.webp',
    title: 'Harbor at Dusk',
    category: 'Landscape',
    subtitle: 'Boats resting beneath the evening hills',
  },
  {
    id: 'breakwater-graded',
    src: '/assets/gallery/breakwater-graded.jpg',
    title: 'Breakwater, Graded',
    category: 'Color Graded',
    subtitle: 'Warm, high-contrast edit of the sunset pier',
  },
];

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Landscape',
  'Aerial & FPV',
  'Color Graded',
];

interface SampleGalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SampleGalleryModal({
  isOpen,
  onClose,
}: SampleGalleryModalProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const filteredPhotos = useMemo(() => {
    if (selectedCategory === 'All') return SAMPLE_PHOTOS;
    return SAMPLE_PHOTOS.filter((photo) => photo.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    if (!isOpen) {
      setLightboxIndex(null);
      return;
    }

    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 40);

    return () => {
      window.clearTimeout(focusTimer);
      lastFocusedRef.current?.focus?.();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setLightboxIndex(null);
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab') {
        const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables || focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
        return;
      }
      if (e.key === 'Escape') {
        if (lightboxIndex !== null) {
          setLightboxIndex(null);
        } else {
          onClose();
        }
      } else if (lightboxIndex !== null && filteredPhotos.length > 0) {
        if (e.key === 'ArrowRight') {
          setLightboxIndex((prev) =>
            prev === null ? 0 : (prev + 1) % filteredPhotos.length
          );
        } else if (e.key === 'ArrowLeft') {
          setLightboxIndex((prev) =>
            prev === null
              ? 0
              : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
          );
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, lightboxIndex, filteredPhotos.length, onClose]);

  const activeLightboxPhoto =
    isOpen && lightboxIndex !== null
      ? filteredPhotos[lightboxIndex] ?? null
      : null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="sample-gallery-dialog"
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Sample photos gallery"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: STUDIO_EASE }}
          className="fixed inset-0 z-50 flex flex-col bg-[#0B0E14]/96 text-white backdrop-blur-md"
        >
      {/* Top Gallery Bar */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-6 py-4 sm:px-10 lg:px-14">
          <div className="flex items-baseline gap-3">
            <h2 className="text-lg font-semibold tracking-tight text-white">
              Sample Photos
            </h2>
            <span className="text-xs text-slate-400 tabular-nums">
              {filteredPhotos.length}{' '}
              {filteredPhotos.length === 1 ? 'photograph' : 'photographs'}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {activeLightboxPhoto && (
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to Grid</span>
              </button>
            )}

            <button
              type="button"
              ref={closeButtonRef}
              onClick={onClose}
              aria-label="Close sample photos gallery"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/10 hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Scrollable Grid OR Focused Lightbox */}
      {activeLightboxPhoto ? (
        <div className="flex flex-1 flex-col items-center justify-between px-4 py-6 sm:px-10 lg:px-14 overflow-hidden">
          <div className="relative flex flex-1 w-full max-w-6xl items-center justify-center min-h-0">
            <button
              type="button"
              onClick={() =>
                setLightboxIndex((prev) =>
                  prev === null
                    ? 0
                    : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
                )
              }
              aria-label="Previous photograph"
              className="absolute left-0 sm:left-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-black/80 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <AnimatePresence mode="wait">
              <motion.img
                key={activeLightboxPhoto.id}
                src={activeLightboxPhoto.src}
                alt={activeLightboxPhoto.title}
                referrerPolicy="no-referrer"
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.985 }}
                transition={{ duration: 0.22, ease: STUDIO_EASE }}
                className="max-h-[72vh] w-auto max-w-full rounded-xl object-contain shadow-[0_24px_60px_rgba(0,0,0,0.65)] select-none"
              />
            </AnimatePresence>

            <button
              type="button"
              onClick={() =>
                setLightboxIndex((prev) =>
                  prev === null ? 0 : (prev + 1) % filteredPhotos.length
                )
              }
              aria-label="Next photograph"
              className="absolute right-0 sm:right-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-black/80 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-sm">
            <span className="font-medium text-white">
              {activeLightboxPhoto.title}
            </span>
            <span aria-hidden="true" className="text-slate-500">
              ·
            </span>
            <span className="text-slate-300">
              {activeLightboxPhoto.category}
            </span>
            <span aria-hidden="true" className="text-slate-500">
              ·
            </span>
            <span className="text-slate-400">
              {activeLightboxPhoto.subtitle}
            </span>
          </div>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-10 sm:py-8 lg:px-14">
          <div className="mx-auto max-w-[1440px]">
            {/* Filter Controls */}
            <div
              role="group"
              aria-label="Filter sample photos by category"
              className="mb-6 inline-flex flex-wrap items-center gap-1 rounded-lg bg-white/[0.06] p-1"
            >
              {CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(category);
                      setLightboxIndex(null);
                    }}
                    className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-white text-[#0B0E14]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Responsive Sample Photos Grid */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredPhotos.map((photo, index) => (
                <motion.button
                  key={`${selectedCategory}-${photo.id}`}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.04,
                    ease: STUDIO_EASE,
                  }}
                  className={`group relative overflow-hidden rounded-xl bg-[#141923] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    photo.featured && selectedCategory === 'All'
                      ? 'sm:col-span-2 aspect-[16/9] sm:aspect-[2/1] lg:aspect-[16/9]'
                      : 'aspect-[4/3]'
                  }`}
                >
                  {!failedImages[photo.id] ? (
                    <img
                      src={photo.src}
                      alt={photo.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [photo.id]: true,
                        }))
                      }
                      className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#182030] text-xs text-slate-400">
                      {photo.title}
                    </div>
                  )}

                  {/* Measured Bottom Gradient Scrim & Unboxed Caption */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <p className="text-sm font-medium text-white">
                      {photo.title}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-300">
                      {photo.category} · {photo.subtitle}
                    </p>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
