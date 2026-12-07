import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';

interface DoorEntranceProps {
  onEntered?: () => void;
}

export function DoorEntrance({ onEntered }: DoorEntranceProps) {
  const [isOpening, setIsOpening] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    window.setTimeout(() => {
      setIsDismissed(true);
      onEntered?.();
    }, 1350);
  };

  useEffect(() => {
    if (isDismissed) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setIsDismissed(true);
      onEntered?.();
      return;
    }

    const onWheel = (e: WheelEvent) => {
      if (e.deltaY > 12) {
        handleOpen();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
        handleOpen();
      }
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
    };
  });

  if (isDismissed) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden pointer-events-auto"
        aria-modal="true"
        role="dialog"
        aria-label="Accueil Le Clos des Vignes"
      >
        {/* Left Architectural Door Panel */}
        <motion.div
          initial={{ x: '0%' }}
          animate={{ x: isOpening ? '-102%' : '0%' }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-1/2 h-full bg-[#0B1614] border-r border-[#D4AF37]/40 flex items-center justify-end shadow-[20px_0_60px_rgba(0,0,0,0.75)]"
        >
          <div className="absolute inset-4 sm:inset-8 md:inset-12 border border-[#D4AF37]/25 pointer-events-none" />
          <div className="absolute inset-7 sm:inset-11 md:inset-16 border border-[#D4AF37]/12 pointer-events-none" />
          <div className="mr-4 sm:mr-7 flex flex-col items-center gap-2 pointer-events-none">
            <div className="w-[3px] h-20 sm:h-28 bg-gradient-to-b from-[#D4AF37]/40 via-[#D4AF37] to-[#D4AF37]/40 rounded-full" />
          </div>
        </motion.div>

        {/* Right Architectural Door Panel */}
        <motion.div
          initial={{ x: '0%' }}
          animate={{ x: isOpening ? '102%' : '0%' }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-1/2 h-full bg-[#0B1614] border-l border-[#D4AF37]/40 flex items-center justify-start shadow-[-20px_0_60px_rgba(0,0,0,0.75)]"
        >
          <div className="absolute inset-4 sm:inset-8 md:inset-12 border border-[#D4AF37]/25 pointer-events-none" />
          <div className="absolute inset-7 sm:inset-11 md:inset-16 border border-[#D4AF37]/12 pointer-events-none" />
          <div className="ml-4 sm:ml-7 flex flex-col items-center gap-2 pointer-events-none">
            <div className="w-[3px] h-20 sm:h-28 bg-gradient-to-b from-[#D4AF37]/40 via-[#D4AF37] to-[#D4AF37]/40 rounded-full" />
          </div>
        </motion.div>

        {/* Center Crest & Enter Trigger */}
        <motion.div
          initial={{ opacity: 1, scale: 1 }}
          animate={{
            opacity: isOpening ? 0 : 1,
            scale: isOpening ? 0.96 : 1,
          }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
        >
          <div className="max-w-md w-full bg-[#12221F]/95 border border-[#D4AF37]/40 px-8 py-10 sm:px-12 sm:py-12 shadow-[0_24px_80px_rgba(0,0,0,0.8)]">
            <p className="text-[11px] sm:text-xs tracking-[0.26em] uppercase text-[#D4AF37] font-medium">
              {HOTEL_INFO.address} · Amboise
            </p>
            <h1 className="mt-4 font-serif text-3xl sm:text-5xl text-[#D4AF37] font-normal tracking-tight">
              {HOTEL_INFO.name}
            </h1>
            <p className="mt-2 text-xs tracking-[0.2em] uppercase text-[#F6F4EF]/80">
              {HOTEL_INFO.subtitle}
            </p>
            <div className="mx-auto mt-5 mb-6 h-px w-16 bg-[#D4AF37]/60" />
            <p className="text-sm text-[#F6F4EF]/85 leading-relaxed">
              Demeure de caractère en pierre de tuffeau, jardins clos et suites ouvertes sur les vignes. Poussez les portes pour débuter la visite.
            </p>

            <button
              type="button"
              onClick={handleOpen}
              className="mt-8 inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#D4AF37] text-[#0B1614] text-sm font-medium tracking-wide hover:bg-[#E2C258] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37] cursor-pointer whitespace-nowrap"
            >
              <span>Entrer au Clos des Vignes</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
