import React from 'react';

/**
 * AmbientBackground
 * Minimal, restrained obsidian + charcoal canvas with softly drifting blue/violet
 * radial light orbs, architectural grid mask, and film-grade grain overlay.
 */
export default function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-obsidian"
    >
      {/* Top-left subtle cool blue glow */}
      <div
        className="absolute -left-[18%] -top-[14%] h-[58vw] max-h-[760px] w-[58vw] max-w-[760px] rounded-full opacity-30 blur-[120px] animate-drift-slow"
        style={{
          background:
            'radial-gradient(circle, rgba(59,130,246,0.42) 0%, rgba(99,102,241,0.16) 45%, transparent 72%)',
        }}
      />

      {/* Right mid muted violet glow */}
      <div
        className="absolute -right-[16%] top-[18%] h-[52vw] max-h-[680px] w-[52vw] max-w-[680px] rounded-full opacity-25 blur-[130px] animate-drift-reverse"
        style={{
          background:
            'radial-gradient(circle, rgba(139,92,246,0.38) 0%, rgba(79,70,229,0.14) 48%, transparent 74%)',
        }}
      />

      {/* Deep bottom ambient wash */}
      <div
        className="absolute bottom-[-22%] left-[25%] h-[44vw] max-h-[560px] w-[54vw] max-w-[760px] rounded-full opacity-20 blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(56,189,248,0.28) 0%, rgba(124,58,237,0.16) 50%, transparent 75%)',
        }}
      />

      {/* Subtle architectural grid */}
      <div className="bg-architectural-grid absolute inset-0 opacity-75" />

      {/* Subtle top hairline vignette */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(129,140,248,0.3) 50%, transparent 100%)',
        }}
      />

      {/* Ultra-fine film grain */}
      <div className="noise-overlay absolute inset-0" />
    </div>
  );
}
