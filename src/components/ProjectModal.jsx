import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Github, Image as ImageIcon, Play, X } from 'lucide-react';
import { ProjectArtwork } from './ArtworkVisuals';
import { LoRaInteractiveDemo, MatlabInteractiveDemo } from './InteractiveDemos';

export default function ProjectModal({ project, onClose, onNotify }) {
  const [viewMode, setViewMode] = useState('demo'); // 'demo' | 'preview'

  useEffect(() => {
    if (!project) return;
    setViewMode(project.demoType ? 'demo' : 'preview');

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  const handleLinkClick = (e, url, label) => {
    if (!url) {
      e.preventDefault();
      onNotify?.(`${label} link isn't added yet — update it in src/data/portfolioData.js.`);
    }
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-end justify-center bg-black/80 p-0 backdrop-blur-md sm:items-center sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border border-white/12 bg-[#0b0c12] sm:rounded-3xl"
          >
            {/* Clean top modal header bar */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/[0.08] bg-[#0c0e16]/95 px-4 py-3 backdrop-blur-md sm:px-6 sm:py-3.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="truncate font-mono text-[10.5px] uppercase tracking-[0.16em] text-indigo-300 sm:text-[11px]">
                  {project.index} · {project.category}
                </span>
                <span className="hidden shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-zinc-400 sm:inline-flex">
                  {project.status}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-zinc-200 transition-colors hover:border-white/30 hover:bg-white/[0.1] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-y-auto">
              {/* Interactive Demo / Artwork Switcher */}
              <div className="border-b border-white/[0.08] bg-[#08090e] p-4 sm:p-6">
                {project.demoType && (
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="mono-label text-[10px] text-zinc-400">
                      {viewMode === 'demo' ? 'Interactive Showcase' : 'Visual Overview'}
                    </span>
                    <div className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-0.5">
                      <button
                        type="button"
                        onClick={() => setViewMode('demo')}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                          viewMode === 'demo'
                            ? 'bg-indigo-500/25 text-indigo-100'
                            : 'text-zinc-400 hover:text-zinc-200'
                        }`}
                      >
                        <Play className="h-2.5 w-2.5 fill-current" />
                        <span>Interactive</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setViewMode('preview')}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                          viewMode === 'preview'
                            ? 'bg-white/12 text-white'
                            : 'text-zinc-400 hover:text-zinc-200'
                        }`}
                      >
                        <ImageIcon className="h-2.5 w-2.5" />
                        <span>Preview</span>
                      </button>
                    </div>
                  </div>
                )}

                {viewMode === 'demo' && project.demoType === 'lora' ? (
                  <LoRaInteractiveDemo />
                ) : viewMode === 'demo' && project.demoType === 'matlab' ? (
                  <MatlabInteractiveDemo />
                ) : (
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/[0.08]">
                    <ProjectArtwork project={project} />
                  </div>
                )}
              </div>

              {/* Body */}
              <div className="p-5 sm:p-8">
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl font-semibold tracking-[-0.025em] text-white sm:text-3xl"
                >
                  {project.title}
                </h3>

                <p className="mt-3.5 text-sm leading-relaxed text-zinc-300 sm:mt-4 sm:text-[15.5px]">
                  {project.fullDescription || project.shortDescription}
                </p>

                {/* Key Highlights */}
                {project.highlights?.length > 0 && (
                  <div className="mt-6 sm:mt-7">
                    <h4 className="mono-label mb-3 text-[10.5px]">
                      Key Implementation Highlights
                    </h4>
                    <ul className="space-y-2.5">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-zinc-300/90"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-300" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Technologies */}
                <div className="mt-6 sm:mt-7">
                  <h4 className="mono-label mb-3 text-[10.5px]">
                    Technologies &amp; Tools
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-zinc-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Footer */}
                <div className="mt-7 flex flex-col gap-2.5 border-t border-white/[0.08] pt-5 sm:mt-8 sm:flex-row sm:items-center sm:gap-3 sm:pt-6">
                  <a
                    href={project.links?.github || '#'}
                    target={project.links?.github ? '_blank' : undefined}
                    rel={project.links?.github ? 'noopener noreferrer' : undefined}
                    onClick={(e) =>
                      handleLinkClick(e, project.links?.github, 'GitHub repository')
                    }
                    className="btn-primary w-full py-2.5 text-xs sm:w-auto"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>Source Code</span>
                  </a>
                  <a
                    href={project.links?.demo || '#'}
                    target={project.links?.demo ? '_blank' : undefined}
                    rel={project.links?.demo ? 'noopener noreferrer' : undefined}
                    onClick={(e) =>
                      handleLinkClick(e, project.links?.demo, 'Live demo / docs')
                    }
                    className="btn-secondary w-full py-2.5 text-xs sm:w-auto"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Demo / Documentation</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
