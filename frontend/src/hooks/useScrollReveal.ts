/* ========================================================================== */
/*  SHARED SCROLL REVEAL — single IntersectionObserver for the whole page     */
/*                                                                             */
/*  One observer instance is shared across every ScrollReveal entry so we     */
/*  never attach an independent listener per component. Respects              */
/*  prefers-reduced-motion (handled by MotionConfig reducedMotion="user" at   */
/*  the page root) and stays accessible: elements render visibly by default   */
/*  and are only faded-in by script when the observer confirms they are in    */
/*  the viewport. Works on both downward and upward scrolling (re-entering    */
/*  the viewport re-triggers the reveal unless `once` is set).                */
/* ========================================================================== */

import { useEffect, useRef, useState, useCallback } from 'react';

type RevealCb = (visible: boolean) => void;

let observer: IntersectionObserver | null = null;
const listeners = new Map<Element, RevealCb>();

function ensureObserver() {
  if (observer) return;
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return;
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const cb = listeners.get(entry.target as Element);
        if (cb) cb(entry.isIntersecting);
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -12% 0px', // trigger slightly before the element fully enters
    },
  );
}

export function useScrollReveal({ once = true } = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  const cb = useCallback((v: boolean) => {
    if (v) {
      setVisible(true);
      if (once && ref.current) {
        observer?.unobserve(ref.current);
        listeners.delete(ref.current);
      }
    } else if (!once) {
      setVisible(false);
    }
  }, [once]);

  useEffect(() => {
    ensureObserver();
    const el = ref.current;
    if (!el || !observer) return;
    listeners.set(el, cb);
    observer.observe(el);
    return () => {
      listeners.delete(el);
      observer?.unobserve(el);
    };
  }, [cb, once, observer]);

  return { ref, visible };
}
