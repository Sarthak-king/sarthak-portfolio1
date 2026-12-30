import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Play, Plus, Star } from 'lucide-react';
import { siteConfig } from '../data/portfolioData';
import { ProjectArtwork } from './ArtworkVisuals';
import ProjectModal from './ProjectModal';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import TiltCard from './TiltCard';

export default function Projects({ onNotify }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = useMemo(() => {
    const derived = new Set(
      siteConfig.projects.map((p) => p.filterCategory || p.category)
    );
    return ['All', ...Array.from(derived)];
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return siteConfig.projects;
    return siteConfig.projects.filter(
      (p) => (p.filterCategory || p.category) === activeFilter
    );
  }, [activeFilter]);

  return (
    <section id="projects" className="relative py-20 sm:py-32">
      <div className="section-container relative z-10">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:mb-14 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <SectionHeader
              eyebrow="03 / Selected Projects"
              title="Practical builds at the edge of"
              highlight="hardware and software."
              description="Hands-on engineering projects exploring wireless communication, microcontrollers, and graphical application development — complete with interactive concept demos inside each showcase."
            />
          </div>

          {/* Interactive Category Filter Pills */}
          <Reveal className="-mt-6 lg:mb-16 lg:mt-0">
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-1 backdrop-blur-md sm:rounded-full"
            >
              {categories.map((cat) => {
                const isActive = activeFilter === cat;
                return (
                  <button
                    key={cat}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(cat)}
                    className={`relative rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors sm:rounded-full ${
                      isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-100'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="project-filter-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-xl border border-indigo-400/30 bg-indigo-500/20 sm:rounded-full"
                      />
                    )}
                    {cat}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Project Showcase Grid */}
        <motion.div layout className="grid grid-cols-1 gap-6 sm:gap-7 lg:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <TiltCard
                  maxTilt={4.5}
                  glareColor={
                    project.artworkType === 'matlab'
                      ? 'rgba(167, 139, 250, 0.14)'
                      : 'rgba(96, 165, 250, 0.14)'
                  }
                  className="rounded-3xl"
                >
                  <article className="glass-panel glass-panel-hover group flex h-full flex-col overflow-hidden rounded-3xl">
                    {/* Visual Preview Area */}
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.07] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                      aria-label={`Inspect details and demo for ${project.title}`}
                    >
                      <ProjectArtwork project={project} />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/55 via-transparent to-transparent opacity-80" />

                      {/* Subtle top-left Featured badge */}
                      {project.featured && (
                        <span className="absolute bottom-3.5 left-4 z-10 inline-flex items-center gap-1 rounded-full border border-blue-400/30 bg-obsidian/80 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-blue-200 backdrop-blur-md">
                          <Star className="h-2.5 w-2.5 fill-blue-300 text-blue-300" />
                          <span>Featured</span>
                        </span>
                      )}

                      {/* Subtle hover CTA pill */}
                      <span className="absolute bottom-3.5 right-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-obsidian/80 px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-zinc-200 backdrop-blur-md transition-all duration-300 group-hover:border-indigo-400/45 group-hover:bg-indigo-500/20 group-hover:text-white">
                        <Play className="h-2.5 w-2.5 fill-current" />
                        <span>{project.demoType ? 'Try Demo' : 'Inspect'}</span>
                      </span>
                    </button>

                    {/* Content Body */}
                    <div className="flex flex-1 flex-col p-5 sm:p-8">
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-indigo-300/90 sm:text-[11px]">
                          {project.index} · {project.category}
                        </span>
                        <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] tracking-[0.12em] text-zinc-400">
                          {project.status}
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-semibold leading-snug tracking-[-0.025em] text-white transition-colors group-hover:text-blue-100 sm:text-2xl">
                        {project.title}
                      </h3>

                      <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
                        {project.shortDescription}
                      </p>

                      {/* Tech Tags */}
                      <div className="mt-5 flex flex-wrap gap-1.5 sm:mt-6 sm:gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-zinc-300 transition-colors group-hover:border-indigo-400/25 sm:px-3 sm:text-[10.5px]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Card Actions */}
                      <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4 sm:mt-7 sm:pt-5">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex min-h-[36px] items-center gap-2 text-sm font-medium text-white transition-colors hover:text-indigo-200"
                        >
                          <span>View Case Study &amp; Demo</span>
                          <ArrowUpRight className="h-4 w-4 text-indigo-300 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </button>

                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                          {project.year}
                        </span>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Future Projects Extensible Banner */}
        <Reveal delay={0.14}>
          <div className="mt-7 flex flex-col items-start justify-between gap-4 rounded-3xl border border-dashed border-white/[0.12] bg-white/[0.015] p-5 sm:flex-row sm:items-center sm:px-8 sm:py-6">
            <div className="flex items-start gap-3.5 sm:items-center sm:gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-indigo-300 sm:h-11 sm:w-11">
                <Plus className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-display text-base font-medium text-zinc-100">
                  More projects in progress
                </h4>
                <p className="mt-0.5 text-sm text-zinc-400">
                  Structured to scale cleanly — add future builds right in{' '}
                  <code className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[11px] text-zinc-300">
                    src/data/portfolioData.js
                  </code>
                  .
                </p>
              </div>
            </div>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-secondary w-full shrink-0 px-5 py-2.5 text-xs sm:w-auto"
            >
              Collaborate on an Idea
            </a>
          </div>
        </Reveal>
      </div>

      {/* Interactive Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNotify={onNotify}
      />
    </section>
  );
}
