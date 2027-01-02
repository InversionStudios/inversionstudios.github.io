import { memo } from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';

interface HeroTitleSlideProps {
  onOpenGallery: () => void;
  onPrefetchGallery: () => void;
}

const PRIMARY_BUTTON =
  'hover-lift inline-flex min-h-[50px] w-full shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent-hover active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-auto';

const SECONDARY_BUTTON =
  'hover-lift inline-flex min-h-[50px] w-full shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-full border border-line-strong bg-page/75 px-6 py-3 text-sm font-semibold text-ink backdrop-blur-sm hover:border-accent hover:text-accent-ink active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-auto';

function HeroTitleSlide({
  onOpenGallery,
  onPrefetchGallery,
}: HeroTitleSlideProps) {
  return (
    <section
      aria-label="Inversion Studios photography"
      data-enter="hero"
      className="hero relative flex h-[100svh] min-h-[100svh] w-full items-center overflow-hidden bg-page pt-[72px]"
    >
      <picture className="hero-picture layer absolute inset-x-0 bottom-0 top-[72px] z-0 block h-[calc(100%-72px)] w-full select-none">
        <source
          media="(max-width: 1023px)"
          srcSet="/assets/photos/sunset-breakwater-portrait-480.webp 480w, /assets/photos/sunset-breakwater-portrait-900.webp 900w"
          sizes="100vw"
        />
        <img
          src="/assets/photos/sunset-breakwater.webp"
          srcSet="/assets/photos/sunset-breakwater-800.webp 800w, /assets/photos/sunset-breakwater-1600.webp 1600w, /assets/photos/sunset-breakwater.webp 2400w"
          sizes="100vw"
          alt="Pink and amber sunset over a stone breakwater and calm ocean"
          width={2400}
          height={1801}
          referrerPolicy="no-referrer"
          fetchPriority="high"
          decoding="async"
          className="hero-photo h-full w-full select-none object-cover"
        />
      </picture>

      <div className="wrap relative z-10 py-14">
        <div className="hero-text max-w-[640px]">
          <div className="hero-enter hero-enter-1 hero-logo-frame mb-6 w-full sm:mb-8 sm:w-[300px] lg:w-[350px]">
            <img
              src="/assets/brand/logo-black.webp"
              srcSet="/assets/brand/logo-black-480.webp 480w, /assets/brand/logo-black.webp 1200w"
              sizes="(min-width: 1024px) 452px, (min-width: 640px) 388px, 130vw"
              alt="Inversion Studios Photography"
              referrerPolicy="no-referrer"
              width={1200}
              height={1200}
              className="hero-logo-img logo-mark select-none"
            />
          </div>

          <h1 className="mb-5 text-balance font-display text-[clamp(3.1rem,6.7vw,6.15rem)] font-normal leading-[0.88] tracking-[-0.018em] text-ink">
            <span className="hero-line">
              <span className="hero-line-inner">Real Estate</span>
            </span>
            <span className="hero-line">
              <span className="hero-line-inner italic">Photography</span>
            </span>
          </h1>

          <p className="hero-enter hero-enter-2 mb-5 max-w-[44ch] text-[1.02rem] font-normal leading-[1.6] text-soft">
            Ground-level photos, overhead drone shots, FPV flythroughs and 3D
            scans for your property, all color graded by hand.
          </p>

          <div className="hero-enter hero-enter-3 mb-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-soft">
            <a
              href="mailto:inversionstudios75@gmail.com"
              translate="no"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-line bg-page/75 px-4 text-[0.85rem] font-medium text-ink backdrop-blur-sm transition-colors hover:border-accent hover:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Mail className="h-3.5 w-3.5 text-copper" aria-hidden="true" />
              inversionstudios75@gmail.com
            </a>
            <span className="text-muted">Reply within 2–7 days</span>
          </div>

          <div className="hero-enter hero-enter-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#perspectives" className={PRIMARY_BUTTON}>
              See what we offer
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onOpenGallery}
              onPointerEnter={onPrefetchGallery}
              onFocus={onPrefetchGallery}
              className={SECONDARY_BUTTON}
            >
              Browse the gallery
            </button>
          </div>

          <div
            aria-hidden="true"
            className="hero-scroll-cue hero-enter hero-enter-4 mt-9 hidden items-center gap-3 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-muted lg:flex"
          >
            <span className="h-px w-8 bg-copper" />
            <span>Scroll to explore</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(HeroTitleSlide);
