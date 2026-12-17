import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WORLD_SECTIONS } from '../assets/weddingData';

gsap.registerPlugin(ScrollTrigger);

/**
 * Registers the master GSAP ScrollTrigger binding the page scroll container
 * to normalized world progress [0..1] and active chapter state.
 */
export function initWorldScrollTimeline({ triggerEl, scrollProxy, onSectionChange, onProgressUpdate }) {
  if (!triggerEl) return () => {};

  const ctx = gsap.context(() => {
    ScrollTrigger.create({
      trigger: triggerEl,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1.15,
      onUpdate: (self) => {
        const p = self.progress;
        scrollProxy.progress = p;
        if (onProgressUpdate) onProgressUpdate(p);

        const active =
          WORLD_SECTIONS.find((sec) => p >= sec.progressStart && p <= sec.progressEnd) ||
          WORLD_SECTIONS[WORLD_SECTIONS.length - 1];
        if (onSectionChange && active) {
          onSectionChange(active.id);
        }
      },
    });
  }, triggerEl);

  return () => ctx.revert();
}

/**
 * Computes the target document scrollY pixel position for a given section ID.
 */
export function getSectionScrollPosition(sectionId, containerEl) {
  const sec = WORLD_SECTIONS.find((s) => s.id === sectionId);
  if (!sec || !containerEl) return 0;

  const midProgress =
    sectionId === 'home'
      ? 0
      : sectionId === 'rsvp'
        ? 0.985
        : (sec.progressStart + sec.progressEnd) * 0.5;

  const maxScroll = Math.max(containerEl.scrollHeight - window.innerHeight, 1);
  return midProgress * maxScroll;
}
