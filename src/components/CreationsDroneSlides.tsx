import { memo, useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

const CLIP = {
  id: 'aerial-approach',
  kind: 'Aerial',
  title: 'The Approach',
  label: 'Aerial view of a night street from above',
  src: '/assets/video/night-street-aerial.mp4',
  posterSrc: '/assets/video/night-street-aerial-poster.jpg',
  posterWidth: 1440,
  posterHeight: 900,
} as const;

function usePrefersReducedMotion() {
  const [prefers, setPrefers] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => setPrefers(query.matches);
    query.addEventListener('change', handleChange);
    return () => query.removeEventListener('change', handleChange);
  }, []);

  return prefers;
}

function CreationsDroneSlideComponent() {
  const [failed, setFailed] = useState(false);
  const [paused, setPaused] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const playClip = () => {
    const video = videoRef.current;
    if (!video || prefersReducedMotion) return;
    video.muted = true;
    video.defaultMuted = true;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Playback may wait for a user gesture.
      });
    }
  };

  useEffect(() => {
    if (prefersReducedMotion) {
      videoRef.current?.pause();
      return;
    }
    playClip();
    setPaused(false);
  }, [prefersReducedMotion]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      playClip();
      setPaused(false);
    } else {
      video.pause();
      setPaused(true);
    }
  };

  const showPoster = prefersReducedMotion || failed;

  return (
    <section
      id="our-creations"
      aria-labelledby="creations-heading"
      className="creations-screen screen-section section-flush seam text-white"
    >
      <div className="wrap">
        <div className="max-w-2xl">
          <p className="eyebrow mb-4 text-[#e0a783]">Aerial &amp; FPV</p>
          <h2 id="creations-heading" className="section-heading text-white">
            Aerial and FPV Footage
          </h2>
          <p className="mt-3 max-w-[46ch] text-base font-normal leading-[1.55] text-white/70">
            One flight over the city after dark, from the approach to the
            skyline.
          </p>
        </div>

        <div className="creations-frame flex w-full">
          <div className="creations-viewport relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] border border-white/12 bg-[#111827] shadow-[0_28px_70px_rgba(0,0,0,0.4)] sm:aspect-[16/10] lg:aspect-auto lg:h-full">
            {showPoster ? (
              <img
                src={CLIP.posterSrc}
                alt={CLIP.label}
                width={CLIP.posterWidth}
                height={CLIP.posterHeight}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <video
                ref={videoRef}
                autoPlay
                muted
                loop
                playsInline
                preload="none"
                poster={CLIP.posterSrc}
                onCanPlay={playClip}
                onError={() => setFailed(true)}
                aria-label={CLIP.label}
                className="h-full w-full object-cover object-center"
              >
                <source src={CLIP.src} type="video/mp4" />
              </video>
            )}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-28 bg-gradient-to-b from-black/55 via-black/15 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-52 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
            />

            <div className="pointer-events-none absolute left-5 top-5 z-30 hidden items-center gap-2 rounded-full border border-white/20 bg-black/35 px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-white/85 backdrop-blur-md sm:inline-flex">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#e0a783]"
              />
              Aerial &amp; FPV
            </div>

            {!showPoster && (
              <button
                type="button"
                onClick={togglePlayback}
                aria-label={paused ? 'Play clip' : 'Pause clip'}
                className="absolute right-3 top-3 z-30 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white text-[#0b1017] transition-colors hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-5 sm:top-5"
              >
                {paused ? (
                  <Play className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Pause className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            )}

            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 p-5 sm:p-8">
              <div className="clip-title">
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-white/75">
                  {CLIP.kind}
                </p>
                <h3 className="mt-2 font-display text-[clamp(2.4rem,5vw,4.75rem)] font-normal leading-[0.92] tracking-[-0.015em] text-white">
                  {CLIP.title}
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export const CreationsDroneSlide = memo(CreationsDroneSlideComponent);
