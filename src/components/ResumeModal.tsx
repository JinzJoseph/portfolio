import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const { profile, about, education, certifications, skillCategories, projects } = portfolioData;
  const confirmedSkills = skillCategories.flatMap((cat) =>
    cat.skills.filter((s) => s.confirmed).map((s) => s.name)
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-white/15 dark:bg-[#0d101b]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-6 py-4 dark:border-white/10">
          <div>
            <h2
              id="resume-modal-title"
              className="text-sm font-bold text-slate-900 dark:text-white"
            >
              Resume Preview — {profile.name}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Tip: Place a static file at <code className="font-mono">public/resume.pdf</code> and
              set <code className="font-mono">resumePdfUrl</code> to download it directly.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:opacity-95"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save as PDF</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 dark:border-white/10 dark:text-slate-400 dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable Resume Sheet */}
        <div className="overflow-y-auto p-6 sm:p-8">
          <div
            id="printable-resume"
            className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-6 text-slate-900 shadow-sm sm:p-8"
          >
            <header className="border-b border-slate-200 pb-4">
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">{profile.name}</h1>
              <p className="mt-1 text-sm font-medium text-purple-700">{profile.headline}</p>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
                <span>{profile.location}</span>
                <span>{profile.email}</span>
                <span>{profile.githubHandle}</span>
                <span>{profile.linkedinHandle}</span>
              </div>
            </header>

            <section className="mt-5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">Summary</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-700">{about.paragraphs[0]}</p>
            </section>

            <section className="mt-5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Education
              </h2>
              <div className="mt-2 space-y-2.5">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-xs font-bold text-slate-900">
                        {edu.degree} — {edu.specialization}
                      </p>
                      <span className="text-[11px] text-slate-500">{edu.academicYear}</span>
                    </div>
                    <p className="text-xs text-slate-700">{edu.institution}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Confirmed Skills &amp; Technologies
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                {confirmedSkills.join(' • ')}
              </p>
            </section>

            <section className="mt-5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Selected Projects
              </h2>
              <div className="mt-2 space-y-2.5">
                {projects.slice(0, 5).map((p) => (
                  <div key={p.id}>
                    <p className="text-xs font-bold text-slate-900">
                      {p.title}{' '}
                      <span className="font-normal text-slate-500">
                        ({p.technologies.slice(0, 4).join(', ')})
                      </span>
                    </p>
                    <p className="text-[11px] leading-relaxed text-slate-700">{p.description}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Certifications
              </h2>
              <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-slate-700">
                {certifications.map((c) => (
                  <li key={c.id}>{c.title}</li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 px-6 py-3 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <Download className="h-3.5 w-3.5" />
            Built strictly from confirmed profile information.
          </span>
        </div>
      </div>
    </div>
  );
}
