import React from 'react';
import { Link } from 'react-router-dom';
import { FactPanel, type FactRow } from '../components/FactPanel';
import { Footer } from '../components/Footer';
import { HeroTimeline } from '../components/HeroTimeline';
import { HomeProjectRow } from '../components/HomeProjectRow';
import { linkClass } from '../components/ProjectRow';
import { SectionHeading } from '../components/SectionHeading';
import { projectById } from '../projects';
import { VSURVEILLANCE_PATH } from '../publicationPaths';
import { MAP_DATA, PERSONAL_INFO, PUBLICATIONS } from '../../data/manuscript_config';

// Looked up by id, not array position, so reordering the data cannot swap what the hub shows
const vSurveillance = PUBLICATIONS.find((p) => p.id === 'surveillance');
const drdoRole = MAP_DATA.experience.find((node) => node.id === 'hyderabad-exp')?.roles[0];

// Numbers and wording follow VSurveillanceCaseStudyPage
const PUBLICATION_ROWS: FactRow[] = [
  { label: 'Role', value: 'First author' },
  { label: 'Pipeline', value: 'Preprocessing → ESRGAN → Dynamic SAHI slicing → YOLO12m → DeepSORT' },
  { label: 'Result', value: 'mAP@50 0.966 to 0.977 across four datasets, as reported' },
  { label: 'Datasets', value: 'UAVDT 0.967 · Spanish Roundabouts 0.966 · Traffic Aerial Images 0.977 · Top-View 0.966' },
];

const DRDO_ROWS: FactRow[] = [
  { label: 'Built with', value: 'C, C11 atomics, multithreading' },
  { label: 'Methods', value: 'Radix-2 FFT, spectral peak detection, RS-422 framing' },
  { label: 'Location', value: 'Hyderabad, India (hybrid)' },
  { label: 'Period', value: 'Jan – Jun 2026 · Internship' },
];

// Text left, FactPanel right from 1024px; stacked below that
const splitClass = 'border-b border-hairline py-12 lg:flex lg:items-start lg:gap-(--panel-gap)';
const splitTextClass = 'min-w-0 max-w-[640px] lg:flex-[0_1_640px]';
const splitPanelClass = 'mt-8 lg:mt-0 lg:min-w-0 lg:flex-[0_1_var(--panel-w)]';

// Plain "see all" link under a section
const AllLink: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => (
  <p className="mt-6 mb-0 text-base">
    <Link to={to} className={linkClass}>{children}</Link>
  </p>
);

export const HubPage: React.FC = () => (
  <>
    {/* Type-only hero for now (the ROC figure was removed); the headline gets a wider column */}
    <section className="page-x pt-22 xl:flex xl:items-stretch xl:justify-between xl:gap-10">
      <div className="min-w-0 max-w-[860px] xl:flex xl:flex-1 xl:flex-col">
        <p className="mt-0 mb-7 text-sm text-muted">B.Tech in Data Science and AI, IIIT Naya Raipur, 2026</p>
        <h1 className="m-0 font-heading text-[clamp(36px,5vw,58px)] leading-[1.22] font-medium">
          I build data tools and ML projects, and I report the results as they are
        </h1>
        <p className="mt-8 mb-0 max-w-[520px] text-base text-muted">Open to opportunities in machine learning and software.</p>
        {/* From xl the buttons sit at the column bottom, level with the end of the timeline */}
        <p className="mt-9 mb-0 flex flex-wrap gap-x-9 text-[17px] xl:mt-auto xl:pt-9">
          <a href="#work" className={linkClass}>See selected work</a>
          <Link to="/contact" className="inline-block py-2.5">Get in touch</Link>
          {/* Plain anchor, not a router Link (would client-route the PDF into the SPA); download attr forces a file download instead of the browser PDF viewer */}
          <a href={PERSONAL_INFO.resumeUrl} download="Vardaan-Bajaj-Resume.pdf" className="inline-block py-2.5">Résumé</a>
        </p>
      </div>
      <div className="mt-14 max-w-[720px] xl:mt-0 xl:flex xl:w-(--timeline-w) xl:max-w-none xl:shrink-0 xl:flex-col">
        <HeroTimeline />
      </div>
    </section>

    <section id="work" className="page-x pt-34">
      <SectionHeading>Selected work</SectionHeading>
      <HomeProjectRow project={projectById('datavista')} />
      <HomeProjectRow project={projectById('attrition')} />
      <AllLink to="/projects">All projects</AllLink>
    </section>

    {vSurveillance && (
      <section className="page-x pt-22">
        <SectionHeading>Publication</SectionHeading>
        <article className={splitClass}>
          <div className={splitTextClass}>
            <h3 className="m-0 font-heading text-[26px] leading-[1.35] font-medium">{vSurveillance.title}</h3>
            <p className="mt-2.5 mb-0 text-[15px] text-muted">
              {vSurveillance.conference} · {vSurveillance.year}
            </p>
            <p className="mt-3.5 mb-0 text-body">{vSurveillance.summary}</p>
            <p className="mt-3 mb-0 flex flex-wrap gap-x-9 text-base">
              <Link to={VSURVEILLANCE_PATH} className={linkClass}>Read the case study</Link>
              {vSurveillance.ieeeUrl && <a href={vSurveillance.ieeeUrl} className={linkClass}>IEEE Xplore</a>}
            </p>
          </div>
          <FactPanel rows={PUBLICATION_ROWS} className={splitPanelClass} />
        </article>
        <AllLink to="/publications">All publications</AllLink>
      </section>
    )}

    {drdoRole && (
      <section className="page-x pt-22">
        <SectionHeading>Experience</SectionHeading>
        <article className={splitClass}>
          <div className={splitTextClass}>
            <h3 className="m-0 font-heading text-[26px] leading-[1.35] font-medium">{drdoRole.title}</h3>
            <p className="mt-2.5 mb-0 text-[15px] text-muted">
              {drdoRole.org} · {drdoRole.year}
            </p>
            <ul className="mt-3 mb-0 list-disc pl-5 text-body">
              {drdoRole.bullets.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
          <FactPanel rows={DRDO_ROWS} className={splitPanelClass} />
        </article>
        <AllLink to="/experience">All experience</AllLink>
      </section>
    )}

    <Footer left={<span>Jammu, India</span>} />
  </>
);

export default HubPage;
