import { BrainCircuit, Code2, Cpu, GraduationCap, MapPin, Terminal } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

const PILLAR_ICONS = [GraduationCap, BrainCircuit, Code2, Cpu];

export function About() {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const { about, profile } = portfolioData;

  return (
    <section
      id="about"
      ref={ref}
      className={`reveal-section relative py-20 sm:py-24 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-purple-600 dark:text-purple-400">
            01. About Me
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Bridging Software Engineering &amp; Intelligent Systems
          </h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Narrative Bio */}
          <div className="space-y-5 lg:col-span-7">
            <div className="glass-card rounded-2xl p-6 sm:p-8">
              <div className="space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {about.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-slate-200/80 pt-5 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-purple-500" />
                  {profile.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap className="h-3.5 w-3.5 text-blue-500" />
                  MSc Computer Science (AI)
                </span>
              </div>
            </div>

            {/* Focus Pillars */}
            <div className="grid gap-4 sm:grid-cols-2">
              {about.pillars.map((pillar, index) => {
                const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
                return (
                  <div
                    key={pillar.title}
                    className="glass-card group rounded-2xl p-5 hover:-translate-y-0.5"
                  >
                    <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600/15 to-blue-600/15 text-purple-600 dark:text-purple-400">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {pillar.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Developer Profile Card (Code-Style Visual) */}
          <div className="lg:col-span-5">
            <div className="glass-card overflow-hidden rounded-2xl">
              {/* Terminal Top Bar */}
              <div className="flex items-center justify-between border-b border-slate-200/80 bg-slate-100/80 px-4 py-3 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  <Terminal className="h-3 w-3" />
                  developer.profile.json
                </span>
              </div>

              <div className="p-5 font-mono text-xs leading-6 sm:p-6">
                <pre className="overflow-x-auto text-slate-700 dark:text-slate-300">
                  <code>
                    <span className="text-slate-400">{'{'}</span>
                    {'\n'}
                    {'  '}
                    <span className="text-purple-600 dark:text-purple-400">"name"</span>:{' '}
                    <span className="text-emerald-600 dark:text-emerald-400">"{profile.name}"</span>,
                    {'\n'}
                    {'  '}
                    <span className="text-purple-600 dark:text-purple-400">"location"</span>:{' '}
                    <span className="text-emerald-600 dark:text-emerald-400">"{profile.location}"</span>,
                    {'\n'}
                    {'  '}
                    <span className="text-purple-600 dark:text-purple-400">"postgraduate"</span>:{' '}
                    <span className="text-emerald-600 dark:text-emerald-400">
                      "MSc Computer Science (AI)"
                    </span>
                    ,{'\n'}
                    {'  '}
                    <span className="text-purple-600 dark:text-purple-400">"undergraduate"</span>:{' '}
                    <span className="text-emerald-600 dark:text-emerald-400">
                      "BCA (Software Development)"
                    </span>
                    ,{'\n'}
                    {'  '}
                    <span className="text-purple-600 dark:text-purple-400">"topSkills"</span>: [
                    {'\n'}
                    {'    '}
                    <span className="text-sky-600 dark:text-sky-400">"Generative AI"</span>,
                    {'\n'}
                    {'    '}
                    <span className="text-sky-600 dark:text-sky-400">"RAG Pipelines"</span>,
                    {'\n'}
                    {'    '}
                    <span className="text-sky-600 dark:text-sky-400">"AI Agents"</span>,
                    {'\n'}
                    {'    '}
                    <span className="text-sky-600 dark:text-sky-400">"Full-Stack Web"</span>
                    {'\n'}
                    {'  '}],
                    {'\n'}
                    {'  '}
                    <span className="text-purple-600 dark:text-purple-400">"mindset"</span>:{' '}
                    <span className="text-emerald-600 dark:text-emerald-400">
                      "Build. Experiment. Learn."
                    </span>
                    {'\n'}
                    <span className="text-slate-400">{'}'}</span>
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
