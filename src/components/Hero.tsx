import { ArrowRight, Download, Github, Linkedin, Mail, MapPin, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  const { profile } = portfolioData;

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      {/* Subtle animated background elements */}
      <div
        aria-hidden="true"
        className="bg-grid-pattern pointer-events-none absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,#000_55%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -top-28 left-1/4 -z-10 h-96 w-96 rounded-full bg-purple-600/20 blur-[120px] dark:bg-purple-600/25"
      />
      <div
        aria-hidden="true"
        className="animate-float-reverse pointer-events-none absolute top-24 right-1/5 -z-10 h-80 w-80 rounded-full bg-blue-500/15 blur-[110px] dark:bg-blue-500/20"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Text Column */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            {/* Location / Status Pill */}
            <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-purple-500/25 bg-purple-500/10 px-3.5 py-1.5 text-xs font-medium text-purple-700 dark:border-purple-400/25 dark:bg-purple-500/10 dark:text-purple-300">
              <Sparkles className="h-3.5 w-3.5 text-purple-500" />
              <span>MSc Computer Science (AI)</span>
              <span className="text-slate-400 dark:text-slate-500">•</span>
              <span className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300">
                <MapPin className="h-3 w-3" />
                {profile.location}
              </span>
            </div>

            {/* Large Greeting */}
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              Hello, I&apos;m{' '}
              <span className="gradient-text">{profile.name}</span>.
            </h1>

            {/* Main Heading */}
            <h2 className="mt-4 text-lg font-semibold leading-snug text-slate-700 sm:text-xl lg:text-2xl dark:text-slate-200">
              {profile.headline}
            </h2>

            {/* Short Introduction */}
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
              {profile.intro}
            </p>

            {/* Primary & Secondary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-purple-600/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              {profile.resumePdfUrl ? (
                <a
                  href={profile.resumePdfUrl}
                  download
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-6 py-3 text-sm font-semibold text-slate-800 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-purple-400 hover:text-purple-700 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-100 dark:hover:border-purple-400/50 dark:hover:bg-white/[0.08]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-6 py-3 text-sm font-semibold text-slate-800 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-purple-400 hover:text-purple-700 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-100 dark:hover:border-purple-400/50 dark:hover:bg-white/[0.08]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume</span>
                </button>
              )}
            </div>

            {/* Social Media Links */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="mr-1 font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-500">
                Connect
              </span>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/70 px-3.5 py-2 text-xs font-medium text-slate-700 transition-all hover:-translate-y-0.5 hover:border-purple-400/60 hover:text-slate-950 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:border-purple-400/40 dark:hover:text-white"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/70 px-3.5 py-2 text-xs font-medium text-slate-700 transition-all hover:-translate-y-0.5 hover:border-blue-400/60 hover:text-slate-950 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:border-blue-400/40 dark:hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${profile.email}`}
                aria-label="Send email"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/70 px-3.5 py-2 text-xs font-medium text-slate-700 transition-all hover:-translate-y-0.5 hover:border-purple-400/60 hover:text-slate-950 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:border-purple-400/40 dark:hover:text-white"
              >
                <Mail className="h-4 w-4" />
                <span>Email</span>
              </a>
            </div>
          </div>

          {/* Profile Image Frame Column */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
            <div className="relative flex h-64 w-64 items-center justify-center sm:h-76 sm:w-76 lg:h-84 lg:w-84">
              {/* Outer Animated Gradient Halo */}
              <div
                aria-hidden="true"
                className="animate-spin-slow absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,rgba(168,85,247,0.55),rgba(59,130,246,0.5),rgba(16,185,129,0.2),rgba(168,85,247,0.55))] p-[2px] opacity-80 blur-[1px]"
              >
                <div className="h-full w-full rounded-full bg-[var(--bg-primary)]" />
              </div>

              {/* Inner Glass Profile Frame */}
              <div className="relative z-10 flex h-[92%] w-[92%] items-center justify-center overflow-hidden rounded-full border border-slate-200/80 bg-gradient-to-br from-slate-100 to-slate-200/80 shadow-2xl dark:border-white/15 dark:from-[#121626] dark:to-[#080a12]">
                {profile.profileImageUrl ? (
                  <img
                    src={profile.profileImageUrl}
                    alt={`${profile.name} portrait`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-purple-500/30 bg-gradient-to-br from-purple-600/20 to-blue-600/20 font-mono text-2xl font-bold tracking-wider text-purple-700 shadow-inner dark:text-purple-200">
                      {profile.initials}
                    </div>
                    <p className="mt-4 font-mono text-xs font-medium text-slate-600 dark:text-slate-300">
                      Profile Photo Placeholder
                    </p>
                    <p className="mt-1 max-w-[180px] text-[11px] leading-tight text-slate-500 dark:text-slate-400">
                      Add <code className="text-purple-600 dark:text-purple-400">public/profile.jpg</code> to display your headshot
                    </p>
                  </div>
                )}
              </div>

              {/* Floating Tech Tag Badges */}
              <div className="glass-card absolute -bottom-2 left-2 z-20 rounded-xl px-3 py-1.5 text-xs font-medium text-slate-800 dark:text-slate-200">
                <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-emerald-400" />
                GenAI &amp; RAG
              </div>
              <div className="glass-card absolute top-4 -right-2 z-20 rounded-xl px-3 py-1.5 font-mono text-xs font-medium text-purple-700 dark:text-purple-300">
                Python • React
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
