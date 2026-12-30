import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reveal
 * Subtle, restrained scroll-entrance animation wrapper.
 * Uses GPU-composited transform + opacity only.
 */
export default function Reveal({
  children,
  className = '',
  delay = 0,
  y = 22,
  once = true,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.05 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
