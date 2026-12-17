import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

const STUDIO_EASE = [0.16, 1, 0.3, 1] as const;

const AERIAL_DRONE_SRC =
  '/assets/aistudio/07b4699b-5c10-4dd2-a131-5fac36f28e1f_2b71dc86.png';
const FPV_DRONE_SRC =
  '/assets/aistudio/2dc118ac-95e7-44af-87f0-b0975ff4be90_9891c288.png';
const AERIAL_VIDEO_WEB_SRC = '/assets/aerial-street-web.mp4';
const AERIAL_VIDEO_FALLBACK_SRC =
  '/assets/aistudio/Video_20261214_200550_790_61523d58.mp4';
const AERIAL_POSTER_SRC = '/assets/aerial-street-poster.jpg';

export function AerialDroneSlide() {
  const [droneError, setDroneError] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const attemptPlay = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Browser may defer playback until user interaction
      });
    }
  };

  useEffect(() => {
    attemptPlay();
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            attemptPlay();
          }
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="our-creations"
      aria-labelledby="aerial-heading"
      className="relative w-full min-h-[680px] lg:min-h-[760px] bg-black text-white overflow-hidden"
    >
      {/* Right-aligned Night Overhead Video Blended Into Pure Black */}
      <div className="absolute inset-y-0 right-0 w-full lg:w-[65%] bg-black overflow-hidden">
        {!videoError ? (
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster={AERIAL_POSTER_SRC}
            onCanPlay={attemptPlay}
            onLoadedData={attemptPlay}
            aria-label="Night aerial drone overhead street footage"
            onError={() => setVideoError(true)}
            className="h-full w-full object-cover object-[50%_22%] brightness-125 contrast-105"
          >
            <source src={AERIAL_VIDEO_WEB_SRC} type="video/mp4" />
            <source src={AERIAL_VIDEO_FALLBACK_SRC} type="video/mp4" />
          </video>
        ) : (
          <img
            src={AERIAL_POSTER_SRC}
            alt="Night aerial drone overhead street view"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-[50%_22%] brightness-125 contrast-105"
          />
        )}
        <div
          aria-hidden="true"
          className="aerial-video-feather pointer-events-none absolute inset-0"
        />
      </div>

      {/* Foreground Copy & Large Left-Anchored Flipped Aerial Drone */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-6 pt-16 pb-16 sm:px-10 sm:pt-20 sm:pb-20 lg:px-14 lg:pt-24 lg:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: STUDIO_EASE }}
          className="max-w-2xl"
        >
          <h1
            id="aerial-heading"
            className="text-[clamp(1.85rem,3.1vw,2.75rem)] font-medium tracking-[-0.02em] leading-[1.15] text-white text-balance"
          >
            Aerial Photography, when you need it
          </h1>
          <p className="mt-2.5 sm:pl-10 text-[15px] sm:text-base font-normal leading-[1.5] tracking-[0.005em] text-slate-200">
            Catch the overhead.
          </p>
        </motion.div>

        {/* Large Right-Facing Aerial Drone Positioned Further Left */}
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.1, ease: STUDIO_EASE }}
          className="mt-2 sm:mt-4 flex items-center justify-start"
        >
          <div className="perspective-float-1 -ml-8 sm:-ml-16 lg:-ml-28 xl:-ml-36">
            {!droneError ? (
              <img
                src={AERIAL_DRONE_SRC}
                alt="Aerial photography quadcopter drone"
                referrerPolicy="no-referrer"
                onError={() => setDroneError(true)}
                className="w-[380px] sm:w-[520px] lg:w-[660px] xl:w-[740px] h-auto object-contain select-none -scale-x-100 drop-shadow-[0_28px_36px_rgba(0,0,0,0.85)]"
              />
            ) : (
              <div className="h-64 w-80 rounded-xl bg-white/[0.04]" />
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

interface FpvClip {
  id: string;
  webSrc: string;
  fallbackSrc: string;
  posterSrc: string;
  label: string;
}

const FPV_CLIPS: FpvClip[] = [
  {
    id: 'indoor-flythrough',
    webSrc: '/assets/fpv-indoor-web.mp4',
    fallbackSrc: '/assets/aistudio/FPVshotcut_11a648a5.mp4',
    posterSrc: '/assets/fpv-indoor-poster.jpg',
    label: 'Indoor residential FPV drone flythrough',
  },
  {
    id: 'outdoor-trail-flythrough',
    webSrc: '/assets/fpv-outdoor-web.mp4',
    fallbackSrc: '/assets/aistudio/trimmedFPV__online-video-cutter.com__c8fb530b.mp4',
    posterSrc: '/assets/fpv-outdoor-poster.jpg',
    label: 'High-speed outdoor FPV forest trail flythrough',
  },
];

export function FpvFlythroughsSlide() {
  const [fpvError, setFpvError] = useState(false);
  const [failedVideos, setFailedVideos] = useState<Record<number, boolean>>({});
  const [activeClipIndex, setActiveClipIndex] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const playClip = (index: number, restart = false) => {
    const video = videoRefs.current[index];
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    if (restart) {
      video.currentTime = 0;
    }
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Browser may defer playback until user interaction
      });
    }
  };

  useEffect(() => {
    playClip(activeClipIndex);
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            playClip(activeClipIndex);
          }
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [activeClipIndex]);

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

  return (
    <section
      ref={sectionRef}
      aria-labelledby="fpv-heading"
      className="w-full bg-white text-[#111111] overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 sm:py-24 lg:px-14 lg:py-28">
        {/* Top-Left Editorial Headline */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: STUDIO_EASE }}
          className="max-w-xl"
        >
          <h2
            id="fpv-heading"
            className="text-[clamp(1.65rem,2.6vw,2.35rem)] font-medium tracking-[-0.02em] leading-[1.18] text-[#111111] text-balance"
          >
            FPV shots and flythroughs
          </h2>
          <p className="mt-2.5 max-w-[34ch] text-[15px] sm:text-base font-normal leading-[1.45] text-[#222222]">
            Get the cinematic flythrough or high speeds mixed with gaps for an
            immersive shot
          </p>
        </motion.div>

        {/* Large Left-Anchored Flipped FPV Drone Overlapping Enlarged Video Frame */}
        <div className="mt-10 sm:mt-14 relative flex flex-col items-center lg:flex-row lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.08, ease: STUDIO_EASE }}
            className="relative z-20 mb-2 flex items-center justify-start self-start lg:self-auto -ml-10 sm:-ml-16 lg:-ml-36 xl:-ml-44 lg:-mr-28 shrink-0"
          >
            <div className="perspective-float-2">
              {!fpvError ? (
                <img
                  src={FPV_DRONE_SRC}
                  alt="Cinewhoop FPV drone for indoor and outdoor flythroughs"
                  referrerPolicy="no-referrer"
                  onError={() => setFpvError(true)}
                  className="w-[340px] sm:w-[460px] lg:w-[540px] xl:w-[600px] h-auto object-contain select-none -scale-x-100 drop-shadow-[0_24px_30px_rgba(15,23,42,0.22)]"
                />
              ) : (
                <div className="h-56 w-72 rounded-xl bg-slate-100" />
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.12, ease: STUDIO_EASE }}
            className="relative z-10 w-full flex-1 max-w-[1040px] aspect-[16/9] overflow-hidden rounded-2xl bg-[#F4F5F7] shadow-[0_20px_48px_rgba(15,23,42,0.14)]"
          >
            {FPV_CLIPS.map((clip, index) => {
              const isActive = index === activeClipIndex;
              return (
                <div
                  key={clip.id}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                    isActive ? 'z-20 opacity-100' : 'z-10 opacity-0 pointer-events-none'
                  }`}
                >
                  {!failedVideos[index] ? (
                    <video
                      ref={(el) => {
                        videoRefs.current[index] = el;
                      }}
                      autoPlay={isActive}
                      muted
                      playsInline
                      preload="auto"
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
                      <source src={clip.webSrc} type="video/mp4" />
                      <source src={clip.fallbackSrc} type="video/mp4" />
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

            {/* Subtle Bottom Scrim & Clip Switcher */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-20 bg-gradient-to-t from-black/45 to-transparent"
            />
            <div
              role="group"
              aria-label="FPV video clip selector"
              className="absolute bottom-3 right-4 z-30 flex items-center gap-1"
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
                    className="flex h-10 items-center px-1.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-white rounded"
                  >
                    <span
                      className={`block h-[3px] rounded-full transition-all duration-300 ${
                        isActive ? 'w-8 bg-white' : 'w-4 bg-white/55 hover:bg-white/85'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
