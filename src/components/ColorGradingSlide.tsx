import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { motion } from 'motion/react';

const STUDIO_EASE = [0.16, 1, 0.3, 1] as const;
const GRADING_PHOTO_SRC = '/assets/aistudio/unnamed_2baf72f2.webp';
const INITIAL_SPLIT = 52;

export default function ColorGradingSlide() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);
  const [split, setSplit] = useState(INITIAL_SPLIT);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    containerRef.current?.style.setProperty('--split', `${split}%`);
  }, [split]);

  const updateSplitFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const rawPercent = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(95, Math.max(5, rawPercent));
    el.style.setProperty('--split', `${clamped}%`);
    setSplit(clamped);
  }, []);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateSplitFromClientX(e.clientX);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    updateSplitFromClientX(e.clientX);
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSplit((prev) => Math.max(5, prev - 3));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSplit((prev) => Math.min(95, prev + 3));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setSplit(5);
    } else if (e.key === 'End') {
      e.preventDefault();
      setSplit(95);
    }
  };

  return (
    <section
      id="color-grading"
      aria-labelledby="color-grading-heading"
      className="w-full bg-[#0E121B] text-white overflow-hidden"
    >
      <div className="mx-auto flex max-w-[1600px] flex-col lg:flex-row lg:items-stretch">
        {/* Left Editorial Column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: STUDIO_EASE }}
          className="flex flex-col justify-start px-6 py-14 sm:px-10 sm:py-16 lg:w-[29%] xl:w-[27%] lg:px-14 lg:py-20 shrink-0"
        >
          <h2
            id="color-grading-heading"
            className="text-[clamp(1.75rem,2.6vw,2.35rem)] font-medium tracking-[-0.015em] leading-[1.12] text-white text-balance"
          >
            Professional
            <br />
            Color-
            <br />
            grading
          </h2>

          <p className="mt-5 max-w-[23ch] text-[15px] font-normal leading-[1.55] tracking-[0.005em] text-slate-200/90">
            Color grading can produce detailed images through bad lighting or
            change the tone or style of an image
          </p>
        </motion.div>

        {/* Right Interactive Before / After Comparison Slider */}
        <motion.div
          ref={containerRef}
          role="slider"
          tabIndex={0}
          aria-label="Color grading before and after comparison slider"
          aria-valuemin={5}
          aria-valuemax={95}
          aria-valuenow={Math.round(split)}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          initial={{ opacity: 0, scale: 0.985 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.08, ease: STUDIO_EASE }}
          className="group relative min-h-[380px] sm:min-h-[480px] lg:min-h-[600px] flex-1 overflow-hidden bg-[#151B28] select-none touch-none cursor-ew-resize focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white"
        >
          {!imageError ? (
            <>
              {/* Base Layer: Dramatic Color-Graded Image (Right Side) */}
              <div className="absolute inset-0">
                <img
                  src={GRADING_PHOTO_SRC}
                  alt="Dramatically color-graded ocean sunset pier photograph"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  onError={() => setImageError(true)}
                  className="color-grade-after-img h-full w-full object-cover object-center"
                />
                {/* Subtle split-tone grade: moody slate shadows + warm sunset glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#0a1626]/30 via-transparent to-[#ff6f2c]/14"
                />
              </div>

              {/* Top Clipped Layer: Muted / Ungraded Cool-Grey Image (Left Side) */}
              <div
                aria-hidden="true"
                className="color-grade-before-layer absolute inset-0"
              >
                <img
                  src={GRADING_PHOTO_SRC}
                  alt=""
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className="color-grade-before-img h-full w-full object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-0 bg-[#b8d4b0]/6" />
              </div>
            </>
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#131926] to-[#1e293b] text-sm text-slate-300">
              Color grading comparison preview
            </div>
          )}

          {/* Subtle Top Contrast Scrim & Unboxed Corner Labels */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/40 to-transparent"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-5 text-xs font-medium tracking-[0.04em] text-white/85"
          >
            Ungraded
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 right-5 text-xs font-medium tracking-[0.04em] text-white/95"
          >
            Color Graded
          </span>

          {/* Vertical Divider Line & Drag Handle */}
          <div
            aria-hidden="true"
            className="color-grade-divider pointer-events-none absolute inset-y-0 -translate-x-1/2 flex flex-col items-center justify-center"
          >
            <div className="h-full w-[2px] bg-white/95 shadow-[0_0_12px_rgba(0,0,0,0.45)]" />
            <div className="absolute flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0E121B] shadow-[0_4px_14px_rgba(0,0,0,0.35)] transition-transform duration-150 group-hover:scale-110">
              <MoveHorizontal className="h-4 w-4" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
