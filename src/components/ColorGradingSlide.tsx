import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';
import { MoveHorizontal } from 'lucide-react';

const GRADING_PHOTO_SRC = '/assets/photos/harbor-dusk.webp';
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
      className="screen-section bg-[#0E121B] text-white"
    >
      <div className="wrap split-grid">
        <div className="split-left">
          <h2
            id="color-grading-heading"
            className="section-heading text-white"
          >
            Color grading for each photograph
          </h2>
          <p className="mt-4 max-w-[34ch] text-base font-normal leading-[1.55] tracking-[0.005em] text-slate-200">
            Grading recovers detail in difficult light and sets the tone of an
            image. Drag the divider to compare before and after.
          </p>
        </div>

        <div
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
          className="split-right group relative h-[min(54svh,460px)] min-h-[320px] w-full cursor-ew-resize touch-none overflow-hidden rounded-2xl border border-white/10 bg-[#151B28] select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:h-full lg:min-h-[420px]"
        >
          {!imageError ? (
            <>
              <div className="absolute inset-0">
                <img
                  src={GRADING_PHOTO_SRC}
                  alt="Harbor at dusk with boats and mountains, color graded comparison"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  onError={() => setImageError(true)}
                  className="color-grade-after-img h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#0a1626]/30 via-transparent to-[#ff6f2c]/14"
                />
              </div>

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
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#131926] to-[#1e293b] text-sm text-slate-200">
              Color grading comparison preview
            </div>
          )}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/45 to-transparent"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-5 top-4 text-xs font-medium text-white"
          >
            Ungraded
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-5 top-4 text-xs font-medium text-white"
          >
            Color graded
          </span>

          <div
            aria-hidden="true"
            className="color-grade-divider pointer-events-none absolute inset-y-0 flex -translate-x-1/2 flex-col items-center justify-center"
          >
            <div className="h-full w-[2px] bg-white/95 shadow-[0_0_12px_rgba(0,0,0,0.45)]" />
            <div className="absolute flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0E121B] shadow-[0_4px_14px_rgba(0,0,0,0.35)] transition-transform duration-150 motion-safe:group-hover:scale-110">
              <MoveHorizontal className="h-4 w-4" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
