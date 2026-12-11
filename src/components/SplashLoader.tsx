import { motion, AnimatePresence } from 'framer-motion';
import { BRAND } from '../data/siteData';

interface SplashLoaderProps {
  visible: boolean;
  onDismiss: () => void;
}

export function SplashLoader({ visible, onDismiss }: SplashLoaderProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
          onClick={onDismiss}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') onDismiss();
          }}
          aria-label="Enter Gandharvaa Events"
          className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center bg-[#F8F4EA] px-6 text-center"
        >
          {/* Delicate royal invitation-style corner hairlines */}
          <div aria-hidden="true" className="pointer-events-none fixed inset-5 sm:inset-8">
            <span className="absolute left-0 top-0 h-6 w-6 border-l border-t border-[#C89F58]/50" />
            <span className="absolute right-0 top-0 h-6 w-6 border-r border-t border-[#C89F58]/50" />
            <span className="absolute bottom-0 left-0 h-6 w-6 border-b border-l border-[#C89F58]/50" />
            <span className="absolute bottom-0 right-0 h-6 w-6 border-b border-r border-[#C89F58]/50" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center"
          >
            {/* Authentic Royal Burgundy & Antique Gold Logo on matching warm alabaster */}
            <img
              src="/images/logo-full-light.webp"
              alt={BRAND.name}
              fetchPriority="high"
              decoding="async"
              className="h-auto w-60 object-contain sm:w-80"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
