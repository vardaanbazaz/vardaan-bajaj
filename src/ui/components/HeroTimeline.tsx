import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { VSURVEILLANCE_PATH } from '../publicationPaths';

interface Callout {
  side: 'left' | 'right';
  /* Horizontal distance from the axis, % of the column width */
  offset: number;
  /* Height of the label's date line, % from the top of the axis. Hand-placed so labels never collide */
  labelY: number;
}

interface TimelineEntry {
  date: string;
  title: string;
  detail: string;
  link?: string;
  /* Months since Jan 2022: [start, end] draws a bar, a single number a dot. None for the B.Tech (the axis itself) */
  at?: number | [number, number];
  callout?: Callout;
}

// Newest first
const ENTRIES: TimelineEntry[] = [
  {
    date: 'Jan – Jun 2026',
    title: 'DRDO Hyderabad · R&D intern',
    detail: 'C simulation framework, Radix-2 FFT, RS-422',
    link: '/experience#hyderabad-exp',
    at: [48, 54],
    callout: { side: 'right', offset: 6, labelY: 7 },
  },
  {
    date: 'Dec 2025',
    title: 'V-Surveillance',
    detail: 'IEEE CICT, first author',
    link: VSURVEILLANCE_PATH,
    at: 47.5,
    callout: { side: 'left', offset: 10, labelY: 20 },
  },
  {
    date: 'May – Aug 2025',
    title: 'AgryBin · Web/App developer',
    detail: 'Internship, sole developer',
    link: '/experience#raipur-exp',
    at: [40, 44],
    callout: { side: 'right', offset: 12, labelY: 35 },
  },
  {
    date: 'Mar 2024',
    title: 'Web Page Linker · IEEE IATMSI, co-author',
    detail: "Reusable Python classes built from a web page's sections, so scraping code isn't rewritten for every URL.",
    link: '/publications#linker',
    at: 26.5,
    callout: { side: 'left', offset: 4, labelY: 45 },
  },
  {
    date: '2022 – 2026',
    title: 'B.Tech, IIIT Naya Raipur',
    detail: 'Data Science and Artificial Intelligence. Coursework includes Deep Learning, Computer Vision and NLP.',
  },
];

// The axis runs from the start of 2022 (bottom) to the end of 2026 (top), linear by month
const AXIS_MONTHS = 60;
const axisY = (month: number) => `${((AXIS_MONTHS - month) / AXIS_MONTHS) * 100}%`;
const midMonth = (at: number | [number, number]) => (Array.isArray(at) ? (at[0] + at[1]) / 2 : at);

// Education is not rendered on /experience, so B.Tech has no link and shows as plain text.
function EntryText({ entry, detailId }: { entry: TimelineEntry; detailId: string }) {
  const heading = (
    <>
      <span className="block font-mono text-date text-muted">{entry.date}</span>
      <span className="block text-name text-text">{entry.title}</span>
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

const LIST_LABEL = 'Education, work and publications timeline';

export const HeroTimeline: React.FC = () => {
  // Newest (DRDO) is active until another entry is hovered or focused; no reset on mouse leave
  const [active, setActive] = useState(0);
  const activate = (i: number) => ({ onMouseEnter: () => setActive(i), onFocus: () => setActive(i) });

  return (
    <>
      {/* Below xl: plain list */}
      <ol aria-label={LIST_LABEL} className="m-0 ml-1 list-none border-l border-hairline p-0 xl:hidden">
        {ENTRIES.map((entry, i) => {
          const isActive = active === i;
          const detailId = `hero-timeline-detail-${i}`;
          return (
            <li key={entry.date} {...activate(i)} className="relative py-2 pl-6">
              <span
                aria-hidden="true"
                className={`absolute top-[19px] -left-[4px] size-[7px] rounded-full ${isActive ? 'bg-link' : 'bg-rule'}`}
              />
              <EntryText entry={entry} detailId={detailId} />
              <div id={detailId} className={detailClass(isActive)}>
                <div className="relative">
                  <span aria-hidden="true" className="absolute top-[0.85em] -left-6 w-4 border-t border-hairline" />
                  <p className="m-0 text-support text-muted">{entry.detail}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {/* From xl: callouts around a dated axis. --timeline-h is tunable; much shorter than this and labels collide */}
      <div className="relative hidden h-(--timeline-h) [--timeline-h:580px] xl:block">
        <svg aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible">
          <line x1="50%" x2="50%" y1="0" y2="100%" className="stroke-hairline" />
          {ENTRIES.map(({ date, at, callout }, i) => {
            if (at === undefined || !callout) return null;
            const isActive = active === i;
            const endX = callout.side === 'right' ? 50 + callout.offset : 50 - callout.offset;
            return (
              <g key={date}>
                <line
                  x1="50%"
                  y1={axisY(midMonth(at))}
                  x2={`${endX}%`}
                  y2={`${callout.labelY}%`}
                  className={isActive ? 'stroke-link' : 'stroke-hairline'}
                />
                {Array.isArray(at) ? (
                  <line x1="50%" x2="50%" y1={axisY(at[1])} y2={axisY(at[0])} strokeWidth="5" className="stroke-link" />
                ) : (
                  <circle cx="50%" cy={axisY(at)} r="3.5" className={isActive ? 'fill-link' : 'fill-rule'} />
                )}
              </g>
            );
          })}
        </svg>
        <ol aria-label={LIST_LABEL} className="m-0 list-none p-0">
          {ENTRIES.map((entry, i) => {
            const detailId = `hero-timeline-callout-detail-${i}`;
            const { side, offset } = entry.callout ?? { side: 'right' as const, offset: 4 };
            // 0.85em at --text-date = half the date line, so the leader meets the middle of the date
            const vertical = entry.callout ? { top: `calc(${entry.callout.labelY}% - 0.85 * var(--text-date))` } : { bottom: 0 };
            return (
              <li
                key={entry.date}
                {...activate(i)}
                className={`absolute ${side === 'right' ? 'right-0 pl-2' : 'left-0 pr-2 text-right'}`}
                style={{ ...vertical, [side === 'right' ? 'left' : 'right']: `${50 + offset}%` }}
              >
                <EntryText entry={entry} detailId={detailId} />
                <p id={detailId} className={`m-0 text-support text-muted ${detailClass(active === i)}`}>{entry.detail}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </>
  );
};

export default HeroTimeline;
