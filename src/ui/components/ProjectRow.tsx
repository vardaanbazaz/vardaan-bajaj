import React from 'react';
import { Link } from 'react-router-dom';
import type { ProjectEntry } from '../projects';

export const linkClass = 'inline-block py-2.5 text-link underline-inset hover:text-link-hover';

// Purpose-cropped thumbnail, 600px wide (sharp up to --thumb-w, max 520px), shown whole: no object-cover
export const ProjectThumb: React.FC<{ project: ProjectEntry; priority?: boolean }> = ({
  project: { image, alt },
  priority = false,
}) => (
  <div className="frame w-fit max-w-full flex-none">
    <img
      src={image.src}
      alt={alt}
      width={image.width}
      height={image.height}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className="block h-auto w-(--thumb-w) max-w-full"
    />
  </div>
);

export const ProjectActions: React.FC<{ project: ProjectEntry }> = ({ project: { actions } }) => (
  <p className="mt-3 mb-0 flex flex-wrap gap-x-9 text-base">
    {actions.map((action) =>
      action.internal ? (
        <Link key={action.href} to={action.href} className={linkClass}>{action.label}</Link>
      ) : (
        <a key={action.href} href={action.href} className={linkClass}>{action.label}</a>
      ),
    )}
  </p>
);

// Image left, text right (title, summary, facts, then one or more links); wraps to stacked on narrow screens. Hairline under each row.
// headingLevel: h3 under a section heading (hub), h2 directly under the page h1 (/projects)
// priority: thumbnail is above the fold (first row on /projects): eager + fetchpriority high; otherwise lazy
export const ProjectRow: React.FC<{ project: ProjectEntry; headingLevel?: 'h2' | 'h3'; priority?: boolean }> = ({
  project,
  headingLevel: Heading = 'h3',
  priority = false,
}) => {
  const { title, summary, facts, limitations } = project;

  return (
    <article className="flex flex-wrap items-start gap-x-14 gap-y-7 border-b border-hairline py-(--section-gap)">
      <ProjectThumb project={project} priority={priority} />
      <div className="min-w-0 max-w-[600px] flex-[1_1_360px]">
        <Heading className="m-0 font-heading text-[30px] leading-[1.3] font-medium">{title}</Heading>
        <p className="mt-2.5 mb-0 text-body">{summary}</p>
        <p className="mt-3.5 mb-0 text-support text-muted">{facts}</p>
        {limitations && (
          <p className="mt-2.5 mb-0 text-support text-body"><span className="text-muted">Limitations: </span>{limitations}</p>
        )}
        <ProjectActions project={project} />
      </div>
    </article>
  );
};

export default ProjectRow;
