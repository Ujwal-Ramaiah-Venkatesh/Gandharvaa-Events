import { motion, AnimatePresence } from 'framer-motion';
import { BRAND } from '../data/siteData';

interface SplashLoaderProps {
  visible: boolean;
}

export function SplashLoader({ visible }: SplashLoaderProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-brand-deep px-6 text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="flex flex-col items-center"
          >
            <img
              src="/brand/logo-gold.png"
              alt={BRAND.name}
              className="h-40 w-40 object-contain sm:h-48 sm:w-48"
            />

            <div className="mt-4 h-[2px] w-44 overflow-hidden rounded-full bg-white/15">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-accent"
              />
            </div>

            <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-accent">
              DAVANGERE, KARNATAKA
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
