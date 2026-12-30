import React from 'react';
import {
  Clapperboard,
  Code2,
  Cpu,
  Lightbulb,
  Radio,
  Sparkles,
} from 'lucide-react';
import { siteConfig } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import TiltCard from './TiltCard';

const iconRegistry = {
  Sparkles,
  Cpu,
  Radio,
  Lightbulb,
  Code2,
  Clapperboard,
};

export default function Interests() {
  return (
    <section id="interests" className="relative py-20 sm:py-32">
      <div className="section-container relative z-10">
        <SectionHeader
          eyebrow="05 / Interests"
          title="Areas that keep me"
          highlight="curious and inspired."
          description="Beyond the syllabus, these are the domains I enjoy exploring, reading about, and experimenting with in my free time."
          align="center"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.interests.map((interest, idx) => {
            const Icon = iconRegistry[interest.icon] || Sparkles;
            const isEven = idx % 2 === 0;

            return (
              <Reveal key={interest.id} delay={0.05 * idx} className="h-full">
                <TiltCard
                  maxTilt={5}
                  glareColor={
                    isEven ? 'rgba(96, 165, 250, 0.14)' : 'rgba(167, 139, 250, 0.14)'
                  }
                  className="rounded-3xl"
                >
                  <div className="glass-panel glass-panel-hover group relative flex h-full flex-col overflow-hidden rounded-3xl p-6 sm:p-7">
                  {/* Hover glow tint */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40"
                    style={{
                      background: isEven ? '#60a5fa' : '#a78bfa',
                    }}
                  />

                  <div
                    className={`relative mb-5 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 transition-colors duration-300 ${
                      isEven
                        ? 'bg-blue-500/10 text-blue-300 group-hover:border-blue-400/35'
                        : 'bg-violet-500/10 text-violet-300 group-hover:border-violet-400/35'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="font-display text-lg font-semibold tracking-[-0.015em] text-white">
                    {interest.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {interest.description}
                  </p>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
