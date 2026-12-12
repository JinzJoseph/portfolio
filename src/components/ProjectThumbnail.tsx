import type { ProjectVisualTheme } from '../data/portfolioData';

interface ProjectThumbnailProps {
  theme: ProjectVisualTheme;
  title: string;
}

const THEME_GRADIENTS: Record<ProjectVisualTheme, string> = {
  interview: 'from-emerald-500/20 via-teal-500/10 to-slate-900',
  agentic: 'from-purple-600/25 via-indigo-500/15 to-slate-900',
  medical: 'from-cyan-500/25 via-blue-600/15 to-slate-900',
  research: 'from-violet-600/25 via-fuchsia-500/10 to-slate-900',
  ecommerce: 'from-blue-600/25 via-sky-500/15 to-slate-900',
  social: 'from-pink-500/20 via-purple-500/15 to-slate-900',
  microblog: 'from-sky-500/20 via-slate-600/20 to-slate-900',
  courses: 'from-amber-500/20 via-orange-500/10 to-slate-900',
  food: 'from-rose-500/20 via-amber-500/10 to-slate-900',
};

export function ProjectThumbnail({ theme, title }: ProjectThumbnailProps) {
  return (
    <div
      aria-label={`${title} visual preview`}
      className={`relative h-44 w-full overflow-hidden border-b border-slate-200/70 bg-gradient-to-br ${THEME_GRADIENTS[theme]} bg-[#0b0e18] p-4 dark:border-white/10`}
    >
      {/* Subtle Grid Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25 [background-image:radial-gradient(rgba(255,255,255,0.22)_1px,transparent_1px)] [background-size:14px_14px]"
      />

      {/* Mini Window Mockup */}
      <div className="relative flex h-full w-full flex-col overflow-hidden rounded-xl border border-white/15 bg-[#0f1322]/90 shadow-lg backdrop-blur-md">
        <div className="flex items-center justify-between border-b border-white/10 px-3 py-1.5">
          <div className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-400/80" />
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400/80" />
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="font-mono text-[9px] text-slate-400">{theme}.app</span>
        </div>

        <div className="flex flex-1 flex-col justify-center p-3">
          {theme === 'agentic' && (
            <div className="flex items-center justify-between gap-2">
              <div className="rounded-md border border-purple-400/30 bg-purple-500/15 px-2 py-1 font-mono text-[9px] text-purple-200">
                LangGraph Router
              </div>
              <span className="h-px flex-1 bg-gradient-to-r from-purple-400/60 to-blue-400/60" />
              <div className="rounded-md border border-blue-400/30 bg-blue-500/15 px-2 py-1 font-mono text-[9px] text-blue-200">
                Pinecone RAG
              </div>
              <span className="h-px flex-1 bg-gradient-to-r from-blue-400/60 to-emerald-400/60" />
              <div className="rounded-md border border-emerald-400/30 bg-emerald-500/15 px-2 py-1 font-mono text-[9px] text-emerald-200">
                Trace
              </div>
            </div>
          )}

          {theme === 'interview' && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-mono text-[9px] text-emerald-300">
                  Mock Interview Session
                </span>
                <span className="font-mono text-[9px] text-slate-400">MERN + AI</span>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                <div className="h-7 rounded border border-white/10 bg-white/5" />
                <div className="h-7 rounded border border-white/10 bg-white/5" />
                <div className="h-7 rounded border border-emerald-400/30 bg-emerald-500/15" />
              </div>
            </div>
          )}

          {theme === 'medical' && (
            <div className="space-y-1.5">
              <div className="w-3/4 rounded-lg rounded-bl-none border border-cyan-400/25 bg-cyan-500/15 px-2.5 py-1.5 text-[9px] text-cyan-100">
                RAG Medical Vector Retrieval
              </div>
              <div className="ml-auto flex w-2/3 items-center justify-end gap-1.5 rounded-lg rounded-br-none border border-white/10 bg-white/5 px-2.5 py-1.5 text-[9px] text-slate-300">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                STT / TTS + Groq LLM
              </div>
            </div>
          )}

          {theme === 'research' && (
            <div className="grid grid-cols-3 gap-2">
              {['Search Agent', 'Verify Agent', 'Report Agent'].map((node) => (
                <div
                  key={node}
                  className="flex flex-col items-center justify-center rounded-lg border border-violet-400/25 bg-violet-500/10 p-2 text-center"
                >
                  <span className="mb-1 h-2 w-2 rounded-full bg-violet-400" />
                  <span className="font-mono text-[8px] text-violet-200">{node}</span>
                </div>
              ))}
            </div>
          )}

          {theme === 'ecommerce' && (
            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="space-y-1 rounded-lg border border-white/10 bg-white/5 p-1.5"
                >
                  <div className="h-6 rounded bg-gradient-to-br from-blue-500/30 to-sky-400/10" />
                  <div className="h-1.5 w-4/5 rounded bg-white/20" />
                  <div className="h-1.5 w-1/2 rounded bg-blue-400/40" />
                </div>
              ))}
            </div>
          )}

          {(theme === 'social' || theme === 'microblog') && (
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="h-5 w-5 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500" />
                <div className="h-2 w-24 rounded bg-white/20" />
              </div>
              <div className="h-9 rounded-lg border border-white/10 bg-white/5" />
              <div className="flex gap-2">
                <span className="h-1.5 w-8 rounded bg-white/15" />
                <span className="h-1.5 w-8 rounded bg-white/15" />
              </div>
            </div>
          )}

          {(theme === 'courses' || theme === 'food') && (
            <div className="space-y-2">
              <div className="h-8 rounded-lg border border-white/10 bg-gradient-to-r from-white/10 to-transparent px-2.5 py-1.5">
                <div className="h-2 w-2/3 rounded bg-white/25" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="h-6 rounded border border-white/10 bg-white/5" />
                <div className="h-6 rounded border border-white/10 bg-white/5" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
