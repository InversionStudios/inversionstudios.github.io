import { useState } from 'react';
import { motion } from 'motion/react';

const STUDIO_EASE = [0.16, 1, 0.3, 1] as const;
const HERO_PHOTO_SRC = '/assets/photos/sunset-breakwater.webp';

interface HeroTitleSlideProps {
  onExplore: () => void;
  onOpenGallery: () => void;
}

export default function HeroTitleSlide({
  onExplore,
  onOpenGallery,
}: HeroTitleSlideProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      aria-label="Inversion Studios photography"
      className="relative flex min-h-[620px] w-full items-center overflow-hidden bg-white lg:h-[calc(100vh-4rem)] lg:max-h-[880px] lg:min-h-[700px]"
    >
      {/* Full-bleed photograph so the hero is the work itself */}
      <div className="absolute inset-0 overflow-hidden bg-[#101828]">
        {!imageFailed ? (
          <img
            src={HERO_PHOTO_SRC}
            alt="Pink and amber sunset over a stone breakwater and calm ocean"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="kb-motion-0 h-full w-full object-cover object-center will-change-transform"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#101828] via-[#1c2740] to-[#2E3A67]" />
        )}
      </div>

      {/* Gradual slanted white feather keeps the copy legible on the left */}
      <div
        aria-hidden="true"
        className="hero-feather-mask pointer-events-none absolute inset-0 z-20"
      />

      {/* Foreground brand and editorial copy */}
      <div className="relative z-30 mx-auto w-full max-w-[1440px] px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
        <div className="max-w-[560px]">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: STUDIO_EASE }}
            className="hero-logo-frame mb-7 w-[275px] sm:mb-9 sm:w-[350px] lg:w-[410px]"
          >
            <img
              src="/assets/brand/logo-black.png"
              alt="Inversion Studios Photography"
              referrerPolicy="no-referrer"
              className="hero-logo-img select-none"
            />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: STUDIO_EASE }}
            className="mb-5 text-[clamp(2.35rem,4.1vw,3.65rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-balance text-[#111111]"
          >
            Real estate
            <br />
            photography
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: STUDIO_EASE }}
            className="mb-4 max-w-[38ch] text-[15px] font-normal leading-[1.55] text-[#1a1a1a] sm:text-base"
          >
            Ground-level photos, aerial drone shots, FPV flythroughs and 3D scans
            for your property, all color graded by hand.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: STUDIO_EASE }}
            className="mb-7 text-[15px] font-normal leading-[1.5] text-[#1a1a1a] sm:text-base"
          >
            Contact us at{' '}
            <a
              href="mailto:inversionstudios75@gmail.com"
              className="underline decoration-black/25 underline-offset-4 transition-colors hover:text-[#2E3A67] hover:decoration-[#2E3A67]"
            >
              inversionstudios75@gmail.com
            </a>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: STUDIO_EASE }}
            className="flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <button
              type="button"
              onClick={onExplore}
              className="inline-flex min-h-[44px] w-full shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-lg bg-[#2E3A67] px-6 py-3 font-mono text-[13px] font-normal tracking-[0.03em] text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#232D52] active:translate-y-0 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E3A67] sm:w-auto"
            >
              See what we offer
            </button>
            <button
              type="button"
              onClick={onOpenGallery}
              className="inline-flex min-h-[44px] w-full shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-lg border border-[#111111]/25 bg-white/85 px-5 py-3 font-mono text-[13px] font-normal tracking-[0.03em] text-[#111111] backdrop-blur-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-[#2E3A67] hover:bg-white hover:text-[#2E3A67] active:translate-y-0 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E3A67] sm:w-auto"
            >
              Browse sample photos
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
