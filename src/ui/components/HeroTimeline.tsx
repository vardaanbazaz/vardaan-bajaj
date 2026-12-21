import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { VSURVEILLANCE_PATH } from '../publicationPaths';
import { linkClass } from './ProjectRow';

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
    link: '/experience',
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
    link: '/experience',
  },
  {
    date: 'Mar 2024',
    title: 'Web Page Linker · IEEE IATMSI, co-author',
    detail: 'An Enhanced Object-Oriented Programming-Based Web Page Linker.',
    link: '/publications',
  },
  {
    date: '2022 – 2026',
    title: 'B.Tech, IIIT Naya Raipur',
    detail: 'Data Science and Artificial Intelligence. Coursework includes Deep Learning, Computer Vision and NLP.',
  },
];

export const HeroTimeline: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <ol aria-label="Education, work and publications timeline" className="m-0 ml-1 list-none border-l border-hairline p-0">
      {ENTRIES.map((entry, i) => {
        const open = openIndex === i;
        const panelId = `hero-timeline-detail-${i}`;
        return (
          <li key={entry.date} className="relative pl-6">
            <span
              aria-hidden="true"
              className={`absolute top-[19px] -left-[4px] size-[7px] rounded-full ${open ? 'bg-link' : 'bg-rule'}`}
            />
            <button
              type="button"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpenIndex(open ? null : i)}
              className="block min-h-11 w-full cursor-pointer border-0 bg-transparent px-0 py-2 text-left font-[inherit] text-inherit"
            >
              <span className="block font-mono text-xs text-muted">{entry.date}</span>
              <span className="block text-base text-text">{entry.title}</span>
            </button>
            <div id={panelId} hidden={!open} className="relative pb-2">
              <span aria-hidden="true" className="absolute top-[0.85em] -left-6 w-4 border-t border-hairline" />
              <p className="m-0 text-[15px] text-body">{entry.detail}</p>
              {entry.link && (
                <Link to={entry.link} className={`${linkClass} text-[15px]`}>Read more</Link>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
};

export default HeroTimeline;
