import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { VSURVEILLANCE_PATH } from '../publicationPaths';

interface TimelineEntry {
  date: string;
  title: string;
  detail: string;
  link?: string;
}

// Newest start date first
const ENTRIES: TimelineEntry[] = [
  {
    date: 'Jan – Jun 2026',
    title: 'DRDO Hyderabad · R&D intern',
    detail: 'Built a C simulation framework with a Radix-2 FFT and RS-422 framing.',
    link: '/experience#hyderabad-exp',
  },
  {
    date: 'Dec 2025',
    title: 'V-Surveillance · IEEE CICT, first author',
    detail: 'Detection and tracking pipeline for drone imagery.',
    link: VSURVEILLANCE_PATH,
  },
  {
    date: 'May – Aug 2025',
    title: 'AgryBin · Web/App developer (internship)',
    detail: 'Sole developer: brand website and a Flutter Android app.',
    link: '/experience#raipur-exp',
  },
  {
    date: 'Mar 2024',
    title: 'Web Page Linker · IEEE IATMSI, co-author',
    detail: 'An Enhanced Object-Oriented Programming-Based Web Page Linker.',
    link: '/publications#linker',
  },
  {
    date: '2022 – 2026',
    title: 'B.Tech, IIIT Naya Raipur',
    detail: 'Data Science and Artificial Intelligence. Coursework includes Deep Learning, Computer Vision and NLP.',
  },
];

// Education is not rendered on /experience, so B.Tech has no link and shows as plain text.
export const HeroTimeline: React.FC = () => {
  // Newest (DRDO) is active until another entry is hovered or focused; no reset on mouse leave
  const [active, setActive] = useState(0);

  return (
    <ol aria-label="Education, work and publications timeline" className="m-0 ml-1 list-none border-l border-hairline p-0">
      {ENTRIES.map((entry, i) => {
        const isActive = active === i;
        const detailId = `hero-timeline-detail-${i}`;
        const heading = (
          <>
            <span className="block font-mono text-date text-muted">{entry.date}</span>
            <span className="block text-name text-text">{entry.title}</span>
          </>
        );
        return (
          <li key={entry.date} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} className="relative pl-6">
            <span
              aria-hidden="true"
              className={`absolute top-[19px] -left-[4px] size-[7px] rounded-full ${isActive ? 'bg-link' : 'bg-rule'}`}
            />
            {entry.link ? (
              <Link to={entry.link} aria-describedby={detailId} className="block min-h-11 py-2 text-inherit no-underline">
                {heading}
              </Link>
            ) : (
              <div aria-describedby={detailId} className="min-h-11 py-2">{heading}</div>
            )}
            {/* Always in the DOM for screen readers; sr-only when inactive, always shown without hover */}
            <div id={detailId} className={isActive ? '' : 'sr-only [@media(hover:none)]:not-sr-only'}>
              <div className="relative pb-2">
                <span aria-hidden="true" className="absolute top-[0.85em] -left-6 w-4 border-t border-hairline" />
                <p className="m-0 line-clamp-2 text-support text-muted">{entry.detail}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
};

export default HeroTimeline;
