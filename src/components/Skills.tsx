import { useState } from 'react';
import {
  Brain,
  Code,
  Database,
  Layers,
  Server,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

const CATEGORY_ICONS: Record<string, typeof Code> = {
  'ai-genai': Sparkles,
  programming: Code,
  frontend: Layers,
  backend: Server,
  database: Database,
  ml: Brain,
  tools: Wrench,
};

export function Skills() {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = portfolioData.skillCategories;
  const visibleCategories =
    selectedCategory === 'all'
      ? categories
      : categories.filter((c) => c.id === selectedCategory);

  return (
    <section
      id="skills"
      ref={ref}
      className={`reveal-section relative py-20 sm:py-24 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-purple-600 dark:text-purple-400">
              02. Technical Skills
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Tools &amp; Technologies I Work With
            </h2>
            {/* <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
              Categorized stack combining confirmed project technologies with editable example
              skills. Updated directly via{' '}
              <code className="rounded bg-slate-200/70 px-1.5 py-0.5 font-mono text-xs text-purple-700 dark:bg-white/10 dark:text-purple-300">
                src/data/portfolioData.ts
              </code>
              .
            </p> */}
          </div>

          {/* Legend */}
          {/* <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-purple-500" />
              Confirmed in resume/projects
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full border border-slate-400 dark:border-slate-500" />
              Editable example skill
            </span>
          </div> */}
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`rounded-xl px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-md shadow-purple-600/20'
                : 'border border-slate-200 bg-white/70 text-slate-700 hover:border-purple-400/50 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            All Categories
          </button>

          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`rounded-xl px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-md shadow-purple-600/20'
                  : 'border border-slate-200 bg-white/70 text-slate-700 hover:border-purple-400/50 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Categorized Cards */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code;
            return (
              <div
                key={category.id}
                className="glass-card flex flex-col rounded-2xl p-6 hover:-translate-y-1"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600/15 to-blue-600/15 text-purple-600 dark:text-purple-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                      {category.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {category.skills.length} items
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {category.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      title={
                        skill.confirmed
                          ? 'Confirmed from your uploaded resume or projects'
                          : 'Editable example skill'
                      }
                      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                        skill.confirmed
                          ? 'border border-purple-500/25 bg-purple-500/10 text-purple-800 dark:border-purple-400/25 dark:bg-purple-500/15 dark:text-purple-200'
                          : 'border border-slate-200 bg-slate-100/80 text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          skill.confirmed
                            ? 'bg-purple-500'
                            : 'border border-slate-400 dark:border-slate-500'
                        }`}
                      />
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
