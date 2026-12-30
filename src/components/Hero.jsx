import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowRight,
  Cpu,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { siteConfig } from '../data/portfolioData';
import { ProfilePlaceholderVisual } from './ArtworkVisuals';
import TiltCard from './TiltCard';

const iconMap = {
  email: Mail,
  linkedin: Linkedin,
  github: Github,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero({ onNotify }) {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSocialClick = (e, social) => {
    if (social.isPlaceholder || !social.href) {
      e.preventDefault();
      onNotify?.(`${social.label} placeholder — ${social.note}`);
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-24 sm:pb-24 sm:pt-32"
    >
      {/* Subtle hero horizon spotlight arc */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[12%] h-[420px] w-[92vw] max-w-[1160px] -translate-x-1/2 rounded-full opacity-35 blur-[110px]"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(99,102,241,0.34) 0%, rgba(59,130,246,0.16) 42%, transparent 72%)',
        }}
      />

      <div className="section-container relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7"
          >
            {/* Status pill */}
            <motion.div variants={itemVariants} className="mb-5 sm:mb-6">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.11] bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-md sm:px-4">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-65" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-gradient-to-r from-blue-400 to-violet-400" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-300 sm:text-[11px] sm:tracking-[0.16em]">
                  {siteConfig.availabilityBadge}
                </span>
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              variants={itemVariants}
              className="font-display text-[2.25rem] font-bold leading-[1.06] tracking-[-0.04em] text-white sm:text-6xl lg:text-[4.25rem]"
            >
              {siteConfig.hero.greeting}{' '}
              <span className="text-gradient block sm:inline">
                {siteConfig.hero.headline}
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={itemVariants}
              className="mt-4 font-display text-[15px] font-medium leading-relaxed text-zinc-200/90 sm:mt-5 sm:text-lg"
            >
              {siteConfig.hero.subtitle}
            </motion.p>

            {/* Short Introduction */}
            <motion.p
              variants={itemVariants}
              className="mt-3.5 max-w-xl text-[14.5px] leading-relaxed text-zinc-400 sm:mt-4 sm:text-base"
            >
              {siteConfig.hero.intro}
            </motion.p>

            {/* CTAs — full-width thumb-friendly on phones, inline on sm+ */}
            <motion.div
              variants={itemVariants}
              className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5"
            >
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="btn-primary group min-h-[46px] w-full sm:w-auto"
              >
                <span>{siteConfig.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <a
                href={siteConfig.resumeUrl}
                download={siteConfig.resumeFileName}
                className="btn-secondary group min-h-[46px] w-full sm:w-auto"
              >
                <Download className="h-4 w-4 text-indigo-300 transition-transform duration-300 group-hover:-translate-y-0.5" />
                <span>{siteConfig.hero.secondaryCta}</span>
              </a>
            </motion.div>

            {/* Social Media Links + Location + Quick Metric Strip */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/[0.08] pt-6 sm:mt-10 sm:gap-5"
            >
              <div className="flex items-center gap-2.5">
                {siteConfig.socialLinks.map((social) => {
                  const Icon = iconMap[social.id] || Mail;
                  return (
                    <a
                      key={social.id}
                      href={social.href || '#contact'}
                      onClick={(e) => handleSocialClick(e, social)}
                      target={social.isPlaceholder || social.id === 'email' ? undefined : '_blank'}
                      rel={
                        social.isPlaceholder || social.id === 'email'
                          ? undefined
                          : 'noopener noreferrer'
                      }
                      aria-label={social.label}
                      title={`${social.label}: ${social.displayValue}`}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-400/40 hover:bg-white/[0.08] hover:text-white"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>

              <span className="hidden h-4 w-px bg-white/10 sm:inline-block" />

              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
                <MapPin className="h-3.5 w-3.5 text-blue-400/80" />
                <span>{siteConfig.location}</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Interactive 3D Profile Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[300px] sm:max-w-[355px] lg:col-span-5 lg:ml-auto lg:mr-0 lg:max-w-[390px]"
          >
            <div className="group relative">
              {/* Subtle 3D tilted orbital ring backdrop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-10 hidden items-center justify-center sm:flex"
                style={{ perspective: '900px' }}
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                  style={{ transform: 'rotateX(68deg) rotateY(-12deg)' }}
                  className="h-[420px] w-[420px] rounded-full border border-indigo-400/15 shadow-[0_0_50px_-15px_rgba(99,102,241,0.3)]"
                />
              </div>

              {/* Outer soft ambient glow */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2rem] opacity-45 blur-2xl transition-opacity duration-500 group-hover:opacity-75"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(59,130,246,0.36), rgba(139,92,246,0.32))',
                }}
              />

              {/* Interactive 3D Tilt Wrapper */}
              <TiltCard
                maxTilt={8}
                glareColor="rgba(165, 180, 252, 0.18)"
                className="rounded-[1.75rem]"
              >
                {/* Glass frame */}
                <div className="glass-panel relative overflow-hidden rounded-[1.75rem] p-2.5">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.25rem] border border-white/[0.08]">
                    <ProfilePlaceholderVisual
                      image={siteConfig.profileImage}
                      alt={siteConfig.profileImageAlt}
                    />
                  </div>

                  {/* Clean metadata footer strip */}
                  <div className="flex items-center justify-between px-3 pb-1.5 pt-3.5">
                    <div>
                      <p className="font-display text-sm font-semibold text-white">
                        {siteConfig.fullName}
                      </p>
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
                        RGPV · B.Tech ECE
                      </p>
                    </div>
                    <span className="rounded-full border border-indigo-400/25 bg-indigo-500/10 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-indigo-200">
                      {siteConfig.expectedGraduation}
                    </span>
                  </div>
                </div>

                {/* Top-right 3D depth floating chip */}
                <div
                  style={{ transform: 'translateZ(34px)' }}
                  className="glass-panel absolute -right-6 top-8 hidden items-center gap-2 rounded-2xl border border-white/12 bg-[#0a0c14]/[0.92] px-3.5 py-2 shadow-[0_18px_36px_rgba(0,0,0,0.65)] sm:flex"
                >
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500/15 text-blue-300">
                    <Cpu className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <p className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-zinc-400">
                      Track
                    </p>
                    <p className="text-[11px] font-medium text-zinc-100">
                      ECE · 2028
                    </p>
                  </div>
                </div>

                {/* Bottom-left 3D depth floating chip (positioned clear of footer text) */}
                <div
                  style={{ transform: 'translateZ(40px)' }}
                  className="glass-panel absolute -left-8 bottom-24 hidden items-center gap-2.5 rounded-2xl border border-white/12 bg-[#0a0c14]/[0.92] px-4 py-2.5 shadow-[0_18px_40px_rgba(0,0,0,0.72)] sm:flex"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/25 to-violet-500/25 text-indigo-200">
                    <ArrowDownRight className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-400">
                      Focus
                    </p>
                    <p className="text-xs font-medium text-zinc-100">
                      Hardware × Tech
                    </p>
                  </div>
                </div>
              </TiltCard>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle bottom scroll cue */}
      <button
        type="button"
        onClick={() => scrollToSection('about')}
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-zinc-500 transition-colors hover:text-zinc-200 md:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.24em]">
          Scroll
        </span>
        <span className="h-8 w-px bg-gradient-to-b from-zinc-400/70 to-transparent" />
      </button>
    </section>
  );
}
