import { memo, useEffect } from 'react';

interface StoryChapter {
  title: string;
  lines: string;
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  width: number;
  height: number;
}

const CHAPTERS: StoryChapter[] = [
  {
    title: 'On the Water',
    lines: 'The view from the property, graded for the light at the end of the day.',
    src: '/assets/photos/harbor-dusk.webp',
    alt: 'Harbor at dusk with boats and mountains',
    width: 1600,
    height: 1600,
  },
  {
    title: 'Along the Shore',
    lines: 'The coastline, the light and the details that place the property.',
    src: '/assets/gallery/breakwater-story.webp',
    alt: 'Sunset over the stone breakwater',
    width: 1100,
    height: 1100,
  },
  {
    title: 'From the Air',
    lines: 'The lot, the roof and the approach in one frame.',
    src: '/assets/photos/coast-cove.webp',
    alt: 'Aerial view of a green coastal cove and cliffs',
    width: 1600,
    height: 900,
  },
];

function PhotoStorySlide() {
  useEffect(() => {
    if (document.querySelector('script[data-moments-loader]')) return;
    const script = document.createElement('script');
    script.type = 'module';
    script.src = '/assets/moments/moments.js';
    script.dataset.momentsLoader = 'true';
    document.body.appendChild(script);
  }, []);

  return (
    <section
      id="photo-story"
      data-moment="photo-chapters"
      aria-labelledby="photo-story-heading"
      className="photo-story bg-page text-ink"
    >
      <div className="wrap mo-ph">
        <div className="mo-ph__head">
          <h2 id="photo-story-heading" className="section-heading text-ink">
            Real Estate Photography, 3 Ways
          </h2>
          <p className="text-base font-normal leading-[1.5] text-soft">
            The same shoot, read from the water, the shore and the air. Scroll
            to move through the set.
          </p>
          <a
            href="#perspectives"
            className="inline-flex min-h-[44px] w-fit items-center text-sm font-medium text-accent-ink underline decoration-current/30 underline-offset-4 transition-colors hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:text-base"
          >
            See the Full Service List
          </a>
        </div>

        <ol className="mo-ph__list">
          {CHAPTERS.map((chapter) => (
            <li key={chapter.title} className="mo-ph__ch">
              <figure className="mo-ph__pic">
                <img
                  src={chapter.src}
                  srcSet={chapter.srcSet}
                  sizes={chapter.sizes}
                  alt={chapter.alt}
                  width={chapter.width}
                  height={chapter.height}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
              </figure>
              <h3>{chapter.title}</h3>
              <p>{chapter.lines}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default memo(PhotoStorySlide);
