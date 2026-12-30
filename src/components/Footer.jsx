import React from 'react';
import { ArrowUp } from 'lucide-react';
import { siteConfig } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-white/[0.07] bg-obsidian/70 py-10 backdrop-blur-md">
      <div className="section-container">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-lg font-semibold tracking-[-0.03em] text-white">
              {siteConfig.fullName}
            </p>
            <p className="mt-1 text-sm text-zinc-400">
              {siteConfig.footer.tagline}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <p className="font-mono text-[11px] text-zinc-500">
              © {year} {siteConfig.footer.copyrightName}. All rights reserved.
            </p>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-400/40 hover:text-white"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
