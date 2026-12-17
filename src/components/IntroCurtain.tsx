import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { EASE_EDITORIAL } from '../lib/motion';

export function IntroCurtain() {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => !shouldReduceMotion);

  useEffect(() => {
    if (shouldReduceMotion) {
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 520);

    return () => window.clearTimeout(timer);
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0C0C0E] px-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
            className="flex flex-col items-center gap-4"
          >
            <span className="font-mono text-xs tracking-[0.35em] text-[#EAEAE6] uppercase">
              XPZ <span className="text-[#FF4D2E]">//</span> STUDIO
            </span>
            <div className="h-[2px] w-28 overflow-hidden bg-white/10">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
                className="h-full w-full origin-left bg-[#FF4D2E]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
