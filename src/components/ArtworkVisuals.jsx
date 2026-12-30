import React from 'react';
import { motion } from 'framer-motion';
import { Radio, Wifi, CheckCircle2, Sparkles, Camera } from 'lucide-react';

/**
 * ProfilePlaceholderVisual
 * Studio-grade minimalist portrait placeholder frame for Sarthak Choudhary.
 * Automatically swaps to a real <img> when `siteConfig.profileImage` is provided.
 */
export function ProfilePlaceholderVisual({ image, alt }) {
  if (image) {
    return (
      <img
        src={image}
        alt={alt}
        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
      />
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#0a0b10]">
      {/* Subtle radial studio spotlight */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 34%, rgba(99,102,241,0.22) 0%, rgba(59,130,246,0.08) 38%, rgba(6,6,8,0.92) 78%)',
        }}
      />

      {/* Fine precision concentric signal rings */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 480"
        className="absolute inset-0 h-full w-full opacity-40"
      >
        <defs>
          <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.08" />
          </linearGradient>
        </defs>
        <circle cx="200" cy="196" r="118" fill="none" stroke="url(#ringGrad)" strokeWidth="0.75" strokeDasharray="3 6" />
        <circle cx="200" cy="196" r="156" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.75" />
        <line x1="200" y1="24" x2="200" y2="62" stroke="rgba(165,180,252,0.25)" strokeWidth="0.75" />
        <line x1="28" y1="196" x2="66" y2="196" stroke="rgba(165,180,252,0.25)" strokeWidth="0.75" />
        <line x1="334" y1="196" x2="372" y2="196" stroke="rgba(165,180,252,0.25)" strokeWidth="0.75" />
      </svg>

      {/* Architectural portrait silhouette */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-white/10 bg-gradient-to-b from-white/[0.08] via-white/[0.025] to-transparent shadow-[0_0_60px_-15px_rgba(99,102,241,0.45)] backdrop-blur-md sm:h-36 sm:w-36">
          <span className="font-display text-4xl font-semibold tracking-[-0.04em] text-white/90 sm:text-5xl">
            SC
          </span>
          {/* Soft orbiting dot */}
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-[-10px] rounded-full"
          >
            <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-indigo-300 shadow-[0_0_10px_#818cf8]" />
          </motion.span>
        </div>

        {/* Minimalist shoulders silhouette line */}
        <svg
          aria-hidden="true"
          viewBox="0 0 220 74"
          className="mt-3 w-48 opacity-75 sm:w-52"
        >
          <defs>
            <linearGradient id="shoulderGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(96,165,250,0)" />
              <stop offset="50%" stopColor="rgba(165,180,252,0.35)" />
              <stop offset="100%" stopColor="rgba(167,139,250,0)" />
            </linearGradient>
          </defs>
          <path
            d="M24 72 C24 30, 72 10, 110 10 C148 10, 196 30, 196 72"
            fill="rgba(255,255,255,0.025)"
            stroke="url(#shoulderGrad)"
            strokeWidth="1.25"
          />
        </svg>

        {/* Subtle placeholder cue */}
        <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/45 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400 backdrop-blur-md transition-colors duration-300 group-hover:border-indigo-400/35 group-hover:text-zinc-200">
          <Camera className="h-3 w-3 text-indigo-300/80" />
          <span>Photo Placeholder</span>
        </div>
      </div>

      {/* Corner registration ticks */}
      <span className="absolute left-4 top-4 h-3 w-3 border-l border-t border-white/20" />
      <span className="absolute right-4 top-4 h-3 w-3 border-r border-t border-white/20" />
      <span className="absolute bottom-4 left-4 h-3 w-3 border-b border-l border-white/20" />
      <span className="absolute bottom-4 right-4 h-3 w-3 border-b border-r border-white/20" />
    </div>
  );
}

/**
 * LoRaSystemArtwork
 * Bespoke dark-studio hardware telemetry visual representing two ESP32 + SX1278 LoRa
 * OLED nodes exchanging SOS & ACK messages wirelessly.
 */
export function LoRaSystemArtwork() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#08090e] p-5 sm:p-7">
      {/* Background radial glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 70% at 50% 45%, rgba(59,130,246,0.16) 0%, rgba(139,92,246,0.08) 42%, transparent 78%)',
        }}
      />

      {/* Subtle circuit trace grid */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full opacity-[0.14]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="loraGrid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M28 0H0V28" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="0.4" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#loraGrid)" />
      </svg>

      {/* Top technical header bar */}
      <div className="absolute left-4 right-4 top-4 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-zinc-400">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_#60a5fa]" />
          SX1278 · 433 MHz RF
        </span>
        <span className="text-zinc-500">P2P LINK</span>
      </div>

      {/* Dual OLED Node Diagram */}
      <div className="relative z-10 mt-3 flex w-full max-w-[440px] items-center justify-between gap-2 sm:gap-4">
        {/* Node A (TX) */}
        <div className="w-[38%] min-w-[116px] rounded-xl border border-white/10 bg-[#0d1018]/90 p-2.5 shadow-[0_14px_34px_rgba(0,0,0,0.65)] backdrop-blur-md sm:p-3.5">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[9px] uppercase tracking-widest text-blue-300">
              Node A
            </span>
            <Radio className="h-3 w-3 text-blue-400" />
          </div>
          {/* Mini OLED screen */}
          <div className="rounded-lg border border-blue-400/25 bg-[#04070d] p-2 font-mono text-[9px] leading-relaxed shadow-[inset_0_0_16px_rgba(59,130,246,0.16)] sm:p-2.5 sm:text-[10px]">
            <div className="flex items-center justify-between text-blue-300/80">
              <span>TX</span>
              <span>READY</span>
            </div>
            <div className="mt-1 font-semibold tracking-wider text-blue-100">
              &gt; SOS SENT
            </div>
            <div className="mt-0.5 text-[8px] text-zinc-500 sm:text-[9px]">
              ESP32 + LoRa
            </div>
          </div>
        </div>

        {/* Animated RF Wave Bridge */}
        <div className="relative flex flex-1 flex-col items-center justify-center px-1">
          <div className="relative flex h-10 w-full items-center justify-center">
            <span className="h-px w-full bg-gradient-to-r from-blue-400/50 via-indigo-400/70 to-violet-400/50" />
            <motion.span
              animate={{ x: ['-40%', '40%'], opacity: [0, 1, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute h-2 w-2 rounded-full bg-blue-300 shadow-[0_0_12px_#60a5fa]"
            />
            <motion.span
              animate={{ x: ['40%', '-40%'], opacity: [0, 1, 0] }}
              transition={{
                duration: 2.2,
                delay: 1.1,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute h-2 w-2 rounded-full bg-violet-300 shadow-[0_0_12px_#a78bfa]"
            />
          </div>
          <div className="mt-0.5 flex items-center gap-1 font-mono text-[9px] tracking-[0.14em] text-indigo-300/90">
            <Wifi className="h-3 w-3" />
            <span>SOS ⇄ ACK</span>
          </div>
        </div>

        {/* Node B (RX) */}
        <div className="w-[38%] min-w-[116px] rounded-xl border border-white/10 bg-[#0d1018]/90 p-2.5 shadow-[0_14px_34px_rgba(0,0,0,0.65)] backdrop-blur-md sm:p-3.5">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[9px] uppercase tracking-widest text-violet-300">
              Node B
            </span>
            <CheckCircle2 className="h-3 w-3 text-violet-400" />
          </div>
          {/* Mini OLED screen */}
          <div className="rounded-lg border border-violet-400/25 bg-[#06040d] p-2 font-mono text-[9px] leading-relaxed shadow-[inset_0_0_16px_rgba(139,92,246,0.16)] sm:p-2.5 sm:text-[10px]">
            <div className="flex items-center justify-between text-violet-300/80">
              <span>RX</span>
              <span>LINK OK</span>
            </div>
            <div className="mt-1 font-semibold tracking-wider text-violet-100">
              &gt; ACK SENT
            </div>
            <div className="mt-0.5 text-[8px] text-zinc-500 sm:text-[9px]">
              OLED Display
            </div>
          </div>
        </div>
      </div>

      {/* Clean bottom margin reserved for showcase badges */}
    </div>
  );
}

/**
 * MatlabCalculatorArtwork
 * Sleek dark-glass GUI mockup representing Sarthak's MATLAB App Designer Calculator.
 */
export function MatlabCalculatorArtwork() {
  const keys = [
    ['C', '(', ')', '÷'],
    ['7', '8', '9', '×'],
    ['4', '5', '6', '−'],
    ['1', '2', '3', '+'],
    ['sin', '0', '.', '='],
  ];

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#08090e] p-5 sm:p-7">
      {/* Ambient studio backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 75% at 55% 42%, rgba(139,92,246,0.18) 0%, rgba(59,130,246,0.1) 42%, transparent 78%)',
        }}
      />

      {/* Top technical header bar */}
      <div className="absolute left-4 right-4 top-4 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-zinc-400">
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="h-3 w-3 text-violet-300" />
          MATLAB APP DESIGNER
        </span>
        <span className="text-zinc-500">GUI v1.0</span>
      </div>

      {/* Frosted glass application window */}
      <div className="relative z-10 mt-6 flex w-full max-w-[285px] flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#0c0e16]/90 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl transition-transform duration-500 group-hover:-translate-y-1">
        {/* Window Chrome */}
        <div className="flex items-center justify-between border-b border-white/[0.06] px-3 py-1.5">
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
          </div>
          <span className="font-mono text-[9px] tracking-[0.16em] text-zinc-500">
            calc_app.mlapp
          </span>
        </div>

        {/* Display readout + subtle sine curve */}
        <div className="relative px-3.5 py-2">
          <svg
            aria-hidden="true"
            viewBox="0 0 260 36"
            className="absolute inset-x-3 bottom-1 h-7 opacity-35"
          >
            <path
              d="M0 18 Q32 2, 65 18 T130 18 T195 18 T260 18"
              fill="none"
              stroke="url(#calcWave)"
              strokeWidth="1.5"
            />
            <defs>
              <linearGradient id="calcWave" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#60a5fa" />
                <stop offset="100%" stopColor="#a78bfa" />
              </linearGradient>
            </defs>
          </svg>
          <div className="relative text-right font-mono">
            <div className="text-[9.5px] text-zinc-500">sin(30°) + 42 × 2</div>
            <div className="text-xl font-medium tracking-tight text-white">
              84.5
            </div>
          </div>
        </div>

        {/* Clean Keypad Grid */}
        <div className="grid grid-cols-4 gap-1 border-t border-white/[0.05] bg-black/25 p-2">
          {keys.flat().map((key) => {
            const isEquals = key === '=';
            const isOp = ['÷', '×', '−', '+'].includes(key);
            const isFn = ['C', '(', ')', 'sin'].includes(key);

            return (
              <div
                key={key}
                className={`flex h-6 items-center justify-center rounded-md font-mono text-[10px] transition-colors sm:h-[26px] ${
                  isEquals
                    ? 'bg-gradient-to-br from-blue-500 to-violet-500 font-semibold text-white shadow-[0_6px_16px_-4px_rgba(99,102,241,0.65)]'
                    : isOp
                    ? 'border border-indigo-400/20 bg-indigo-500/10 text-indigo-200'
                    : isFn
                    ? 'border border-white/[0.05] bg-white/[0.03] text-zinc-400'
                    : 'border border-white/[0.06] bg-white/[0.05] text-zinc-200'
                }`}
              >
                {key}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/**
 * ProjectArtwork
 * Renders custom uploaded image when `project.image` is provided,
 * otherwise falls back gracefully to a sleek bespoke dark-studio artwork.
 */
export function ProjectArtwork({ project }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={project.title}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
      />
    );
  }

  if (project.artworkType === 'lora') {
    return <LoRaSystemArtwork />;
  }

  if (project.artworkType === 'matlab') {
    return <MatlabCalculatorArtwork />;
  }

  // Generic future-project fallback visual so adding new projects always looks premium
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-[#08090e]">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(99,102,241,0.18), transparent 70%)',
        }}
      />
      <div className="relative flex flex-col items-center gap-2 font-mono text-xs tracking-[0.2em] text-zinc-400">
        <Sparkles className="h-6 w-6 text-indigo-300/80" />
        <span>PROJECT {project.index || 'NEW'}</span>
      </div>
    </div>
  );
}
