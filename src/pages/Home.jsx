import React, { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Lenis from 'lenis';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WORLD_SECTIONS } from '../assets/weddingData';
import { ambientAudio } from '../assets/audio/ambientAudio';
import { getSectionScrollPosition, initWorldScrollTimeline } from '../animations/scrollAnimations';
import { LoadingScreen } from '../components/LoadingScreen/LoadingScreen';
import { Navigation } from '../components/Navigation/Navigation';
import { ScrollProgress } from '../components/ScrollProgress/ScrollProgress';
import { SceneOverlays } from '../components/Overlay/SceneOverlays';
import { RSVPModal } from '../components/RSVP/RSVPModal';
import { FallbackInvitation, SceneErrorBoundary } from '../components/ErrorBoundary';
import { GoldSparkles } from '../components/Polish/GoldSparkles';
import { InteractiveVideoWorld } from '../components/Video/InteractiveVideoWorld';

const LazyWorldCanvas = lazy(() =>
  import('../scenes/WorldCanvas').then((m) => ({ default: m.WorldCanvas }))
);

function detectWebGLSupport() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export function Home() {
  const scrollContainerRef = useRef(null);
  const lenisRef = useRef(null);
  const scrollProxy = useMemo(() => ({ progress: 0 }), []);

  // Default to the real Google Flow 8-video experience; users can toggle 3D World mode anytime
  const [experienceMode, setExperienceMode] = useState('video'); // 'video' | '3d'
  const [introVisible, setIntroVisible] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [highQuality, setHighQuality] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );
  const [webglAvailable, setWebglAvailable] = useState(() => detectWebGLSupport());
  const [modalMode, setModalMode] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const [rsvpStatus, setRsvpStatus] = useState(() => {
    try {
      const saved = localStorage.getItem('wedding_rsvp_v1');
      return saved ? JSON.parse(saved).status : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    let cleanupTimeline = () => { };
    if (experienceMode === '3d') {
      cleanupTimeline = initWorldScrollTimeline({
        triggerEl: scrollContainerRef.current,
        scrollProxy,
        onSectionChange: (secId) => setActiveSection(secId),
        onProgressUpdate: (p) => setScrollProgress(p),
      });
    }

    return () => {
      cancelAnimationFrame(rafId);
      cleanupTimeline();
      lenis.destroy();
      ambientAudio.stop();
    };
  }, [scrollProxy, experienceMode]);

  const scrollToElement = useCallback((elementId) => {
    const el = document.getElementById(elementId);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 1.5 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const scrollToSection = useCallback((sectionId) => {
    const y = getSectionScrollPosition(sectionId, scrollContainerRef.current);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(y, { duration: 1.8 });
    } else {
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }, []);

  const handleEnterExperience = useCallback((withSound) => {
    setIntroVisible(false);
    if (withSound) {
      const started = ambientAudio.start();
      setAudioEnabled(started);
    }
  }, []);

  const handleSkipIntro = useCallback(() => {
    setIntroVisible(false);
    setTimeout(() => {
      if (experienceMode === 'video') {
        scrollToElement('invitation');
      } else {
        scrollToSection('rsvp');
      }
    }, 180);
  }, [experienceMode, scrollToElement, scrollToSection]);

  const handleToggleAudio = useCallback(() => {
    const playing = ambientAudio.toggle();
    setAudioEnabled(playing);
  }, []);

  const handleSubmitRSVP = useCallback((payload) => {
    try {
      localStorage.setItem('wedding_rsvp_v1', JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
    setRsvpStatus(payload.status);
    setModalMode(null);
    setToastMessage(
      payload.status === 'attending'
        ? `Thank you, ${payload.guestName}! Your attendance is recorded.`
        : `Thank you, ${payload.guestName}. Your warm wishes have been saved.`
    );
    setTimeout(() => setToastMessage(''), 4200);
  }, []);

  const isNight = scrollProgress > 0.56;

  return (
    <main className="relative w-full">
      <LoadingScreen
        visible={introVisible}
        onEnter={handleEnterExperience}
        onSkip={handleSkipIntro}
      />

      <GoldSparkles count={isMobile ? 20 : 38} />

      {experienceMode === 'video' ? (
        <InteractiveVideoWorld
          isMobile={isMobile}
          audioEnabled={audioEnabled}
          onToggleAudio={handleToggleAudio}
          onSwitchTo3D={() => {
            window.scrollTo(0, 0);
            setExperienceMode('3d');
          }}
          rsvpStatus={rsvpStatus}
          onSubmitRSVP={handleSubmitRSVP}
          scrollToElement={scrollToElement}
        />
      ) : (
        <>
          <Navigation
            activeSection={activeSection}
            isNight={isNight}
            audioEnabled={audioEnabled}
            onToggleAudio={handleToggleAudio}
            highQuality={highQuality}
            onToggleQuality={() => setHighQuality((q) => !q)}
            onNavigateSection={scrollToSection}
            onOpenEventsModal={() => setModalMode('details')}
          />

          <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
            <button
              type="button"
              onClick={() => {
                window.scrollTo(0, 0);
                setExperienceMode('video');
              }}
              className="px-4 py-2 rounded-full bg-[#4A0D17]/90 border border-[#DFBA67] text-[#FBF7F0] text-xs uppercase tracking-[0.18em] shadow-xl hover:bg-[#691423] transition cursor-pointer"
            >
              ← Back to Video Journey
            </button>
          </div>

          <ScrollProgress progress={scrollProgress} activeSection={activeSection} />

          {webglAvailable ? (
            <SceneErrorBoundary
              fallback={
                <FallbackInvitation onOpenModal={setModalMode} rsvpStatus={rsvpStatus} />
              }
            >
              <Suspense
                fallback={
                  <div className="fixed inset-0 flex items-center justify-center bg-[#FBF7F0] text-[#8F6822] text-xs uppercase tracking-[0.3em]">
                    Preparing Floating World...
                  </div>
                }
              >
                <LazyWorldCanvas
                  scrollProxy={scrollProxy}
                  highQuality={highQuality}
                  isMobile={isMobile}
                  onSelectSection={scrollToSection}
                  onConfirmRSVP={() => setModalMode('rsvp')}
                  onDeclineRSVP={() => setModalMode('decline')}
                  onViewDetails={() => setModalMode('details')}
                  rsvpStatus={rsvpStatus}
                  onWebGLError={() => setWebglAvailable(false)}
                />
              </Suspense>
            </SceneErrorBoundary>
          ) : (
            <FallbackInvitation onOpenModal={setModalMode} rsvpStatus={rsvpStatus} />
          )}

          {webglAvailable && (
            <SceneOverlays
              activeSection={activeSection}
              isNight={isNight}
              onEnterJourney={() => scrollToSection('entrance')}
              onNavigateSection={scrollToSection}
              onOpenModal={setModalMode}
              rsvpStatus={rsvpStatus}
              toastMessage={toastMessage}
            />
          )}

          <RSVPModal
            mode={modalMode}
            onClose={() => setModalMode(null)}
            rsvpStatus={rsvpStatus}
            onSubmitRSVP={handleSubmitRSVP}
            onJumpToSection={scrollToSection}
          />

          {webglAvailable && (
            <div
              ref={scrollContainerRef}
              aria-hidden="true"
              className="relative z-10 pointer-events-none"
            >
              {WORLD_SECTIONS.map((sec) => (
                <section key={sec.id} id={sec.id} className="h-[115vh] w-full" />
              ))}
            </div>
          )}
        </>
      )}
    </main>
  );
}
