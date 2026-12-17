import React, { useState } from 'react';
import { TOP_NAV_ITEMS, WEDDING_INFO, WORLD_SECTIONS } from '../../assets/weddingData';

export function Navigation({
  activeSection,
  isNight,
  audioEnabled,
  onToggleAudio,
  highQuality,
  onToggleQuality,
  onNavigateSection,
  onOpenEventsModal,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (item) => {
    setMobileOpen(false);
    if (item.action === 'modal') {
      onOpenEventsModal();
    } else {
      onNavigateSection(item.sectionId);
    }
  };

  return (
    <>
      {/* Minimal Top Luxury Navigation Bar */}
      <header
        className={`fixed top-0 left-0 right-0 z-30 transition-colors duration-700 ${
          isNight ? 'text-[#FBF7F0]' : 'text-[#2C1E16]'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8 py-4 flex items-center justify-between">
          {/* Brand Monogram */}
          <button
            type="button"
            onClick={() => onNavigateSection('home')}
            className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full backdrop-blur-md bg-[#FBF7F0]/70 border border-[#C9A24D]/40 text-[#2C1E16] shadow-sm cursor-pointer hover:bg-[#FBF7F0]/90 transition"
          >
            <span className="font-serif-luxury text-lg font-semibold tracking-wider text-[#8F6822]">
              H &amp; I
            </span>
            <span className="hidden sm:inline text-[11px] uppercase tracking-[0.22em] text-[#5C4537]">
              {WEDDING_INFO.hashtag}
            </span>
          </button>

          {/* Desktop Center Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 px-3 py-1.5 rounded-full backdrop-blur-md bg-[#FBF7F0]/72 border border-[#C9A24D]/40 text-[#2C1E16] shadow-sm"
          >
            {TOP_NAV_ITEMS.map((item) => {
              const isActive = item.sectionId === activeSection;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className={`px-3.5 py-1.5 rounded-full text-xs uppercase tracking-[0.16em] transition cursor-pointer ${
                    isActive
                      ? 'bg-[#5B121D] text-[#FBF7F0] font-medium'
                      : 'text-[#3A281E] hover:bg-[#C9A24D]/20'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Quality + Audio + Mobile Hamburger */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleQuality}
              title="Toggle 3D Graphics Quality"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full backdrop-blur-md bg-[#FBF7F0]/75 border border-[#C9A24D]/40 text-[#2C1E16] text-[11px] uppercase tracking-[0.16em] shadow-sm hover:bg-[#FBF7F0] transition cursor-pointer"
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  highQuality ? 'bg-emerald-600' : 'bg-amber-600'
                }`}
              />
              {highQuality ? 'HD 3D' : 'Eco 3D'}
            </button>

            <button
              type="button"
              onClick={onToggleAudio}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full backdrop-blur-md bg-[#FBF7F0]/75 border border-[#C9A24D]/40 text-[#2C1E16] text-[11px] uppercase tracking-[0.16em] shadow-sm hover:bg-[#FBF7F0] transition cursor-pointer"
            >
              <span>{audioEnabled ? 'Sound On' : 'Sound Off'}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="lg:hidden px-3 py-1.5 rounded-full backdrop-blur-md bg-[#FBF7F0]/80 border border-[#C9A24D]/45 text-[#2C1E16] text-xs uppercase tracking-wider shadow-sm cursor-pointer"
            >
              {mobileOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden mx-4 mt-1 p-4 rounded-2xl backdrop-blur-xl bg-[#FBF7F0]/95 border border-[#C9A24D]/45 text-[#2C1E16] shadow-xl">
            <div className="grid grid-cols-2 gap-2">
              {TOP_NAV_ITEMS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className="px-3 py-2.5 rounded-xl text-left text-xs uppercase tracking-[0.16em] bg-[#F4EAD9]/70 hover:bg-[#C9A24D]/25 transition cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-[#C9A24D]/25 flex items-center justify-between">
              <span className="text-xs text-[#5C4537]">Graphics Mode</span>
              <button
                type="button"
                onClick={onToggleQuality}
                className="px-3 py-1 rounded-full border border-[#C9A24D]/50 text-xs uppercase tracking-wider cursor-pointer"
              >
                {highQuality ? 'HD Reflections' : 'Eco Mode'}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Right-side Vertical Section Navigation Indicator */}
      <aside
        aria-label="Scene navigation dots"
        className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 hidden md:flex flex-col items-end gap-3"
      >
        {WORLD_SECTIONS.map((sec) => {
          const isActive = sec.id === activeSection;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => onNavigateSection(sec.id)}
              className="group flex items-center gap-2.5 cursor-pointer"
            >
              <span
                className={`text-[10px] uppercase tracking-[0.2em] px-2.5 py-1 rounded-full backdrop-blur-md transition-all duration-300 ${
                  isActive
                    ? 'opacity-100 bg-[#FBF7F0]/90 text-[#5B121D] border border-[#C9A24D]/60 shadow-sm'
                    : 'opacity-0 group-hover:opacity-100 bg-[#FBF7F0]/75 text-[#2C1E16]'
                }`}
              >
                {sec.title}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 border ${
                  isActive
                    ? 'w-3.5 h-3.5 bg-[#C9A24D] border-[#FFF7E8] shadow-[0_0_10px_rgba(201,162,77,0.85)]'
                    : 'w-2 h-2 bg-[#FBF7F0]/60 border-[#C9A24D]/70 group-hover:scale-125'
                }`}
              />
            </button>
          );
        })}
      </aside>
    </>
  );
}
