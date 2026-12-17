import { useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import {
  IsometricGridShadow,
  WireframeMeshVisual,
} from './PerspectiveVisuals';

interface PerspectiveItem {
  id: string;
  label: string;
  imageSrc?: string;
  imageAlt?: string;
  imageClassName?: string;
  fallbackVisual?: ReactNode;
  floatClass: string;
  shadowClass: string;
}

const PERSPECTIVES: PerspectiveItem[] = [
  {
    id: 'color-graded-photography',
    label: 'High-Quality Color-graded photography',
    imageSrc: '/assets/aistudio/076141ad-21e9-4b77-a303-d91699220f07_fabce66b.png',
    imageAlt: 'Sony mirrorless camera in isometric angle for high-quality photography',
    imageClassName: 'h-[168px] w-[168px]',
    floatClass: 'perspective-float-0',
    shadowClass: 'perspective-shadow-0',
  },
  {
    id: 'aerial-photography',
    label: 'Aerial Photography From Above',
    imageSrc: '/assets/aistudio/07b4699b-5c10-4dd2-a131-5fac36f28e1f_2b71dc86.png',
    imageAlt: 'Aerial photography quadcopter drone hovering',
    imageClassName: 'h-[190px] w-[190px]',
    floatClass: 'perspective-float-1',
    shadowClass: 'perspective-shadow-1',
  },
  {
    id: 'fpv-flythroughs',
    label: 'Indoor/Outdoor FPV cinematic flythroughs',
    imageSrc: '/assets/aistudio/2dc118ac-95e7-44af-87f0-b0975ff4be90_9891c288.png',
    imageAlt: 'Cinewhoop FPV drone for indoor and outdoor flythroughs',
    imageClassName: 'h-[190px] w-[190px]',
    floatClass: 'perspective-float-2',
    shadowClass: 'perspective-shadow-2',
  },
  {
    id: '3d-mapping',
    label: '3D Mapping',
    fallbackVisual: <WireframeMeshVisual />,
    floatClass: 'perspective-float-3',
    shadowClass: 'perspective-shadow-3',
  },
];

const STUDIO_EASE = [0.16, 1, 0.3, 1] as const;

export default function PerspectivesSlide() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="perspectives"
      aria-labelledby="perspectives-heading"
      className="w-full bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Section Title & Lead */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: STUDIO_EASE }}
          className="max-w-2xl"
        >
          <h2
            id="perspectives-heading"
            className="text-[clamp(1.65rem,2.6vw,2.25rem)] font-medium tracking-[-0.02em] leading-[1.18] text-[#111111] text-balance"
          >
            Photography from all perspectives
          </h2>
          <p className="mt-2.5 max-w-[26ch] text-[15px] sm:text-base font-normal leading-[1.45] text-[#222222]">
            Every angle you need, for your real estate property
          </p>
        </motion.div>

        {/* 4-Column Hovering Showcase */}
        <div className="mt-14 sm:mt-16 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {PERSPECTIVES.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
                ease: STUDIO_EASE,
              }}
              className="group flex flex-col items-start"
            >
              {/* Visual Hover Stage + Isometric Grid Shadow */}
              <div className="relative flex w-full flex-col items-center justify-end pt-2">
                <div
                  className={`flex h-[175px] w-full items-center justify-center transition-transform duration-300 ease-out group-hover:-translate-y-2 ${item.floatClass}`}
                >
                  {item.imageSrc && !failedImages[item.id] ? (
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt ?? item.label}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className={`object-contain select-none drop-shadow-[0_14px_18px_rgba(15,23,42,0.16)] ${
                        item.imageClassName ?? 'h-[175px] w-[175px]'
                      }`}
                    />
                  ) : (
                    item.fallbackVisual ?? (
                      <div className="flex h-32 w-40 items-center justify-center rounded-xl bg-slate-100 text-xs text-slate-500">
                        {item.label}
                      </div>
                    )
                  )}
                </div>

                {/* Isometric Grid + Cast Shadow Underneath */}
                <div className="-mt-3 w-full">
                  <IsometricGridShadow
                    idSuffix={item.id}
                    shadowClass={item.shadowClass}
                  />
                </div>
              </div>

              {/* Caption */}
              <p className="mt-3 max-w-[22ch] text-[14px] font-normal leading-[1.4] text-[#1a1a1a]">
                {item.label}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
