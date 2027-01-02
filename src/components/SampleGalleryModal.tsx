import {
  createContext,
  memo,
  use,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';

const STUDIO_EASE = [0.16, 1, 0.3, 1] as const;

type GalleryCategory = 'All' | 'Landscape' | 'Aerial & FPV' | 'Color Graded';

interface SamplePhoto {
  id: string;
  src: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  subtitle: string;
  width: number;
  height: number;
  featured?: boolean;
}

const SAMPLE_PHOTOS: SamplePhoto[] = [
  {
    id: 'sunset-breakwater',
    src: '/assets/photos/sunset-breakwater.webp',
    title: 'Sunset Breakwater',
    category: 'Landscape',
    subtitle: 'Pink and amber sky over calm ocean water',
    width: 2400,
    height: 1801,
    featured: true,
  },
  {
    id: 'coast-cove',
    src: '/assets/photos/coast-cove.webp',
    title: 'Coastal Cove',
    category: 'Aerial & FPV',
    subtitle: 'Green cliffs wrapping a quiet turquoise cove',
    width: 1600,
    height: 900,
  },
  {
    id: 'city-dusk',
    src: '/assets/photos/city-dusk.webp',
    title: 'City at Dusk',
    category: 'Aerial & FPV',
    subtitle: 'Neighborhood lights coming on from above',
    width: 1600,
    height: 900,
  },
  {
    id: 'midnight-avenue',
    src: '/assets/gallery/midnight-avenue.jpg',
    title: 'Midnight Avenue',
    category: 'Aerial & FPV',
    subtitle: 'Top-down night flight over a city street',
    width: 960,
    height: 540,
  },
  {
    id: 'harbor-dusk',
    src: '/assets/photos/harbor-dusk.webp',
    title: 'Harbor at Dusk',
    category: 'Landscape',
    subtitle: 'Boats resting beneath the evening hills',
    width: 1600,
    height: 1600,
  },
  {
    id: 'lake-reflection',
    src: '/assets/photos/lake-reflection.webp',
    title: 'Mountain Lake',
    category: 'Landscape',
    subtitle: 'Peak and pine trees mirrored in still water',
    width: 1200,
    height: 1600,
  },
  {
    id: 'breakwater-graded',
    src: '/assets/gallery/breakwater-graded.jpg',
    title: 'Breakwater, Graded',
    category: 'Color Graded',
    subtitle: 'Warm, high-contrast edit of the sunset pier',
    width: 1280,
    height: 1280,
  },
  {
    id: 'canal-dusk',
    src: '/assets/photos/canal-dusk.webp',
    title: 'Canal at Dusk',
    category: 'Color Graded',
    subtitle: 'Warm lights along the canal at blue hour',
    width: 1200,
    height: 1600,
  },
  {
    id: 'parliament-dusk',
    src: '/assets/photos/parliament-dusk.webp',
    title: 'Parliament at Night',
    category: 'Color Graded',
    subtitle: 'Lit heritage façade under a deep evening sky',
    width: 1600,
    height: 1200,
  },
];

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Landscape',
  'Aerial & FPV',
  'Color Graded',
];

const CATEGORY_TO_SLUG: Record<GalleryCategory, string> = {
  All: 'all',
  Landscape: 'landscape',
  'Aerial & FPV': 'aerial-fpv',
  'Color Graded': 'color-graded',
};

const SLUG_TO_CATEGORY: Record<string, GalleryCategory> = {
  all: 'All',
  landscape: 'Landscape',
  'aerial-fpv': 'Aerial & FPV',
  'color-graded': 'Color Graded',
};

function getInitialCategory(): GalleryCategory {
  if (typeof window === 'undefined') return 'All';
  const slug = new URLSearchParams(window.location.search).get('category') ?? '';
  return SLUG_TO_CATEGORY[slug] ?? 'All';
}

function getInitialLightboxIndex(category: GalleryCategory): number | null {
  if (typeof window === 'undefined') return null;
  const photoId = new URLSearchParams(window.location.search).get('photo');
  if (!photoId) return null;
  const photos =
    category === 'All'
      ? SAMPLE_PHOTOS
      : SAMPLE_PHOTOS.filter((photo) => photo.category === category);
  const index = photos.findIndex((photo) => photo.id === photoId);
  return index >= 0 ? index : null;
}

interface GalleryState {
  isOpen: boolean;
  selectedCategory: GalleryCategory;
  lightboxIndex: number | null;
  filteredPhotos: SamplePhoto[];
  activeLightboxPhoto: SamplePhoto | null;
  failedImages: Record<string, boolean>;
}

interface GalleryActions {
  close: () => void;
  backToGrid: () => void;
  openLightbox: (index: number) => void;
  selectCategory: (category: GalleryCategory) => void;
  showPrevious: () => void;
  showNext: () => void;
  markImageFailed: (photoId: string) => void;
}

interface GalleryMeta {
  dialogRef: RefObject<HTMLDivElement | null>;
  closeButtonRef: RefObject<HTMLButtonElement | null>;
  backButtonRef: RefObject<HTMLButtonElement | null>;
}

interface GalleryContextValue {
  state: GalleryState;
  actions: GalleryActions;
  meta: GalleryMeta;
}

const GalleryContext = createContext<GalleryContextValue | null>(null);

function useGallery() {
  const context = use(GalleryContext);
  if (!context) {
    throw new Error('Gallery components must be rendered inside Gallery.Provider');
  }
  return context;
}

interface GalleryProviderProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}

function GalleryProvider({ isOpen, onClose, children }: GalleryProviderProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>(getInitialCategory);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(() =>
    getInitialLightboxIndex(selectedCategory)
  );
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const backButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const lastLightboxIndexRef = useRef<number | null>(null);

  const filteredPhotos =
    selectedCategory === 'All'
      ? SAMPLE_PHOTOS
      : SAMPLE_PHOTOS.filter((photo) => photo.category === selectedCategory);

  const activeLightboxPhoto =
    isOpen && lightboxIndex !== null
      ? filteredPhotos[lightboxIndex] ?? null
      : null;
  const lightboxOpen = lightboxIndex !== null;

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
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab') {
        const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables || focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!dialogRef.current?.contains(document.activeElement)) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
          return;
        }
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
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, lightboxIndex, filteredPhotos.length, onClose]);

  useEffect(() => {
    if (!isOpen || typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    params.set('gallery', '1');
    if (selectedCategory === 'All') {
      params.delete('category');
    } else {
      params.set('category', CATEGORY_TO_SLUG[selectedCategory]);
    }
    if (activeLightboxPhoto) {
      params.set('photo', activeLightboxPhoto.id);
    } else {
      params.delete('photo');
    }
    const search = params.toString();
    window.history.replaceState(
      null,
      '',
      `${window.location.pathname}?${search}${window.location.hash}`
    );
  }, [isOpen, selectedCategory, activeLightboxPhoto]);

  useEffect(() => {
    if (lightboxOpen && lightboxIndex !== null) {
      lastLightboxIndexRef.current = lightboxIndex;
    }
  }, [lightboxOpen, lightboxIndex]);

  useEffect(() => {
    if (!isOpen) {
      lastLightboxIndexRef.current = null;
      return;
    }
    if (lightboxOpen) {
      backButtonRef.current?.focus();
    } else if (lastLightboxIndexRef.current !== null) {
      const target = dialogRef.current?.querySelector<HTMLElement>(
        `[data-photo-index="${lastLightboxIndexRef.current}"]`
      );
      target?.focus();
      lastLightboxIndexRef.current = null;
    }
  }, [isOpen, lightboxOpen]);

  const actions: GalleryActions = {
    close: onClose,
    backToGrid: () => setLightboxIndex(null),
    openLightbox: (index) => setLightboxIndex(index),
    selectCategory: (category) => {
      setSelectedCategory(category);
      setLightboxIndex(null);
    },
    showPrevious: () =>
      setLightboxIndex((prev) =>
        prev === null
          ? 0
          : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
      ),
    showNext: () =>
      setLightboxIndex((prev) =>
        prev === null ? 0 : (prev + 1) % filteredPhotos.length
      ),
    markImageFailed: (photoId) =>
      setFailedImages((prev) =>
        prev[photoId] ? prev : { ...prev, [photoId]: true }
      ),
  };

  const value: GalleryContextValue = {
    state: {
      isOpen,
      selectedCategory,
      lightboxIndex,
      filteredPhotos,
      activeLightboxPhoto,
      failedImages,
    },
    actions,
    meta: { dialogRef, closeButtonRef, backButtonRef },
  };

  return <GalleryContext value={value}>{children}</GalleryContext>;
}

function GalleryFrame({ children }: { children: ReactNode }) {
  const { state, meta } = useGallery();

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {state.isOpen && (
          <motion.div
            key="photograph-gallery-dialog"
            ref={meta.dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Photograph gallery"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: STUDIO_EASE }}
            className="safe-top fixed inset-0 z-50 flex flex-col bg-[#0B0E14]/96 text-white backdrop-blur-md"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

function GalleryHeader() {
  const { state, actions, meta } = useGallery();

  return (
    <div className="border-b border-white/10">
      <div className="wrap flex flex-wrap items-center justify-between gap-4 py-4">
        <div className="flex items-baseline gap-3">
          <h2 className="text-balance text-lg font-semibold tracking-tight text-white">
            Photograph Gallery
          </h2>
          <span className="text-xs tabular-nums text-slate-300">
            {state.filteredPhotos.length}{' '}
            {state.filteredPhotos.length === 1 ? 'photograph' : 'photographs'}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {state.activeLightboxPhoto && (
            <button
              type="button"
              ref={meta.backButtonRef}
              onClick={actions.backToGrid}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/20 px-3.5 py-2 text-sm font-medium text-slate-100 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Grid</span>
            </button>
          )}

          <button
            type="button"
            ref={meta.closeButtonRef}
            onClick={actions.close}
            aria-label="Close photograph gallery"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg text-slate-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

function GalleryLightbox() {
  const { state, actions } = useGallery();
  const photo = state.activeLightboxPhoto;

  if (!photo) return null;

  return (
    <div className="safe-bottom flex flex-1 flex-col items-center justify-between overflow-hidden px-4 py-6 sm:px-10 lg:px-14">
      <div className="relative flex min-h-0 w-full max-w-6xl flex-1 items-center justify-center">
        <button
          type="button"
          onClick={actions.showPrevious}
          aria-label="Previous photograph"
          className="absolute left-0 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:left-2"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <AnimatePresence mode="wait">
          <motion.img
            key={photo.id}
            src={photo.src}
            alt={`${photo.title}: ${photo.subtitle}`}
            width={photo.width}
            height={photo.height}
            referrerPolicy="no-referrer"
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.985 }}
            transition={{ duration: 0.22, ease: STUDIO_EASE }}
            className="max-h-[70vh] w-auto max-w-full select-none rounded-xl object-contain shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
          />
        </AnimatePresence>

        <button
          type="button"
          onClick={actions.showNext}
          aria-label="Next photograph"
          className="absolute right-0 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-2"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-base">
        <span className="font-medium text-white">{photo.title}</span>
        <span aria-hidden="true" className="text-slate-400">
          ·
        </span>
        <span className="text-slate-200">{photo.category}</span>
        <span aria-hidden="true" className="text-slate-400">
          ·
        </span>
        <span className="text-slate-300">{photo.subtitle}</span>
      </div>
    </div>
  );
}

function GalleryFilters() {
  const { state, actions } = useGallery();

  return (
    <div
      role="group"
      aria-label="Filter photographs by category"
      className="mb-6 inline-flex flex-wrap items-center gap-1 rounded-lg bg-white/[0.06] p-1"
    >
      {CATEGORIES.map((category) => {
        const isSelected = state.selectedCategory === category;
        return (
          <button
            key={category}
            type="button"
            aria-pressed={isSelected}
            onClick={() => actions.selectCategory(category)}
            className={`min-h-[44px] cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
              isSelected
                ? 'bg-white text-[#0B0E14]'
                : 'text-slate-200 hover:text-white'
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}

function GalleryGrid({ children }: { children?: ReactNode }) {
  const { state, actions } = useGallery();

  if (state.activeLightboxPhoto) return null;

  return (
    <div className="safe-bottom flex-1 overflow-y-auto overscroll-contain py-6 sm:py-8">
      <div className="wrap">
        {children}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {state.filteredPhotos.map((photo, index) => (
            <button
              key={`${state.selectedCategory}-${photo.id}`}
              type="button"
              data-photo-index={index}
              onClick={() => actions.openLightbox(index)}
              className={`hover-lift group relative cursor-pointer overflow-hidden rounded-xl bg-[#141923] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                photo.featured && state.selectedCategory === 'All'
                  ? 'aspect-[16/9] sm:col-span-2 sm:aspect-[2/1] lg:aspect-[16/9]'
                  : 'aspect-[4/3]'
              }`}
            >
              {!state.failedImages[photo.id] ? (
                <img
                  src={photo.src}
                  alt=""
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => actions.markImageFailed(photo.id)}
                  className="media-zoom h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#182030] text-sm text-slate-300">
                  {photo.title}
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <p className="text-base font-medium text-white">{photo.title}</p>
                <p className="mt-0.5 text-sm text-slate-200">
                  {photo.category} · {photo.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>
        {state.filteredPhotos.length === 0 && (
          <p className="py-12 text-center text-sm text-slate-300">
            No photographs in this category yet.
          </p>
        )}
      </div>
    </div>
  );
}

const Gallery = {
  Provider: GalleryProvider,
  Frame: GalleryFrame,
  Header: GalleryHeader,
  Lightbox: GalleryLightbox,
  Grid: GalleryGrid,
  Filters: GalleryFilters,
};

interface SampleGalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function SampleGalleryModal({ isOpen, onClose }: SampleGalleryModalProps) {
  return (
    <Gallery.Provider isOpen={isOpen} onClose={onClose}>
      <Gallery.Frame>
        <Gallery.Header />
        <Gallery.Lightbox />
        <Gallery.Grid>
          <Gallery.Filters />
        </Gallery.Grid>
      </Gallery.Frame>
    </Gallery.Provider>
  );
}

export default memo(SampleGalleryModal);
