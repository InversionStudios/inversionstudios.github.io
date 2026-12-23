import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';

const AERIAL_VIDEO_SRC = '/assets/video/night-street-aerial.mp4';
const AERIAL_POSTER_SRC = '/assets/video/night-street-aerial-poster.jpg';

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

export function AerialDroneSlide() {
  const [videoError, setVideoError] = useState(false);
  const [videoPaused, setVideoPaused] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const video = videoRef.current;
    if (!video) return;

    const attemptPlay = () => {
      video.muted = true;
      video.defaultMuted = true;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Playback may wait for a user gesture.
        });
      }
    };

    attemptPlay();
  }, [prefersReducedMotion]);

  return (
    <section
      id="our-creations"
      aria-labelledby="aerial-heading"
      className="screen-section section-flush seam border-t border-white/10 bg-[#0B0E14] text-white"
    >
      {!videoError && !prefersReducedMotion ? (
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster={AERIAL_POSTER_SRC}
          aria-hidden="true"
          tabIndex={-1}
          onError={() => setVideoError(true)}
          className="layer aerial-layer absolute inset-0 z-0 h-full w-full object-cover object-[52%_22%] brightness-125 contrast-105"
        >
          <source src={AERIAL_VIDEO_SRC} type="video/mp4" />
        </video>
      ) : (
        <img
          src={AERIAL_POSTER_SRC}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="layer aerial-layer absolute inset-0 z-0 h-full w-full object-cover object-[52%_22%] brightness-125 contrast-105"
        />
      )}

      <div className="wrap relative z-10">
        <div className="flex items-start justify-between gap-4">
          <div className="max-w-2xl">
            <h2 id="aerial-heading" className="section-heading text-white">
              Aerial photography, when you need it
            </h2>
            <p className="mt-3 max-w-[42ch] text-base font-normal leading-[1.5] tracking-[0.005em] text-slate-200">
              Overhead shot of the property, the lot and the surrounding
              neighborhood.
            </p>
          </div>
          {!videoError && !prefersReducedMotion && (
            <button
              type="button"
              onClick={() => {
                const video = videoRef.current;
                if (!video) return;
                if (video.paused) {
                  video.play().then(() => setVideoPaused(false)).catch(() => {});
                } else {
                  video.pause();
                  setVideoPaused(true);
                }
              }}
              aria-label={videoPaused ? 'Play aerial video' : 'Pause aerial video'}
              className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/30 bg-black/35 text-white backdrop-blur-sm hover:bg-black/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {videoPaused ? (
                <Play className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Pause className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          )}
        </div>

        <div>
          <a
            href="#fpv-flythroughs"
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg border border-white/50 bg-[#0B0E14]/85 px-5 text-sm font-medium text-white underline decoration-white/45 underline-offset-4 transition-colors hover:bg-[#0B0E14] hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-fit sm:justify-start"
          >
            See the FPV flythroughs
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

interface FpvClip {
  id: string;
  src: string;
  posterSrc: string;
  label: string;
}

const FPV_CLIPS: FpvClip[] = [
  {
    id: 'night-avenue',
    src: '/assets/video/night-avenue-clip.mp4',
    posterSrc: '/assets/video/night-avenue-poster.jpg',
    label: 'Night aerial flight down a city avenue',
  },
  {
    id: 'city-ascent',
    src: '/assets/video/city-ascent-clip.mp4',
    posterSrc: '/assets/video/city-ascent-poster.jpg',
    label: 'Night aerial ascent toward the city lights',
  },
];

export function FpvFlythroughsSlide() {
  const [failedVideos, setFailedVideos] = useState<Record<number, boolean>>({});
  const [activeClipIndex, setActiveClipIndex] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const playClip = (index: number, restart = false) => {
    const video = videoRefs.current[index];
    if (!video || prefersReducedMotion) return;
    video.muted = true;
    video.defaultMuted = true;
    if (restart) {
      video.currentTime = 0;
    }
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Playback may wait for a user gesture.
      });
    }
  };

  useEffect(() => {
    if (prefersReducedMotion) return;
    playClip(activeClipIndex);
  }, [activeClipIndex, prefersReducedMotion]);

  const switchToClip = (nextIndex: number) => {
    setActiveClipIndex(nextIndex);
    window.requestAnimationFrame(() => {
      playClip(nextIndex, true);
    });
  };

  const handleVideoEnded = (endedIndex: number) => {
    if (endedIndex !== activeClipIndex) return;
    const nextIndex = (endedIndex + 1) % FPV_CLIPS.length;
    switchToClip(nextIndex);
  };

  const renderedIndices = prefersReducedMotion
    ? [activeClipIndex]
    : FPV_CLIPS.map((_, index) => index);

  return (
    <section
      id="fpv-flythroughs"
      aria-labelledby="fpv-heading"
      className="screen-section section-flush seam bg-page text-ink"
    >
      <div className="wrap">
        <div className="max-w-xl">
          <h2 id="fpv-heading" className="section-heading text-ink">
            FPV drone flythroughs
          </h2>
          <p className="mt-3 max-w-[44ch] text-base font-normal leading-[1.5] text-soft">
            Cinematic flythroughs and high-speed runs through tight gaps for an
            immersive shot.
          </p>
        </div>

        <div className="flex w-full">
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_20px_48px_rgba(15,23,42,0.14)] sm:aspect-[4/3] lg:aspect-[2/1]">
            {renderedIndices.map((index) => {
              const clip = FPV_CLIPS[index];
              const isActive = index === activeClipIndex;
              return (
                <div
                  key={clip.id}
                  aria-hidden={!isActive || undefined}
                  className={`fpv-clip absolute inset-0 ${
                    isActive
                      ? 'z-20 opacity-100'
                      : 'pointer-events-none z-10 opacity-0'
                  }`}
                >
                  {prefersReducedMotion ? (
                    <img
                      src={clip.posterSrc}
                      alt={clip.label}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center"
                    />
                  ) : !failedVideos[index] ? (
                    <video
                      ref={(el) => {
                        videoRefs.current[index] = el;
                      }}
                      autoPlay={isActive}
                      muted
                      playsInline
                      preload="none"
                      poster={clip.posterSrc}
                      onCanPlay={() => {
                        if (isActive) playClip(index);
                      }}
                      onEnded={() => handleVideoEnded(index)}
                      onError={() =>
                        setFailedVideos((prev) => ({ ...prev, [index]: true }))
                      }
                      aria-label={clip.label}
                      className="h-full w-full object-cover object-center"
                    >
                      <source src={clip.src} type="video/mp4" />
                    </video>
                  ) : (
                    <img
                      src={clip.posterSrc}
                      alt={clip.label}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center"
                    />
                  )}
                </div>
              );
            })}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-20 bg-gradient-to-t from-black/45 to-transparent"
            />
            <div
              role="group"
              aria-label="FPV video clip selector"
              className="absolute bottom-2 right-3 z-30 flex items-center gap-1"
            >
              {FPV_CLIPS.map((clip, index) => {
                const isActive = index === activeClipIndex;
                return (
                  <button
                    key={clip.id}
                    type="button"
                    onClick={() => switchToClip(index)}
                    aria-label={`Play ${clip.label}`}
                    aria-pressed={isActive}
                    className="flex h-11 cursor-pointer items-center rounded-lg px-2 focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <span
                      className={`block h-[3px] rounded-full transition-colors duration-200 ${
                        isActive
                          ? 'w-8 bg-white'
                          : 'w-4 bg-white/55 hover:bg-white/85'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
