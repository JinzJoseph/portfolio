import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  FolderGit2,
  Github,
  Info,
  X,
} from 'lucide-react';
import {
  portfolioData,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { ProjectThumbnail } from './ProjectThumbnail';

type FilterType = 'All' | ProjectCategory;

export function Projects() {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const [filter, setFilter] = useState<FilterType>('All');
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const allProjects = portfolioData.projects;
  const filtered =
    filter === 'All' ? allProjects : allProjects.filter((p) => p.category === filter);

  const displayedProjects =
    filter === 'All' && !showAll ? filtered.slice(0, 6) : filtered;

  return (
    <section
      id="projects"
      ref={ref}
      className={`reveal-section relative py-20 sm:py-24 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-purple-600 dark:text-purple-400">
              03. Projects
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Featured AI &amp; Full-Stack Projects
            </h2>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
              Applications built across Generative AI, RAG pipelines, multi-agent systems, and
              full-stack web development. Missing repository or live deployment URLs are marked as
              editable placeholders.
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects"
            className="inline-flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white/70 p-1 backdrop-blur-md dark:border-white/10 dark:bg-white/[0.03]"
          >
            {(['All', 'AI & Agents', 'Full-Stack Web'] as const).map((tab) => {
              const count =
                tab === 'All'
                  ? allProjects.length
                  : allProjects.filter((p) => p.category === tab).length;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab}
                  onClick={() => setFilter(tab)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all ${
                    filter === tab
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {tab} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {displayedProjects.map((project) => (
            <article
              key={project.id}
              className="glass-card group flex flex-col overflow-hidden rounded-2xl hover:-translate-y-1.5"
            >
              {/* Thumbnail */}
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="text-left focus-visible:outline-2 focus-visible:outline-purple-500"
                aria-label={`Inspect ${project.title} details`}
              >
                <ProjectThumbnail theme={project.visualTheme} title={project.title} />
              </button>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-medium text-purple-600 dark:text-purple-400">
                    {project.category}
                  </span>

                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                      project.status === 'Completed'
                        ? 'border border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                        : 'border border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                    }`}
                  >
                    {project.status === 'Completed' ? (
                      <CheckCircle2 className="h-3 w-3" />
                    ) : (
                      <Clock className="h-3 w-3" />
                    )}
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-2.5 text-lg font-bold tracking-tight text-slate-900 transition-colors group-hover:text-purple-600 dark:text-white dark:group-hover:text-purple-300">
                  {project.title}
                </h3>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {project.subtitle}
                </p>

                <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.description}
                </p>

                {/* Tech Stack Badges */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200/80 bg-slate-100/80 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 5 && (
                    <span className="rounded-md border border-slate-200/80 bg-slate-100/80 px-2 py-0.5 font-mono text-[11px] text-slate-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400">
                      +{project.technologies.length - 5}
                    </span>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-slate-200/70 pt-4 dark:border-white/10">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-purple-500 hover:text-purple-700 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-purple-400/50 dark:hover:text-white"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      title="GitHub repository URL placeholder — add in src/data/portfolioData.ts"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-3 py-2 text-xs font-medium text-slate-500 transition-colors hover:border-purple-400 hover:text-purple-600 dark:border-white/15 dark:bg-white/[0.02] dark:text-slate-400 dark:hover:text-slate-200"
                    >
                      <FolderGit2 className="h-3.5 w-3.5" />
                      <span>GitHub (Placeholder)</span>
                    </button>
                  )}

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-3 py-2 text-xs font-semibold text-white shadow-sm transition-opacity hover:opacity-95"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Live Demo</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      title="Live demo URL not yet deployed — placeholder"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-3 py-2 text-xs font-medium text-slate-500 transition-colors hover:border-blue-400 hover:text-blue-600 dark:border-white/15 dark:bg-white/[0.02] dark:text-slate-400 dark:hover:text-slate-200"
                    >
                      <Info className="h-3.5 w-3.5" />
                      <span>Live Demo (Soon)</span>
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Expand / Collapse All Projects */}
        {filter === 'All' && allProjects.length > 6 && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="rounded-xl border border-slate-300 bg-white/80 px-6 py-2.5 text-sm font-semibold text-slate-800 transition-all hover:-translate-y-0.5 hover:border-purple-400 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-purple-400/50"
            >
              {showAll
                ? 'Show Fewer Projects'
                : `View All ${allProjects.length} Projects`}
            </button>
          </div>
        )}
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="glass-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl dark:bg-[#0d101b] sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 dark:border-white/10 dark:text-slate-400 dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-medium text-purple-600 dark:text-purple-400">
                {selectedProject.category}
              </span>
              <span className="text-slate-400">•</span>
              <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                {selectedProject.status}
              </span>
            </div>

            <h3
              id="project-modal-title"
              className="mt-2 text-2xl font-bold text-slate-900 dark:text-white"
            >
              {selectedProject.title}
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {selectedProject.subtitle}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {selectedProject.description}
            </p>

            <div className="mt-6">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Key Implemented Features
              </h4>
              <ul className="mt-2.5 space-y-2">
                {selectedProject.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Tech Stack
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {selectedProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3 border-t border-slate-200/80 pt-5 dark:border-white/10">
              {selectedProject.githubUrl ? (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
                >
                  <Github className="h-4 w-4" />
                  <span>Open GitHub Repository</span>
                </a>
              ) : (
                <div className="rounded-xl border border-dashed border-slate-300 px-4 py-2.5 text-xs text-slate-500 dark:border-white/15 dark:text-slate-400">
                  GitHub URL Placeholder — add <code className="font-mono">githubUrl</code> in{' '}
                  <code className="font-mono">portfolioData.ts</code>
                </div>
              )}

              {selectedProject.liveUrl ? (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-2.5 text-xs font-semibold text-white"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Open Live Demo</span>
                </a>
              ) : (
                <div className="rounded-xl border border-dashed border-slate-300 px-4 py-2.5 text-xs text-slate-500 dark:border-white/15 dark:text-slate-400">
                  Live Demo Placeholder — add <code className="font-mono">liveUrl</code> when
                  deployed
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
