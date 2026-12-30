import React from 'react';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { siteConfig } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import TiltCard from './TiltCard';

export default function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-32">
      <div className="section-container relative z-10">
        <SectionHeader
          eyebrow="04 / Education"
          title="Academic"
          highlight="background."
          description="Grounded in Electronics and Communication Engineering, building theoretical clarity alongside hands-on curiosity."
        />

        <div className="relative space-y-6">
          {siteConfig.education.map((edu, idx) => (
            <Reveal key={edu.id} delay={idx * 0.1}>
              <TiltCard maxTilt={3.5} glareColor="rgba(99, 102, 241, 0.12)" className="rounded-3xl">
                <div className="glass-panel glass-panel-hover relative overflow-hidden rounded-3xl p-6 sm:p-10">
                {/* Ambient top-right accent glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-20 blur-3xl"
                  style={{
                    background:
                      'linear-gradient(135deg, rgba(96,165,250,0.6), rgba(167,139,250,0.5))',
                  }}
                />

                <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12">
                  {/* Left Badge & Timeline Column */}
                  <div className="flex flex-col justify-between gap-4 lg:col-span-4 lg:border-r lg:border-white/[0.08] lg:pr-8">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-indigo-400/25 bg-gradient-to-br from-blue-500/15 to-violet-500/15 text-indigo-200">
                        <GraduationCap className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/25 bg-blue-500/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-blue-200">
                          <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                          {edu.status}
                        </span>
                        <div className="mt-3 flex items-center gap-2 text-sm text-zinc-300">
                          <Calendar className="h-3.5 w-3.5 text-zinc-400" />
                          <span>{edu.period}</span>
                        </div>
                        <div className="mt-1.5 flex items-center gap-2 text-sm text-zinc-400">
                          <MapPin className="h-3.5 w-3.5 text-zinc-500" />
                          <span>{edu.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Details Column */}
                  <div className="lg:col-span-8">
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-white sm:text-[1.7rem]">
                      {edu.degree}
                    </h3>
                    <p className="mt-1.5 font-display text-base font-medium text-indigo-200/90">
                      {edu.institution}
                    </p>
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-[15.5px]">
                      {edu.summary}
                    </p>

                    {edu.coursework?.length > 0 && (
                      <div className="mt-7">
                        <span className="mono-label mb-3 block text-[10.5px]">
                          Relevant Focus Areas
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {edu.coursework.map((course) => (
                            <span
                              key={course}
                              className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1.5 text-xs text-zinc-300"
                            >
                              {course}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
