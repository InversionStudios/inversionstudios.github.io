import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

interface CreationClip {
  id: string;
  kind: 'Aerial' | 'FPV';
  title: string;
  label: string;
  src: string;
  posterSrc: string;
  posterWidth: number;
  posterHeight: number;
}

const CREATION_CLIPS: CreationClip[] = [
  {
    id: 'aerial-approach',
    kind: 'Aerial',
    title: 'The Approach',
    label: 'Aerial view of a night street from above',
    src: '/assets/video/night-street-aerial.mp4',
    posterSrc: '/assets/video/night-street-aerial-poster.jpg',
    posterWidth: 1440,
    posterHeight: 900,
  },
  {
    id: 'night-avenue',
    kind: 'FPV',
    title: 'Night Avenue',
    label: 'FPV flight down a city avenue at night',
    src: '/assets/video/night-avenue-clip.mp4',
    posterSrc: '/assets/video/night-avenue-poster.jpg',
    posterWidth: 960,
    posterHeight: 540,
  },
  {
    id: 'city-ascent',
    kind: 'FPV',
    title: 'City Ascent',
    label: 'FPV ascent toward the city lights',
    src: '/assets/video/city-ascent-clip.mp4',
    posterSrc: '/assets/video/city-ascent-poster.jpg',
    posterWidth: 960,
    posterHeight: 540,
  },
];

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

export function CreationsDroneSlide() {
  const [failedVideos, setFailedVideos] = useState<Record<number, boolean>>({});
  const [activeClipIndex, setActiveClipIndex] = useState(0);
  const [paused, setPaused] = useState(false);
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
    videoRefs.current.forEach((video, index) => {
      if (video && index !== activeClipIndex) video.pause();
    });
    if (prefersReducedMotion) return;
    playClip(activeClipIndex);
    setPaused(false);
  }, [activeClipIndex, prefersReducedMotion]);

  const switchToClip = (nextIndex: number) => {
    videoRefs.current[activeClipIndex]?.pause();
    setActiveClipIndex(nextIndex);
    window.requestAnimationFrame(() => {
      playClip(nextIndex, true);
    });
  };

  const handleVideoEnded = (endedIndex: number) => {
    if (endedIndex !== activeClipIndex) return;
    switchToClip((endedIndex + 1) % CREATION_CLIPS.length);
  };

  const togglePlayback = () => {
    const video = videoRefs.current[activeClipIndex];
    if (!video) return;
    if (video.paused) {
      playClip(activeClipIndex);
      setPaused(false);
    } else {
      video.pause();
      setPaused(true);
    }
  };

  const activeClip = CREATION_CLIPS[activeClipIndex];
  const renderedIndices = prefersReducedMotion
    ? [activeClipIndex]
    : CREATION_CLIPS.map((_, index) => index);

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
            1 flight, 3 views: the approach from above, the avenue at speed and
            the climb toward the skyline.
          </p>
        </div>

        <div className="creations-frame flex w-full">
          <div className="creations-viewport relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] border border-white/12 bg-[#111827] shadow-[0_28px_70px_rgba(0,0,0,0.4)] sm:aspect-[16/10] lg:aspect-auto lg:h-full">
            {renderedIndices.map((index) => {
              const clip = CREATION_CLIPS[index];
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
                      width={clip.posterWidth}
                      height={clip.posterHeight}
                      loading="lazy"
                      decoding="async"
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
                      width={clip.posterWidth}
                      height={clip.posterHeight}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center"
                    />
                  )}
                </div>
              );
            })}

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

            <div
              role="group"
              aria-label="Aerial and FPV clip selector"
              className="absolute right-3 top-3 z-30 flex items-center gap-0.5 rounded-full border border-white/15 bg-black/40 p-1 backdrop-blur-md sm:right-5 sm:top-5"
            >
              {CREATION_CLIPS.map((clip, index) => {
                const isActive = index === activeClipIndex;
                return (
                  <button
                    key={clip.id}
                    type="button"
                    onClick={() => switchToClip(index)}
                    aria-label={`Play ${clip.label}`}
                    aria-pressed={isActive}
                    className="flex h-11 cursor-pointer items-center rounded-full px-2.5 focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <span
                      className={`block h-[3px] rounded-full transition-colors duration-200 ${
                        isActive
                          ? 'w-7 bg-white'
                          : 'w-3 bg-white/50 hover:bg-white/85'
                      }`}
                    />
                  </button>
                );
              })}
              {!prefersReducedMotion && (
                <button
                  type="button"
                  onClick={togglePlayback}
                  aria-label={paused ? 'Play clip' : 'Pause clip'}
                  className="ml-0.5 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white text-[#0b1017] transition-colors hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {paused ? (
                    <Play className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Pause className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              )}
            </div>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 p-5 sm:p-8">
              <div key={activeClip.id} className="clip-title">
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-white/75">
                  {String(activeClipIndex + 1).padStart(2, '0')} /{' '}
                  {String(CREATION_CLIPS.length).padStart(2, '0')} ·{' '}
                  {activeClip.kind}
                </p>
                <h3 className="mt-2 font-display text-[clamp(2.4rem,5vw,4.75rem)] font-normal leading-[0.92] tracking-[-0.015em] text-white">
                  {activeClip.title}
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
