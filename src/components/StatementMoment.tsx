import { memo } from 'react';

function StatementMoment() {
  return (
    <section
      data-moment="word-highlight"
      aria-labelledby="statement-heading"
      className="statement-moment screen-section section-flush bg-surface text-ink"
    >
      <div className="wrap">
        <h2 id="statement-heading" className="sr-only">
          How the Shoot Works
        </h2>
        <div className="my-auto">
          <p className="eyebrow mb-7">Approach</p>
          <p className="mo-wh__text">
            You get more than pictures of a property: a shoot that reads the
            light, the street and the shape of the place, then grades{' '}
            <strong>every frame</strong> by hand.
          </p>
        </div>
      </div>
    </section>
  );
}

export default memo(StatementMoment);
