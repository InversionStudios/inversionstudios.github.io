import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface HeroSlidePhoto {
  src: string;
  alt: string;
  motionClass: string;
}

const HERO_PHOTOS: HeroSlidePhoto[] = [
  {
    src: '/assets/aistudio/unnamed__3__cd563098.webp',
    alt: 'Alpine peak lit by golden sunset reflecting in an emerald mountain lake',
    motionClass: 'kb-motion-0',
  },
  {
    src: '/assets/aistudio/unnamed__2__5eab55e8.webp',
    alt: 'Panoramic view of misty hills and calm reflective lake water',
    motionClass: 'kb-motion-1',
  },
];

const SLIDE_INTERVAL_MS = 7200;
const STUDIO_EASE = [0.16, 1, 0.3, 1] as const;

interface HeroTitleSlideProps {
  onExplore: () => void;
  onOpenGallery: () => void;
}

export default function HeroTitleSlide({
  onExplore,
  onOpenGallery,
}: HeroTitleSlideProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState<number | null>(null);
  const [slideEpochs, setSlideEpochs] = useState<number[]>([1, 0]);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => {
        const next = (current + 1) % HERO_PHOTOS.length;
        setPreviousIndex(current);
        setSlideEpochs((epochs) =>
          epochs.map((val, idx) => (idx === next ? val + 1 : val))
        );
        return next;
      });
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, []);

  const handleSelectSlide = (nextIndex: number) => {
    if (nextIndex === activeIndex) return;
    setPreviousIndex(activeIndex);
    setActiveIndex(nextIndex);
    setSlideEpochs((epochs) =>
      epochs.map((val, idx) => (idx === nextIndex ? val + 1 : val))
    );
  };

  return (
    <section
      aria-label="Inversion Studios Photography Title Slide"
      className="relative w-full overflow-hidden bg-white min-h-[620px] lg:min-h-[700px] lg:h-[calc(100vh-4rem)] lg:max-h-[880px] flex items-center"
    >
      {/* Full-bleed Background Photo Stage so no left rectangle edge exists */}
      <div className="absolute inset-0 bg-slate-900 overflow-hidden">
        {HERO_PHOTOS.map((photo, index) => {
          const isActive = index === activeIndex;
          const isPrevious = index === previousIndex;
          const epoch = slideEpochs[index];

          let layerClass = 'z-0 opacity-0 pointer-events-none';
          if (isActive) {
            layerClass = 'z-20 opacity-100';
          } else if (isPrevious) {
            layerClass = 'z-10 opacity-0';
          }

          return (
            <div
              key={photo.src}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-[1600ms] ease-in-out ${layerClass}`}
            >
              {!failedImages[index] ? (
                <img
                  key={`${photo.src}-${epoch}`}
                  src={photo.src}
                  alt={photo.alt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [index]: true }))
                  }
                  className={`h-full w-full object-cover object-center will-change-transform ${
                    epoch > 0 ? photo.motionClass : ''
                  }`}
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-slate-800 via-slate-900 to-[#1f294a]" />
              )}
            </div>
          );
        })}

        {/* Subtle bottom-right contrast scrim for slide indicators */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-28 bg-gradient-to-t from-black/45 via-black/15 to-transparent"
        />
      </div>

      {/* Gradual 30-degree Slanted White Feather Overlay */}
      <div
        aria-hidden="true"
        className="hero-feather-mask pointer-events-none absolute inset-0 z-20"
      />

      {/* Left Foreground Brand & Editorial Copy */}
      <div className="relative z-30 mx-auto w-full max-w-[1440px] px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
        <div className="max-w-[560px]">
          {/* Transparent-background Official Logo (4_a070a36f.png) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: STUDIO_EASE }}
            className="hero-logo-frame w-[275px] sm:w-[350px] lg:w-[410px] mb-7 sm:mb-9"
          >
            <img
              src="/assets/aistudio/4_a070a36f.png"
              alt="Inversion Studios Photography"
              referrerPolicy="no-referrer"
              className="hero-logo-img select-none"
            />
          </motion.div>

          {/* Primary Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: STUDIO_EASE }}
            className="text-[clamp(2.35rem,4.1vw,3.65rem)] font-semibold tracking-[-0.025em] leading-[1.06] text-[#111111] text-balance mb-5"
          >
            Professional
            <br />
            Photoshooting
          </motion.h1>

          {/* Lead Copy */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: STUDIO_EASE }}
            className="max-w-[34ch] text-[15px] sm:text-base font-normal leading-[1.55] text-[#1a1a1a] mb-4"
          >
            Inversion Studios covers all photoshooting for your real estate or area
          </motion.p>

          {/* Contact Email */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: STUDIO_EASE }}
            className="text-[15px] sm:text-base font-normal leading-[1.5] text-[#1a1a1a] mb-7"
          >
            Contact us at{' '}
            <a
              href="mailto:inversionstudios75@gmail.com"
              className="underline decoration-black/25 underline-offset-4 transition-colors hover:text-[#2E3A67] hover:decoration-[#2E3A67]"
            >
              inversionstudios75@gmail.com
            </a>
          </motion.p>

          {/* Primary & Gallery CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: STUDIO_EASE }}
            className="flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={onExplore}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#2E3A67] px-6 py-3 font-mono text-[13px] font-normal tracking-[0.03em] text-white transition-all duration-150 hover:bg-[#232D52] active:scale-[0.99] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E3A67]"
            >
              See What we have to offer
            </button>
            <button
              type="button"
              onClick={onOpenGallery}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#111111]/25 bg-white/85 backdrop-blur-sm px-5 py-3 font-mono text-[13px] font-normal tracking-[0.03em] text-[#111111] transition-all duration-150 hover:border-[#2E3A67] hover:text-[#2E3A67] hover:bg-white active:scale-[0.99] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E3A67]"
            >
              See all sample photos
            </button>
          </motion.div>
        </div>
      </div>

      {/* Minimal Photo Selector Controls (Bottom-Right) */}
      <div
        role="group"
        aria-label="Showcase photo selector"
        className="absolute bottom-4 right-6 sm:right-10 lg:right-14 z-30 flex items-center gap-1"
      >
        {HERO_PHOTOS.map((photo, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={photo.src}
              type="button"
              onClick={() => handleSelectSlide(index)}
              aria-label={`Show photo ${index + 1} of ${HERO_PHOTOS.length}`}
              aria-pressed={isActive}
              className="flex h-11 items-center px-1.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-white rounded"
            >
              <span
                className={`block h-[3px] rounded-full transition-all duration-300 ${
                  isActive ? 'w-8 bg-white' : 'w-4 bg-white/50 hover:bg-white/80'
                }`}
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}
