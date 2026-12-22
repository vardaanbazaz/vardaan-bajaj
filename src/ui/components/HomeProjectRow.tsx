import React from 'react';
import type { ProjectEntry } from '../projects';
import { FactPanel } from './FactPanel';
import { ProjectActions, ProjectThumb } from './ProjectRow';

// Home version of ProjectRow: adds the entry's `points` and `panelRows` under the summary
export const HomeProjectRow: React.FC<{ project: ProjectEntry }> = ({ project }) => {
  const { title, summary, facts, limitations, points, panelRows } = project;

  return (
    <article className="flex flex-wrap items-start gap-x-14 gap-y-7 border-b border-hairline py-(--section-gap)">
      <ProjectThumb project={project} />
      <div className="min-w-0 max-w-[640px] flex-[1_1_360px]">
        <h3 className="m-0 font-heading text-[30px] leading-[1.3] font-medium">{title}</h3>
        <p className="mt-2.5 mb-0 text-body">{summary}</p>
        {points ? (
          // The facts line is left out here: the points and panel already carry it
          <ul className="mt-3.5 mb-0 list-disc pl-5 text-support text-body">
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        ) : (
          <p className="mt-3.5 mb-0 text-support text-muted">{facts}</p>
        )}
        {limitations && (
          <p className="mt-2.5 mb-0 text-support text-body"><span className="text-muted">Limitations: </span>{limitations}</p>
        )}
        {panelRows && <FactPanel rows={panelRows} className="mt-5" />}
        <ProjectActions project={project} />
      </div>
    </article>
  );
};

export default HomeProjectRow;
