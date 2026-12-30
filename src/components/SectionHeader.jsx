import React from 'react';
import Reveal from './Reveal';

/**
 * SectionHeader
 * Editorial section header with mono index eyebrow, crisp display title, and optional description.
 */
export default function SectionHeader({
  eyebrow,
  title,
  highlight,
  description,
  align = 'left',
}) {
  const isCentered = align === 'center';

  return (
    <Reveal
      className={`mb-12 sm:mb-16 ${
        isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'
      }`}
    >
      {eyebrow && (
        <div
          className={`mb-4 inline-flex items-center gap-2.5 ${
            isCentered ? 'justify-center' : ''
          }`}
        >
          <span className="h-px w-6 bg-gradient-to-r from-blue-400/80 to-violet-400/80" />
          <span className="mono-label">{eyebrow}</span>
        </div>
      )}

      <h2 className="font-display text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-zinc-50 sm:text-4xl lg:text-[2.65rem]">
        {title}{' '}
        {highlight && <span className="text-gradient">{highlight}</span>}
      </h2>

      {description && (
        <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-[1.05rem]">
          {description}
        </p>
      )}
    </Reveal>
  );
}
