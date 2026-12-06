import type { ProjectItem } from '../../data/content';
import { CrosshairMarks } from '../effects/CrosshairMarks';
import { EditorialLink } from '../ui/EditorialLink';
import { ProjectDiagram } from './diagrams/ProjectDiagram';
import { SpecMetrics } from './SpecMetrics';

export interface ProjectPanelProps {
  readonly project: ProjectItem;
  readonly isPinned?: boolean;
}

export function ProjectPanel({ project, isPinned = false }: ProjectPanelProps) {
  return (
    <article className={isPinned ? 'py-8 lg:py-12' : 'border-t border-rule py-10 md:py-16'}>
      <div className="grid grid-cols-12 gap-x-4 gap-y-6 md:gap-x-6 items-start">
        <div className="col-span-12 lg:col-span-3 flex flex-col gap-2">
          <span className="font-display font-extrabold mono-numerals text-numeral text-stroke-accent select-none">
            {project.index}
          </span>
        </div>

        <div className="col-span-12 lg:col-span-4">
          <h3 className="font-display font-bold uppercase text-h3 md:text-lead text-fg">
            {project.title}
          </h3>
          <p className="mt-1 font-mono-spec text-mono-label uppercase text-accent">
            {project.subtitle}
          </p>

          <p className="mt-4 font-mono-spec text-mono-sm text-fg-2">
            {project.stack}
          </p>

          <ul className="mt-4 space-y-2 max-w-measure list-none pl-0">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-3 text-body text-fg-2"
              >
                <span
                  aria-hidden="true"
                  className="font-mono-spec text-mono-sm text-accent select-none"
                >
                  +
                </span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          {project.links.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 font-mono-spec text-mono-label uppercase">
              {project.links.map((link) => {
                const isEmail = link.kind === 'email';
                return (
                  <EditorialLink
                    key={link.href}
                    href={link.href}
                    external={!isEmail}
                    arrow={isEmail ? 'none' : 'up-right'}
                    dataProjectLink
                  >
                    {link.label}
                  </EditorialLink>
                );
              })}
            </div>
          )}
        </div>

        <div className="col-span-12 lg:col-span-5">
          <div className="relative border border-rule bg-surface p-4 sm:p-6">
            <CrosshairMarks variant="rule" />
            <ProjectDiagram index={project.index} />
          </div>
          <SpecMetrics metrics={project.metrics} />
        </div>
      </div>
    </article>
  );
}
