import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Info } from 'lucide-react';
import AmbientBackground from './components/AmbientBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Interests from './components/Interests';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SarthakChatbot from './components/SarthakChatbot';

export default function App() {
  const [toast, setToast] = useState(null);
  const timerRef = useRef(null);

  const notify = useCallback((message) => {
    setToast(message);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setToast(null), 3800);
  }, []);

  // Support deep-link URL hashes (e.g. /#projects) on initial SPA mount
  useEffect(() => {
    const hash = window.location.hash?.replace('#', '');
    if (hash) {
      const target = document.getElementById(hash);
      if (target) {
        requestAnimationFrame(() => {
          target.scrollIntoView({ behavior: 'auto', block: 'start' });
        });
      }
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-obsidian text-zinc-100">
        <AmbientBackground />

        <Navbar />

        <main className="relative z-10 overflow-x-clip">
          <Hero onNotify={notify} />
          <About />
          <Skills />
          <Projects onNotify={notify} />
          <Education />
          <Interests />
          <Contact onNotify={notify} />
        </main>

        <Footer />

        {/* Global Floating AI Portfolio Assistant */}
        <SarthakChatbot />

        {/* Subtle Toast Notification for Placeholder Links / Actions */}
        <AnimatePresence>
          {toast && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="fixed bottom-6 left-1/2 z-[80] flex w-[calc(100%-2.5rem)] max-w-md -translate-x-1/2 items-center gap-3 rounded-2xl border border-indigo-400/30 bg-[#0d0f18]/95 px-4 py-3 text-xs leading-relaxed text-zinc-200 shadow-[0_20px_50px_rgba(0,0,0,0.75)] backdrop-blur-xl"
            >
              <Info className="h-4 w-4 shrink-0 text-indigo-300" />
              <span>{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
