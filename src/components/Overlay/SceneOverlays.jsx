import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { WEDDING_INFO, WORLD_SECTIONS } from '../../assets/weddingData';

/**
 * Editorial floating typography & interactive chapter controls synced to the 3D camera journey.
 */
export function SceneOverlays({
  activeSection,
  isNight,
  onEnterJourney,
  onNavigateSection,
  onOpenModal,
  rsvpStatus,
  toastMessage,
}) {
  const section =
    WORLD_SECTIONS.find((s) => s.id === activeSection) || WORLD_SECTIONS[0];

  const isHero = section.id === 'home';
  const isRsvp = section.id === 'rsvp';

  return (
    <>
      {/* Hero Heading & ENTER EXPERIENCE CTA */}
      <AnimatePresence mode="wait">
        {isHero && (
          <motion.div
            key="hero-overlay"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.7 }}
            className="fixed inset-x-0 top-20 sm:top-24 z-20 pointer-events-none flex flex-col items-center text-center px-6"
          >
            <span className="text-[11px] uppercase tracking-[0.35em] text-[#5B121D] bg-[#FBF7F0]/75 backdrop-blur-md px-4 py-1 rounded-full border border-[#C9A24D]/45 mb-3 shadow-sm">
              {WEDDING_INFO.dateRange} · Lake Pichola, Udaipur
            </span>
            <h1 className="font-serif-luxury text-4xl sm:text-6xl md:text-7xl font-semibold text-[#23150E] drop-shadow-[0_2px_12px_rgba(255,250,240,0.9)]">
              {WEDDING_INFO.coupleNames}
            </h1>
            <p className="mt-2 max-w-lg text-sm sm:text-base text-[#3A271C] bg-[#FBF7F0]/65 backdrop-blur-md px-5 py-2 rounded-2xl border border-[#C9A24D]/30 shadow-sm">
              {section.description}
            </p>
            <div className="mt-5 pointer-events-auto">
              <button
                type="button"
                onClick={onEnterJourney}
                className="px-7 py-3 rounded-full bg-gradient-to-r from-[#5B121D] to-[#7B1A29] text-[#FBF7F0] text-xs font-semibold uppercase tracking-[0.24em] border border-[#DFBA67]/70 shadow-lg hover:scale-[1.03] transition cursor-pointer"
              >
                Enter Experience ↓
              </button>
            </div>
          </motion.div>
        )}

        {/* Scene Chapter Floating Editorial Card (Scenes 02–06) */}
        {!isHero && !isRsvp && (
          <motion.div
            key={section.id}
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.55 }}
            className="fixed bottom-16 left-4 right-4 sm:right-auto sm:bottom-20 sm:left-8 z-20 max-w-md pointer-events-auto"
          >
            <div
              className={`p-5 rounded-3xl backdrop-blur-xl border shadow-xl transition-colors duration-700 ${
                isNight
                  ? 'bg-[#11192E]/78 border-[#DFBA67]/45 text-[#FBF7F0]'
                  : 'bg-[#FBF7F0]/82 border-[#C9A24D]/55 text-[#2C1E16]'
              }`}
            >
              <p
                className={`text-[10px] uppercase tracking-[0.28em] mb-1 ${
                  isNight ? 'text-[#E7C878]' : 'text-[#8F6822]'
                }`}
              >
                {section.subtitle}
              </p>
              <h2 className="font-serif-luxury text-2xl sm:text-3xl font-semibold">
                {section.title}
              </h2>
              <p
                className={`mt-1.5 text-xs sm:text-sm leading-relaxed ${
                  isNight ? 'text-[#E6DEC9]' : 'text-[#543F31]'
                }`}
              >
                {section.description}
              </p>

              {section.eventDetails && (
                <div className="mt-3 pt-3 border-t border-[#C9A24D]/30 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] opacity-90">
                    Attire: {section.eventDetails.attire}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenModal('details')}
                    className="text-[11px] uppercase tracking-wider font-semibold text-[#C9A24D] hover:underline cursor-pointer"
                  >
                    Full Details →
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Scene 07 – RSVP Accessible Bottom Action Strip */}
        {isRsvp && (
          <motion.div
            key="rsvp-overlay"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.55 }}
            className="fixed bottom-5 inset-x-4 z-20 flex flex-col items-center pointer-events-none"
          >
            <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2.5 px-5 py-3 rounded-full backdrop-blur-xl bg-[#3A0911]/88 border border-[#DFBA67]/60 shadow-2xl">
              <button
                type="button"
                onClick={() => onOpenModal('rsvp')}
                className="px-5 py-2 rounded-full bg-gradient-to-r from-[#C9A24D] to-[#E7C878] text-[#2B150E] text-xs font-semibold uppercase tracking-[0.16em] hover:brightness-110 transition cursor-pointer"
              >
                {rsvpStatus === 'attending' ? 'Attendance Confirmed ✓' : 'Confirm Attendance'}
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('decline')}
                className="px-4 py-2 rounded-full border border-[#DFBA67]/60 text-[#FBF7F0] text-xs uppercase tracking-[0.16em] hover:bg-white/10 transition cursor-pointer"
              >
                {rsvpStatus === 'declined' ? 'Declined' : 'Decline Invitation'}
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('details')}
                className="px-4 py-2 rounded-full bg-[#FBF7F0] text-[#3A1E14] text-xs font-medium uppercase tracking-[0.16em] hover:bg-white transition cursor-pointer"
              >
                View Wedding Details
              </button>
              <button
                type="button"
                onClick={() => onNavigateSection('home')}
                className="px-3 py-2 rounded-full text-[#E7C878] text-[11px] uppercase tracking-wider hover:underline cursor-pointer"
              >
                Replay ↺
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* RSVP Confirmation Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-[#4A0D17] border border-[#E7C878] text-[#FBF7F0] text-xs tracking-wider shadow-xl"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
