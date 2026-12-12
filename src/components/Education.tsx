import { BookOpen, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export function Education() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="education"
      ref={ref}
      className={`reveal-section relative py-20 sm:py-24 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-purple-600 dark:text-purple-400">
            04. Education
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Academic Background
          </h2>
          {/* <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
            Degree and institution details from your profile. Academic years and coursework are
            marked as editable placeholders in{' '}
            <code className="rounded bg-slate-200/70 px-1.5 py-0.5 font-mono text-xs text-purple-700 dark:bg-white/10 dark:text-purple-300">
              portfolioData.ts
            </code>
            .
          </p> */}
        </div>

        {/* Timeline */}
        <div className="relative space-y-8 before:absolute before:top-2 before:bottom-2 before:left-5 before:w-px before:bg-gradient-to-b before:from-purple-500/60 before:via-blue-500/40 before:to-transparent sm:before:left-6">
          {portfolioData.education.map((edu) => (
            <div key={edu.id} className="relative pl-14 sm:pl-16">
              {/* Timeline Node */}
              <div className="absolute top-6 left-2 flex h-7 w-7 items-center justify-center rounded-full border border-purple-500/40 bg-white text-purple-600 shadow-md dark:bg-[#0c0e16] dark:text-purple-400 sm:left-3">
                <GraduationCap className="h-3.5 w-3.5" />
              </div>

              <div className="glass-card rounded-2xl p-6 sm:p-7">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
                      {edu.degree}
                      <span className="ml-2 text-sm font-semibold text-purple-600 dark:text-purple-400">
                        — {edu.specialization}
                      </span>
                    </h3>
                    <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                      {edu.institution}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 font-mono text-xs ${
                        edu.isYearPlaceholder
                          ? 'border border-dashed border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                          : 'border border-purple-500/25 bg-purple-500/10 text-purple-700 dark:text-purple-300'
                      }`}
                    >
                      <Calendar className="h-3.5 w-3.5" />
                      {edu.academicYear}
                    </span>
                  </div>
                </div>

                {edu.location && (
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <MapPin className="h-3.5 w-3.5" />
                    {edu.location}
                  </p>
                )}

                {edu.coursework.length > 0 && (
                  <div className="mt-5 border-t border-slate-200/70 pt-4 dark:border-white/10">
                    <p className="mb-2.5 flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      <BookOpen className="h-3.5 w-3.5 text-blue-500" />
                      Relevant Coursework
                      {/* {edu.isCourseworkPlaceholder && (
                        <span className="ml-1 rounded bg-amber-500/10 px-1.5 py-0.5 text-[10px] normal-case text-amber-700 dark:text-amber-300">
                          Editable Placeholders
                        </span>
                      )} */}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {edu.coursework.map((course) => (
                        <span
                          key={course}
                          className="rounded-lg border border-slate-200 bg-slate-100/80 px-2.5 py-1 text-xs text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
