/* ========================================================================== */
/*  ScrollReveal — framer-motion wrapper backed by the shared Intersection    */
/*  Observer (useScrollReveal). Reveals children when they enter the          */
/*  viewport, on both downward and upward scrolling. No animation when        */
/*  prefers-reduced-motion is active (MotionConfig reducedMotion="user").     */
/* ========================================================================== */

import React, { ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { useScrollReveal } from '../../hooks/useScrollReveal';

interface ScrollRevealProps extends Omit<HTMLMotionProps<'div'>, 'ref'> {
  children: ReactNode;
  once?: boolean;
  className?: string;
  y?: number;
  duration?: number;
}

export function ScrollReveal({
  children,
  once = true,
  className = '',
  y = 24,
  duration = 0.5,
  ...props
}: ScrollRevealProps) {
  const { ref, visible } = useScrollReveal({ once });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration, ease: 'easeOut' }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
