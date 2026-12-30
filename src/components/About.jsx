import React from 'react';
import { Compass, Cpu, Layers } from 'lucide-react';
import { siteConfig } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const pillarIcons = [Layers, Cpu, Compass];

export default function About() {
  const { about } = siteConfig;

  return (
    <section id="about" className="relative py-20 sm:py-32">
      <div className="section-container relative z-10">
        <SectionHeader
          eyebrow={about.eyebrow}
          title="Curious about how things work —"
          highlight="from circuits to intelligent systems."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Narrative Card */}
          <Reveal className="lg:col-span-7">
            <div className="glass-panel glass-panel-hover flex h-full flex-col justify-between rounded-3xl p-7 sm:p-9">
              <div className="space-y-5 text-[15.5px] leading-[1.78] text-zinc-300/90 sm:text-base">
                {about.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.07] pt-6">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                  Core Direction
                </span>
                <div className="flex flex-wrap gap-2">
                  {['Embedded Systems', 'Wireless RF', 'AI Tools', 'Software Basics'].map(
                    (chip) => (
                      <span
                        key={chip}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-zinc-300"
                      >
                        {chip}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Compact Highlights Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
            {about.highlights.map((item, idx) => (
              <Reveal key={item.label} delay={0.07 * idx} className="h-full">
                <div className="glass-panel glass-panel-hover flex h-full flex-col justify-between rounded-2xl p-6">
                  <span className="mono-label text-[10px] text-indigo-300/80">
                    {item.label}
                  </span>
                  <div className="mt-6">
                    <p className="font-display text-xl font-semibold tracking-[-0.02em] text-white">
                      {item.value}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Three Mindset Pillars */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {about.pillars.map((pillar, idx) => {
            const Icon = pillarIcons[idx % pillarIcons.length];
            return (
              <Reveal key={pillar.title} delay={0.08 * idx} className="h-full">
                <div className="glass-panel glass-panel-hover h-full rounded-2xl p-6 sm:p-7">
                  <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-blue-500/15 to-violet-500/15 text-indigo-200">
                    <Icon className="h-[18px] w-[18px]" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
