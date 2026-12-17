import React from 'react';
import { WORLD_SECTIONS } from '../../assets/weddingData';

export function ScrollProgress({ progress = 0, activeSection }) {
  const currentIdx = Math.max(
    0,
    WORLD_SECTIONS.findIndex((s) => s.id === activeSection)
  );
  const currentSection = WORLD_SECTIONS[currentIdx] || WORLD_SECTIONS[0];
  const pct = Math.round(progress * 100);

  return (
    <>
      {/* Top golden hairline progress bar */}
      <div className="fixed top-0 left-0 right-0 h-[3px] z-40 bg-[#C9A24D]/20 pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-[#C9A24D] via-[#F2D583] to-[#7A1A28] transition-[width] duration-150 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* Bottom-left chapter counter */}
      <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-8 z-20 pointer-events-none hidden sm:flex items-center gap-3 px-4 py-2 rounded-full backdrop-blur-md bg-[#FBF7F0]/75 border border-[#C9A24D]/40 text-[#2C1E16] shadow-sm">
        <span className="font-serif-luxury text-sm font-semibold text-[#8F6822]">
          0{currentIdx + 1} / 0{WORLD_SECTIONS.length}
        </span>
        <span className="h-3 w-[1px] bg-[#C9A24D]/50" />
        <span className="text-[11px] uppercase tracking-[0.2em] text-[#4B3629]">
          {currentSection.title}
        </span>
      </div>

      {/* Custom Animated Mouse-Scroll Indicator (visible in opening hero) */}
      {progress < 0.08 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-20 pointer-events-none flex flex-col items-center gap-2">
          <div className="w-6 h-10 rounded-full border-2 border-[#C9A24D] bg-[#FBF7F0]/55 backdrop-blur-sm flex justify-center pt-2 shadow-sm">
            <span className="w-1 h-2 rounded-full bg-[#7A1A28] animate-scroll-wheel" />
          </div>
          <span className="text-[10px] uppercase tracking-[0.28em] text-[#2C1E16] bg-[#FBF7F0]/70 px-3 py-0.5 rounded-full backdrop-blur-sm">
            Scroll to Explore
          </span>
        </div>
      )}
    </>
  );
}
