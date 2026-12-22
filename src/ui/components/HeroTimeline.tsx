import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { VSURVEILLANCE_PATH } from '../publicationPaths';

interface TimelineEntry {
  date: string;
  title: string;
  detail: string;
  link?: string;
  /* Months since Jan 2022: [start, end] draws a bar, a single number a dot */
  at: number | [number, number];
  side: 'left' | 'right';
}

// Newest first
const ENTRIES: TimelineEntry[] = [
  {
    date: 'Jan – Jun 2026',
    title: 'DRDO Hyderabad · R&D intern',
    detail: 'C simulation framework, Radix-2 FFT, RS-422',
    link: '/experience#hyderabad-exp',
    at: [48, 54],
    side: 'right',
  },
  {
    date: 'Dec 2025',
    title: 'V-Surveillance',
    detail: 'IEEE CICT · first author',
    link: VSURVEILLANCE_PATH,
    at: 47.5,
    side: 'left',
  },
  {
    date: 'May – Aug 2025',
    title: 'AgryBin · Web/App developer',
    detail: 'Internship, sole developer',
    link: '/experience#raipur-exp',
    at: [40, 44],
    side: 'right',
  },
  {
    date: 'Mar 2024',
    title: 'Web Page Linker',
    detail: 'IEEE IATMSI · co-author',
    link: '/publications#linker',
    at: 26.5,
    side: 'left',
  },
  {
    date: '2022 – 2026',
    title: 'B.Tech, IIIT Naya Raipur',
    detail: 'Data Science and Artificial Intelligence',
    at: 0,
    side: 'right',
  },
];

// The axis runs from the start of 2022 (bottom) to the end of 2026 (top), linear by month
const AXIS_MONTHS = 60;
const fromTop = (month: number) => (AXIS_MONTHS - month) / AXIS_MONTHS;
const midMonth = (at: number | [number, number]) => (Array.isArray(at) ? (at[0] + at[1]) / 2 : at);
const pct = (fraction: number) => `${+(fraction * 100).toFixed(2)}%`;

/* Label spacing, in px at the smallest axis height of a layout (min height - --tl-top - --tl-bottom in index.css).
   Taller containers only spread labels further, since positions are percentages. */
const LABEL_GAP = 96; // date + title + up to three detail lines
const LAST_DROP = 24; // the oldest label hangs below the axis end
const AXIS_TWO_SIDED = 440 - 32 - 104;
const AXIS_ONE_SIDED = 560 - 32 - 104;

// Each label sits level with its date, pushed down only as far as needed to clear the one above it
function spread(entries: TimelineEntry[], axis: number) {
  let free = 0;
  return entries.map(({ at }, i) => {
    const drop = i === ENTRIES.length - 1 ? LAST_DROP : 0;
    const y = Math.max(fromTop(midMonth(at)) * axis + drop, free);
    free = y + LABEL_GAP;
    return pct((y - drop) / axis);
  });
}

const ONE_SIDED_Y = spread(ENTRIES, AXIS_ONE_SIDED);
const TWO_SIDED_Y = (() => {
  const bySide = (['left', 'right'] as const).flatMap((side) => {
    const column = ENTRIES.filter((entry) => entry.side === side);
    const ys = spread(column, AXIS_TWO_SIDED);
    return column.map((entry, i) => [entry, ys[i]] as const);
  });
  const lookup = new Map(bySide);
  return ENTRIES.map((entry) => lookup.get(entry) as string);
})();

// Education is not rendered on /experience, so B.Tech has no link and shows as plain text.
function EntryText({ entry, detailId, isActive }: { entry: TimelineEntry; detailId: string; isActive: boolean }) {
  const heading = (
    <>
      <span className={`block font-mono text-date uppercase xl:whitespace-nowrap ${isActive ? 'text-link' : 'text-muted'}`}>
        {entry.date}
      </span>
      <span
        className={`block text-name text-text xl:whitespace-nowrap ${isActive ? 'underline decoration-link decoration-1 underline-offset-4' : ''}`}
      >
        {entry.title}
      </span>
    </>
  );
  return entry.link ? (
    <Link to={entry.link} aria-describedby={detailId} className="block min-h-11 text-inherit no-underline">
      {heading}
    </Link>
  ) : (
    <div aria-describedby={detailId} className="min-h-11">{heading}</div>
  );
}

// Always in the DOM for screen readers; sr-only when inactive, always shown without hover
const detailClass = (isActive: boolean) => (isActive ? '' : 'sr-only [@media(hover:none)]:not-sr-only');

/* One set of nodes; the .timeline rules in index.css turn it into the two-sided (from 640px) or
   single-sided (below) callout. Each entry only passes its own positions as custom properties. */
export const HeroTimeline: React.FC = () => {
  // Nothing is active until hover or focus; leaving the whole timeline (not one entry) clears it, so no flicker
  const [active, setActive] = useState<number | null>(null);
  const clear = () => setActive(null);
  const activate = (i: number) => ({ onMouseEnter: () => setActive(i), onFocus: () => setActive(i) });

  return (
    <div
      className="timeline"
      onMouseLeave={clear}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) clear();
      }}
    >
      <span aria-hidden="true" className="timeline-tick font-mono text-date text-muted">2026</span>
      <div className="timeline-plot">
        <span aria-hidden="true" className="timeline-axis bg-rule" />
        <ol aria-label="Education, work and publications timeline" className="m-0 list-none p-0">
          {ENTRIES.map((entry, i) => {
            const isActive = active === i;
            const isLast = i === ENTRIES.length - 1;
            const { at } = entry;
            const detailId = `hero-timeline-detail-${i}`;
            const vars = {
              '--a': pct(fromTop(midMonth(at))),
              '--y-one': ONE_SIDED_Y[i],
              '--y-two': TWO_SIDED_Y[i],
              '--drop': isLast ? `${LAST_DROP}px` : '0px',
              // Single-sided only: alternate the leader length so the labels stagger
              '--lead-one': i % 2 ? '52px' : '32px',
            } as React.CSSProperties;
            const markColour = isActive ? 'bg-link' : isLast ? 'bg-rule' : 'bg-muted';
            return (
              <li
                key={entry.date}
                {...activate(i)}
                data-side={entry.side}
                data-active={isActive || undefined}
                className="timeline-entry"
                style={vars}
              >
                {Array.isArray(at) ? (
                  <span
                    aria-hidden="true"
                    className={`timeline-bar ${markColour}`}
                    // Inset 3px at each end so neighbouring marks do not touch
                    style={{
                      top: `calc(${pct(fromTop(at[1]))} + 3px)`,
                      height: `calc(${pct((at[1] - at[0]) / AXIS_MONTHS)} - 6px)`,
                    }}
                  />
                ) : (
                  <span aria-hidden="true" className={`timeline-dot ${markColour}`} />
                )}
                <svg aria-hidden="true" className="timeline-leader" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <polyline
                    points="0,0 55,100 100,100"
                    fill="none"
                    vectorEffect="non-scaling-stroke"
                    className={isActive ? 'stroke-link stroke-2' : 'stroke-rule'}
                  />
                </svg>
                <div className="timeline-label leading-[1.35]">
                  <EntryText entry={entry} detailId={detailId} isActive={isActive} />
                  <p id={detailId} className={`m-0 text-support text-muted ${detailClass(isActive)}`}>{entry.detail}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
};

export default HeroTimeline;
