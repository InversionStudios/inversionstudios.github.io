import { useState, type ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { WireframeMeshVisual } from './PerspectiveVisuals';

interface PerspectiveItem {
  id: string;
  label: string;
  href: string;
  imageSrc?: string;
  imageAlt?: string;
  imageFit?: 'contain' | 'cover';
  fallbackVisual?: ReactNode;
}

const PERSPECTIVES: PerspectiveItem[] = [
  {
    id: 'color-graded-photography',
    href: '#color-grading',
    label: 'High-quality color-graded photography',
    imageSrc: '/assets/gear/camera-sony.webp',
    imageAlt: 'Sony mirrorless camera used for real estate photography',
    imageFit: 'contain',
  },
  {
    id: 'aerial-photography',
    href: '#our-creations',
    label: 'Aerial photography from above',
    imageSrc: '/assets/gear/drone-mavic.webp',
    imageAlt: 'Aerial photography quadcopter drone hovering',
    imageFit: 'contain',
  },
  {
    id: 'fpv-flythroughs',
    href: '#fpv-flythroughs',
    label: 'Indoor/Outdoor FPV cinematic flythroughs',
    imageSrc: '/assets/gear/drone-fpv.webp',
    imageAlt: 'Cinewhoop FPV drone for indoor and outdoor flythroughs',
    imageFit: 'contain',
  },
  {
    id: '3d-mapping',
    href: '#3d-mapping',
    label: '3D mapping and property scans',
    fallbackVisual: <WireframeMeshVisual />,
  },
];

export default function PerspectivesSlide() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="perspectives"
      aria-labelledby="perspectives-heading"
      className="screen-section section-flush seam-sm bg-page text-ink"
    >
      <div className="wrap">
        <div className="max-w-3xl">
          <h2 id="perspectives-heading" className="section-heading text-ink">
            Real estate photography from every angle
          </h2>
          <p className="mt-3 max-w-[38ch] text-base font-normal leading-[1.5] text-soft">
            Every perspective your property needs, from the ground to the air
            and into a full 3D scan.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 sm:mt-8 sm:gap-x-6 lg:grid-cols-4 lg:gap-8">
          {PERSPECTIVES.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="hover-lift group flex min-w-0 flex-col rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <h3 className="mb-3 max-w-[22ch] text-sm font-medium leading-[1.35] text-ink sm:text-base">
                {item.label}
              </h3>
              <div className="aspect-square w-full overflow-hidden rounded-2xl border border-line bg-surface-2 p-3 sm:p-5 md:aspect-[4/3] lg:aspect-[4/5]">
                <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-xl bg-surface">
                  {item.imageSrc && !failedImages[item.id] ? (
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt ?? item.label}
                      referrerPolicy="no-referrer"
                      width={720}
                      height={720}
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className={`media-zoom h-full w-full select-none ${
                        item.imageFit === 'cover'
                          ? 'object-cover'
                          : 'object-contain p-2'
                      }`}
                    />
                  ) : (
                    item.fallbackVisual ?? (
                      <span className="text-xs text-muted">{item.label}</span>
                    )
                  )}
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-6">
          <a
            href="#our-creations"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-accent-ink underline decoration-current/30 underline-offset-4 transition-colors hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:text-base"
          >
            See the aerial and FPV work
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
