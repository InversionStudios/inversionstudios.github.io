interface HeroTitleSlideProps {
  onExplore: () => void;
  onOpenGallery: () => void;
}

const PRIMARY_BUTTON =
  'hover-lift inline-flex min-h-[48px] w-full shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-lg bg-accent px-6 py-3 text-sm font-medium text-white hover:bg-accent-hover active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-auto';

const SECONDARY_BUTTON =
  'hover-lift inline-flex min-h-[48px] w-full shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-lg border border-line-strong bg-page px-5 py-3 text-sm font-medium text-ink hover:border-accent hover:text-accent-ink active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-auto';

export default function HeroTitleSlide({
  onExplore,
  onOpenGallery,
}: HeroTitleSlideProps) {
  return (
    <section
      aria-label="Inversion Studios photography"
      data-enter="hero"
      className="hero relative flex h-[100svh] min-h-[100svh] w-full items-center overflow-hidden bg-page pt-[72px]"
    >
      <picture className="layer absolute inset-x-0 bottom-0 top-[72px] z-0 block h-[calc(100%-72px)] w-full select-none">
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
          referrerPolicy="no-referrer"
          fetchPriority="high"
          decoding="async"
          className="hero-photo h-full w-full select-none object-cover"
        />
      </picture>

      <div className="wrap relative z-10 py-14">
        <div className="hero-text max-w-[560px]">
          <div className="hero-enter hero-enter-1 hero-logo-frame mb-7 w-full sm:mb-9 sm:w-[320px] lg:w-[410px]">
            <img
              src="/assets/brand/logo-black.webp"
              srcSet="/assets/brand/logo-black-480.webp 480w, /assets/brand/logo-black.webp 1200w"
              sizes="(min-width: 1024px) 530px, (min-width: 640px) 414px, 130vw"
              alt="Inversion Studios Photography"
              referrerPolicy="no-referrer"
              width={1200}
              height={1200}
              className="hero-logo-img logo-mark select-none"
            />
          </div>

          <h1 className="mb-5 text-[clamp(2.35rem,4.1vw,3.65rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-ink">
            <span className="hero-line">
              <span className="hero-line-inner">Real estate</span>
            </span>
            <span className="hero-line">
              <span className="hero-line-inner">photography</span>
            </span>
          </h1>

          <p className="hero-enter hero-enter-2 mb-4 max-w-[38ch] text-base font-normal leading-[1.55] text-soft">
            Ground-level photos, overhead drone shots, FPV flythroughs and 3D
            scans for your property, all color graded by hand.
          </p>

          <p className="hero-enter hero-enter-3 mb-7 text-base font-normal leading-[1.55] text-soft">
            Email{' '}
            <a
              href="mailto:inversionstudios75@gmail.com"
              className="underline decoration-current/30 underline-offset-4 transition-colors hover:text-accent-ink hover:decoration-accent-ink"
            >
              inversionstudios75@gmail.com
            </a>
            . We reply within 2–7 days.
          </p>

          <div className="hero-enter hero-enter-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button type="button" onClick={onExplore} className={PRIMARY_BUTTON}>
              See what we offer
            </button>
            <button type="button" onClick={onOpenGallery} className={SECONDARY_BUTTON}>
              Browse the photograph gallery
            </button>
          </div>

          <div
            aria-hidden="true"
            className="hero-scroll-cue hero-enter hero-enter-4 mt-8 hidden items-center gap-3 text-sm text-muted lg:flex"
          >
            <span>Scroll to explore</span>
            <span className="h-px w-10 bg-line-strong" />
          </div>
        </div>
      </div>
    </section>
  );
}
