import { memo, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { WireframeMeshVisual } from './PerspectiveVisuals';

interface PerspectiveItem {
  id: string;
  kicker: string;
  label: string;
  href: string;
  imageSrc?: string;
  imageAlt?: string;
  imagePosition?: string;
  imageWidth?: number;
  imageHeight?: number;
  variant?: 'cover' | 'scan';
}

const PERSPECTIVES: PerspectiveItem[] = [
  {
    id: 'color-graded-photography',
    kicker: 'Ground',
    href: '#color-grading',
    label: 'High-Quality Color-Graded Photography',
    imageSrc: '/assets/photos/canal-dusk.webp',
    imageAlt: 'Canal-side buildings and boats reflected in still water at dusk',
    imagePosition: 'center 62%',
    imageWidth: 1200,
    imageHeight: 1600,
  },
  {
    id: 'aerial-photography',
    kicker: 'Aerial',
    href: '#our-creations',
    label: 'Aerial Photography from Above',
    imageSrc: '/assets/photos/coast-cove.webp',
    imageAlt: 'Aerial view of a green coastal cove and cliffs',
    imagePosition: 'center 56%',
  },
  {
    id: 'fpv-flythroughs',
    kicker: 'FPV',
    href: '#our-creations',
    label: 'Indoor/Outdoor FPV Cinematic Flythroughs',
    imageSrc: '/assets/photos/city-dusk.webp',
    imageAlt: 'Aerial view of a city neighborhood at dusk with lights coming on',
    imagePosition: 'center 55%',
  },
  {
    id: '3d-mapping',
    kicker: '3D',
    href: '#3d-mapping',
    label: '3D Mapping and Property Scans',
    imageSrc: '/assets/photos/dollhouse-scan.webp',
    imageAlt: '3D architectural dollhouse scan of a multi-story home',
    variant: 'scan',
  },
];

function PerspectivesSlide() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="perspectives"
      aria-labelledby="perspectives-heading"
      className="perspectives-screen screen-section section-flush seam-sm bg-page text-ink"
    >
      <div className="wrap">
        <div className="max-w-3xl">
          <p className="eyebrow mb-4">Services</p>
          <h2 id="perspectives-heading" className="section-heading text-ink">
            Real Estate Photography from Every Angle
          </h2>
          <p className="mt-3 max-w-[42ch] text-[1.02rem] font-normal leading-[1.55] text-soft">
            Every perspective your property needs, from the ground to the air
            and into a full 3D scan.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {PERSPECTIVES.map((item, index) => {
            const imageFailed = failedImages[item.id] || !item.imageSrc;
            return (
              <a
                key={item.id}
                href={item.href}
                className="hover-lift group relative flex h-[clamp(330px,40svh,420px)] min-w-0 flex-col overflow-hidden rounded-[1.75rem] bg-[#111a28] text-white shadow-[0_18px_45px_rgba(15,23,42,0.12)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                {item.variant === 'scan' ? (
                  <div aria-hidden="true" className="absolute inset-0">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_44%,rgba(77,143,196,0.42),transparent_64%)]" />
                    <WireframeMeshVisual className="absolute inset-0 h-full w-full opacity-35" />
                  </div>
                ) : null}

                {!imageFailed && item.variant !== 'scan' ? (
                  <img
                    src={item.imageSrc}
                    alt={item.imageAlt ?? item.label}
                    referrerPolicy="no-referrer"
                    width={item.imageWidth ?? 1600}
                    height={item.imageHeight ?? 900}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: item.imagePosition ?? 'center' }}
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className="media-zoom absolute inset-0 h-full w-full select-none object-cover"
                  />
                ) : !imageFailed && item.variant === 'scan' ? (
                  <img
                    src={item.imageSrc}
                    alt={item.imageAlt ?? item.label}
                    referrerPolicy="no-referrer"
                    width={1000}
                    height={1000}
                    loading="lazy"
                    decoding="async"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className="media-zoom absolute inset-x-0 bottom-[12%] top-[16%] mx-auto h-[72%] w-auto max-w-[84%] select-none object-contain drop-shadow-[0_18px_30px_rgba(0,0,0,0.45)]"
                  />
                ) : (
                  <WireframeMeshVisual className="absolute inset-0 h-full w-full p-6 opacity-70" />
                )}

                <div
                  aria-hidden="true"
                  className={
                    item.variant === 'scan'
                      ? 'absolute inset-0 bg-gradient-to-t from-[#08111f] via-[#08111f]/25 to-[#08111f]/55'
                      : 'absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-black/45'
                  }
                />

                <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-white/70">
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <span>{item.kicker}</span>
                  </div>

                  <div className="flex items-end justify-between gap-4">
                    <h3 className="max-w-[15ch] font-display text-[clamp(1.55rem,2vw,2.05rem)] font-normal leading-[1.02] tracking-[-0.012em] text-white">
                      {item.label}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="mb-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/30 bg-black/15 text-white transition-colors duration-200 group-hover:border-white group-hover:bg-white group-hover:text-[#14191f]"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        <div className="mt-6">
          <a
            href="#our-creations"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-ink underline decoration-copper/60 underline-offset-[6px] transition-colors hover:decoration-copper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:text-[0.95rem]"
          >
            See the aerial and FPV work
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default memo(PerspectivesSlide);
