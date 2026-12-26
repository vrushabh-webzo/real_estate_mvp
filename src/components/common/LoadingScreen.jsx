import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 680);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[999] bg-obsidian text-ivory flex flex-col items-center justify-center gap-3.5 pointer-events-none"
        >
          <span className="font-serif text-[clamp(2rem,4vw,3.2rem)] tracking-[0.28em] font-normal">
            AURELIA
          </span>
          <span className="text-[0.7rem] tracking-[0.26em] uppercase text-champagne">
            Architectural Estates
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
