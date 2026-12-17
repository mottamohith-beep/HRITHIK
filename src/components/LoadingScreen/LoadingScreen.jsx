import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { WEDDING_INFO } from '../../assets/weddingData';

export function LoadingScreen({ visible, onEnter, onSkip }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-[#FBF7F0] via-[#F4EAD9] to-[#EBD9BA] text-[#2C1E16] px-6 text-center"
        >
          {/* Ornamental gold border frame */}
          <div className="pointer-events-none absolute inset-4 sm:inset-8 border border-[#C9A24D]/40 rounded-2xl" />
          <div className="pointer-events-none absolute inset-6 sm:inset-10 border border-[#C9A24D]/20 rounded-xl" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative max-w-xl"
          >
            {/* Ornamental Lotus Crest */}
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[#C9A24D]/60 bg-[#FBF7F0]/80 shadow-sm">
              <span className="font-serif-luxury text-2xl font-semibold tracking-widest text-[#8F6822]">
                H·I
              </span>
            </div>

            <p className="text-xs uppercase tracking-[0.35em] text-[#8F6822] mb-3">
              Shubh Vivah · Floating Royal Invitation
            </p>

            <h1 className="font-serif-luxury text-4xl sm:text-6xl font-semibold tracking-tight text-[#2C1E16] mb-3">
              {WEDDING_INFO.coupleNames}
            </h1>

            <p className="text-sm sm:text-base text-[#5C4537] max-w-md mx-auto leading-relaxed mb-8">
              {WEDDING_INFO.dateRange} · {WEDDING_INFO.venueName}, Udaipur
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onEnter(true)}
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#C9A24D] via-[#DDBB6B] to-[#C9A24D] text-[#2C1E16] text-xs font-semibold uppercase tracking-[0.22em] shadow-lg shadow-[#C9A24D]/25 hover:brightness-105 transition cursor-pointer"
              >
                Enter Experience With Sound
              </button>
              <button
                type="button"
                onClick={() => onEnter(false)}
                className="px-6 py-3.5 rounded-full border border-[#C9A24D]/60 bg-[#FBF7F0]/70 text-[#4B3629] text-xs font-medium uppercase tracking-[0.2em] hover:bg-white transition cursor-pointer"
              >
                Enter Quietly
              </button>
            </div>

            <button
              type="button"
              onClick={onSkip}
              className="mt-6 inline-block text-xs uppercase tracking-[0.25em] text-[#7B6150] hover:text-[#4A1219] underline underline-offset-4 transition cursor-pointer"
            >
              Skip Intro to Invitation
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
