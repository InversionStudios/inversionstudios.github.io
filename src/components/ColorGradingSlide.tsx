import {
  memo,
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

const GRADING_NOTES = [
  'Balanced white balance',
  'Recovered shadows and highlights',
  'One look across the set',
];

function ColorGradingSlide() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);
  const splitRef = useRef(INITIAL_SPLIT);
  const [split, setSplit] = useState(INITIAL_SPLIT);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    containerRef.current?.style.setProperty('--split', `${INITIAL_SPLIT}%`);
  }, []);

  const applySplitToDom = useCallback((value: number) => {
    splitRef.current = value;
    containerRef.current?.style.setProperty('--split', `${value}%`);
  }, []);

  const commitSplit = useCallback(
    (next: number) => {
      const clamped = Math.min(95, Math.max(5, next));
      applySplitToDom(clamped);
      setSplit(clamped);
    },
    [applySplitToDom]
  );

  const updateSplitFromClientX = useCallback(
    (clientX: number) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0) return;
      const rawPercent = ((clientX - rect.left) / rect.width) * 100;
      const clamped = Math.min(95, Math.max(5, rawPercent));
      applySplitToDom(clamped);
    },
    [applySplitToDom]
  );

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
    setSplit(splitRef.current);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      commitSplit(splitRef.current - 3);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      commitSplit(splitRef.current + 3);
    } else if (e.key === 'Home') {
      e.preventDefault();
      commitSplit(5);
    } else if (e.key === 'End') {
      e.preventDefault();
      commitSplit(95);
    }
  };

  const splitPercent = Math.round(split);

  return (
    <section
      id="color-grading"
      aria-labelledby="color-grading-heading"
      className="grading-section screen-section text-white"
    >
      <div className="wrap split-grid">
        <div className="split-left grading-copy flex flex-col">
          <div>
            <p className="eyebrow mb-4 text-[#e0a783]">Color grading</p>
            <h2
              id="color-grading-heading"
              className="section-heading text-white"
            >
              Color Grading for Each Photograph
            </h2>
            <p className="mt-4 max-w-[36ch] text-base font-normal leading-[1.6] text-white/70">
              Grading recovers detail in difficult light and sets the tone of
              an image. Drag the divider to compare before and after.
            </p>
          </div>

          <ul className="mt-8 hidden flex-col gap-3 border-t border-white/12 pt-6 text-sm leading-[1.45] text-white/65 md:flex">
            {GRADING_NOTES.map((item, index) => (
              <li key={item} className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="font-mono text-[10px] tracking-[0.14em] text-[#e0a783]"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span aria-hidden="true" className="h-px w-4 bg-white/25" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div
          ref={containerRef}
          role="slider"
          tabIndex={0}
          aria-label="Color grading before and after comparison slider"
          aria-valuemin={5}
          aria-valuemax={95}
          aria-valuenow={splitPercent}
          aria-valuetext={`${splitPercent}% ungraded and ${100 - splitPercent}% color graded`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          className="split-right grading-frame group relative h-[min(54svh,460px)] min-h-[320px] w-full cursor-ew-resize touch-none overflow-hidden rounded-[1.75rem] bg-[#10161f] select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:h-full lg:min-h-[420px]"
        >
          {!imageError ? (
            <>
              <div className="absolute inset-0">
                <img
                  src={GRADING_PHOTO_SRC}
                  alt="Harbor at dusk with boats and mountains, color graded comparison"
                  width={1600}
                  height={1600}
                  loading="lazy"
                  decoding="async"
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
                  width={1600}
                  height={1600}
                  loading="lazy"
                  decoding="async"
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
            className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/55 via-black/15 to-transparent"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-4 rounded-full border border-white/20 bg-black/35 px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-white/90 backdrop-blur-md sm:left-5 sm:top-5"
          >
            Ungraded
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-4 rounded-full border border-white/20 bg-black/35 px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-white/90 backdrop-blur-md sm:right-5 sm:top-5"
          >
            Color graded
          </span>

          <div
            aria-hidden="true"
            className="color-grade-divider pointer-events-none absolute inset-y-0 z-10 flex -translate-x-1/2 flex-col items-center justify-center"
          >
            <div className="h-full w-[2px] bg-white/95 shadow-[0_0_12px_rgba(0,0,0,0.45)]" />
            <div className="absolute flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0b1017] shadow-[0_4px_14px_rgba(0,0,0,0.35)] transition-transform duration-150 motion-safe:group-hover:scale-110">
              <MoveHorizontal className="h-4 w-4" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(ColorGradingSlide);
