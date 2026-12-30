import React from 'react';
import { Cpu, Terminal } from 'lucide-react';
import { siteConfig } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const levelStyles = {
  Developing: {
    pill: 'border-blue-400/25 bg-blue-500/10 text-blue-200',
    dot: 'bg-blue-400',
  },
  Learning: {
    pill: 'border-indigo-400/25 bg-indigo-500/10 text-indigo-200',
    dot: 'bg-indigo-400',
  },
  Foundation: {
    pill: 'border-zinc-500/30 bg-white/[0.05] text-zinc-300',
    dot: 'bg-zinc-400',
  },
  Exploring: {
    pill: 'border-violet-400/25 bg-violet-500/10 text-violet-200',
    dot: 'bg-violet-400',
  },
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-32">
      <div className="section-container relative z-10">
        <SectionHeader
          eyebrow="02 / Skills & Toolkit"
          title="Building strong fundamentals,"
          highlight="one skill at a time."
          description="An honest snapshot of the electronics concepts, platforms, and tools I'm actively studying and practicing through coursework and hands-on projects."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {siteConfig.skillCategories.map((category, catIdx) => {
            const Icon = category.id === 'electronics' ? Cpu : Terminal;
            const isBlue = category.accent === 'blue';

            return (
              <Reveal key={category.id} delay={catIdx * 0.1}>
                <div className="glass-panel relative h-full overflow-hidden rounded-3xl p-7 sm:p-8">
                  {/* Subtle corner gradient wash */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-25 blur-3xl"
                    style={{
                      background: isBlue
                        ? 'rgba(59, 130, 246, 0.55)'
                        : 'rgba(139, 92, 246, 0.55)',
                    }}
                  />

                  {/* Category Header */}
                  <div className="relative mb-7 flex items-start gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 ${
                        isBlue
                          ? 'bg-blue-500/10 text-blue-300'
                          : 'bg-violet-500/10 text-violet-300'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-white">
                        {category.title}
                      </h3>
                      <p className="mt-1 text-sm text-zinc-400">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Skills List */}
                  <div className="relative space-y-3">
                    {category.skills.map((skill) => {
                      const badge = levelStyles[skill.level] || levelStyles.Learning;

                      return (
                        <div
                          key={skill.name}
                          className="group rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 transition-all duration-300 hover:border-white/[0.14] hover:bg-white/[0.045]"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4 className="font-display text-[15px] font-medium text-zinc-100 transition-colors group-hover:text-white">
                              {skill.name}
                            </h4>
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] ${badge.pill}`}
                            >
                              <span className={`h-1.5 w-1.5 rounded-full ${badge.dot}`} />
                              {skill.level}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                            {skill.description}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Transparent learning stage legend */}
        <Reveal delay={0.18}>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-400" />
              Foundation — Core concepts
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
              Learning — Actively practicing
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
              Developing — Applied in projects
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
              Exploring — Growing familiarity
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
