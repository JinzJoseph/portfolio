import { Award, Briefcase, ExternalLink, Sparkles, Trophy } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export function ExperienceAndCertifications() {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const { experience, certifications, workshops, achievements } = portfolioData;

  const hasExperience = experience.length > 0;
  const hasCertifications = certifications.length > 0;
  const hasWorkshops = workshops.length > 0;
  const hasAchievements = achievements.length > 0;

  // Hide the entire section if all subsections are empty.
  if (!hasExperience && !hasCertifications && !hasWorkshops && !hasAchievements) {
    return null;
  }

  return (
    <section
      id="credentials"
      ref={ref}
      className={`reveal-section relative py-20 sm:py-24 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-purple-600 dark:text-purple-400">
            05. Experience &amp; Certifications
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Certifications &amp; Credentials
          </h2>
          {/* <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
            Verified credentials from your resume. Empty categories (internships, workshops,
            achievements) stay hidden automatically until you add entries in{' '}
            <code className="rounded bg-slate-200/70 px-1.5 py-0.5 font-mono text-xs text-purple-700 dark:bg-white/10 dark:text-purple-300">
              portfolioData.ts
            </code>
            .
          </p> */}
        </div>

        <div className="space-y-12">
          {/* Internships & Practical Experience (auto-hidden when empty) */}
          {hasExperience && (
            <div>
              <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold text-slate-900 dark:text-white">
                <Briefcase className="h-5 w-5 text-purple-500" />
                Internships &amp; Practical Experience
              </h3>
              <div className="grid gap-5 md:grid-cols-2">
                {experience.map((item) => (
                  <div key={item.id} className="glass-card rounded-2xl p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="font-mono text-[11px] uppercase text-purple-600 dark:text-purple-400">
                          {item.type}
                        </span>
                        <h4 className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                          {item.role}
                        </h4>
                        <p className="text-sm text-slate-600 dark:text-slate-300">
                          {item.organization}
                        </p>
                      </div>
                      <span className="rounded-lg border border-slate-200 px-2.5 py-1 font-mono text-xs text-slate-600 dark:border-white/10 dark:text-slate-400">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certifications */}
          {hasCertifications && (
            <div>
              <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold text-slate-900 dark:text-white">
                <Award className="h-5 w-5 text-blue-500" />
                Certifications
              </h3>
              <div className="grid gap-5 md:grid-cols-3">
                {certifications.map((cert) => (
                  <div
                    key={cert.id}
                    className="glass-card flex flex-col justify-between rounded-2xl p-6 hover:-translate-y-1"
                  >
                    <div>
                      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600/15 to-blue-600/15 text-purple-600 dark:text-purple-400">
                        <Award className="h-5 w-5" />
                      </div>
                      <h4 className="text-base font-semibold leading-snug text-slate-900 dark:text-white">
                        {cert.title}
                      </h4>
                      {cert.issuer && (
                        <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                          {cert.issuer}
                          {cert.year ? ` • ${cert.year}` : ''}
                        </p>
                      )}
                    </div>

                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-purple-600 hover:underline dark:text-purple-400"
                      >
                        <span>View Credential</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Workshops (auto-hidden when empty) */}
          {hasWorkshops && (
            <div>
              <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold text-slate-900 dark:text-white">
                <Sparkles className="h-5 w-5 text-purple-500" />
                Workshops
              </h3>
              <div className="grid gap-5 md:grid-cols-2">
                {workshops.map((w) => (
                  <div key={w.id} className="glass-card rounded-2xl p-6">
                    <h4 className="text-base font-semibold text-slate-900 dark:text-white">
                      {w.title}
                    </h4>
                    {w.organizerOrContext && (
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        {w.organizerOrContext} {w.date ? `• ${w.date}` : ''}
                      </p>
                    )}
                    {w.description && (
                      <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300">
                        {w.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Achievements (auto-hidden when empty) */}
          {hasAchievements && (
            <div>
              <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold text-slate-900 dark:text-white">
                <Trophy className="h-5 w-5 text-amber-500" />
                Achievements
              </h3>
              <div className="grid gap-5 md:grid-cols-2">
                {achievements.map((a) => (
                  <div key={a.id} className="glass-card rounded-2xl p-6">
                    <h4 className="text-base font-semibold text-slate-900 dark:text-white">
                      {a.title}
                    </h4>
                    {a.organizerOrContext && (
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        {a.organizerOrContext} {a.date ? `• ${a.date}` : ''}
                      </p>
                    )}
                    {a.description && (
                      <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300">
                        {a.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
