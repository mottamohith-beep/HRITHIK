import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import {
  EVENT_CARDS,
  ROYAL_WEDDING_DETAILS,
  WEDDING_VIDEOS,
} from '../../assets/weddingVideos';
import { SmartVideo } from './SmartVideo';
import { WeddingCountdown } from '../Countdown/WeddingCountdown';
import { VideoGallery } from '../Gallery/VideoGallery';
import { InlineRSVPForm } from '../RSVP/InlineRSVPForm';

gsap.registerPlugin(ScrollTrigger);

export function InteractiveVideoWorld({
  isMobile,
  audioEnabled,
  onToggleAudio,
  onSwitchTo3D,
  rsvpStatus,
  onSubmitRSVP,
  scrollToElement,
}) {
  const dayNightSectionRef = useRef(null);
  const dayNightVideoRef = useRef(null);
  const doorsSectionRef = useRef(null);
  const doorsVideoRef = useRef(null);

  const [dayNightProgress, setDayNightProgress] = useState(0);
  const [doorsProgress, setDoorsProgress] = useState(0);
  const [inviteCardReady, setInviteCardReady] = useState(false);
  const [activeEventIdx, setActiveEventIdx] = useState(0);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const enableScrub = !isMobile && !prefersReducedMotion;

  // GSAP ScrollTrigger scrubbing for Day-to-Night and The Doors on desktop
  useEffect(() => {
    if (!enableScrub) return;

    const ctx = gsap.context(() => {
      if (dayNightSectionRef.current && dayNightVideoRef.current) {
        const video = dayNightVideoRef.current;
        video.pause();
        ScrollTrigger.create({
          trigger: dayNightSectionRef.current,
          start: 'top top',
          end: '+=170%',
          pin: true,
          scrub: 0.5,
          onUpdate: (self) => {
            setDayNightProgress(self.progress);
            if (video.duration && Number.isFinite(video.duration)) {
              video.currentTime = Math.min(
                video.duration - 0.05,
                Math.max(0, self.progress * video.duration)
              );
            }
          },
        });
      }

      if (doorsSectionRef.current && doorsVideoRef.current) {
        const video = doorsVideoRef.current;
        video.pause();
        ScrollTrigger.create({
          trigger: doorsSectionRef.current,
          start: 'top top',
          end: '+=155%',
          pin: true,
          scrub: 0.5,
          onUpdate: (self) => {
            setDoorsProgress(self.progress);
            if (video.duration && Number.isFinite(video.duration)) {
              video.currentTime = Math.min(
                video.duration - 0.05,
                Math.max(0, self.progress * video.duration)
              );
            }
          },
        });
      }
    });

    return () => ctx.revert();
  }, [enableScrub]);

  // Dynamic Day-to-Night narrative line
  const dayNightStage =
    dayNightProgress < 0.38
      ? {
          eyebrow: 'Afternoon Reflections',
          heading: 'Sunlight Shimmering Over Lake Pichola',
          caption: 'The floating cream marble palace rests quietly over sunlit sacred waters.',
        }
      : dayNightProgress < 0.74
        ? {
            eyebrow: 'Golden Dusk & Crescent Moon',
            heading: 'As Twilight Softens the Horizon',
            caption: 'Rose-gold clouds drift past the rising crescent moon while evening falls.',
          }
        : {
            eyebrow: 'Starlit Illumination',
            heading: 'The Palace Awakens in Warm Gold',
            caption: 'A thousand palace lamps reflect across dark obsidian mirror waters.',
          };

  return (
    <div className="relative w-full bg-[#1C0B0E] text-[#FBF7F0]">
      {/* Fixed Minimal Royal Navbar */}
      <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 py-3.5">
        <div className="mx-auto max-w-7xl flex items-center justify-between px-4 sm:px-6 py-2.5 rounded-full backdrop-blur-xl bg-[#2A0B12]/72 border border-[#DFBA67]/40 shadow-xl">
          <button
            type="button"
            onClick={() => scrollToElement('hero')}
            className="flex items-center gap-2.5 text-left cursor-pointer"
          >
            <span className="font-serif-luxury text-xl font-semibold tracking-widest text-[#E7C878]">
              {ROYAL_WEDDING_DETAILS.initials}
            </span>
            <span className="hidden sm:inline text-[11px] uppercase tracking-[0.22em] text-[#F4EAD9]/85">
              {ROYAL_WEDDING_DETAILS.dateLabel}
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-1">
            {[
              { label: 'Home', id: 'hero' },
              { label: 'Invitation', id: 'invitation' },
              { label: 'Events', id: 'events' },
              { label: 'Couple', id: 'couple' },
              { label: 'Gallery', id: 'gallery' },
              { label: 'Venue', id: 'venue' },
              { label: 'RSVP', id: 'rsvp' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToElement(item.id)}
                className="px-3.5 py-1.5 rounded-full text-xs uppercase tracking-[0.16em] text-[#FBF7F0]/90 hover:bg-[#DFBA67]/20 hover:text-[#F5DC93] transition cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleAudio}
              className="px-3.5 py-1.5 rounded-full border border-[#DFBA67]/45 bg-[#3B1018]/70 text-[11px] uppercase tracking-[0.16em] text-[#FBF7F0] hover:bg-[#5B121D] transition cursor-pointer"
            >
              {audioEnabled ? 'Sound On' : 'Sound Off'}
            </button>
            <button
              type="button"
              onClick={onSwitchTo3D}
              className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#C9A24D] to-[#E5C675] text-[#24120C] text-[11px] font-semibold uppercase tracking-[0.15em] hover:brightness-110 transition cursor-pointer"
            >
              3D World
            </button>
          </div>
        </div>
      </header>

      {/* SECTION 1: HERO – FLOATING PALACE CINEMATIC VIDEO */}
      <section id="hero" className="relative h-screen w-full overflow-hidden">
        <SmartVideo
          src={WEDDING_VIDEOS.heroPalace.src}
          preload="auto"
          loop
          autoPlayInView
          className="scale-[1.01]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1A0D10]/55 via-[#1A0D10]/18 to-[#1C0B0E]/85" />

        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 pt-12">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="text-xs uppercase tracking-[0.38em] text-[#F5DC93] bg-[#2C0B12]/60 backdrop-blur-md px-5 py-1.5 rounded-full border border-[#DFBA67]/45 mb-4"
          >
            Shubh Vivah · {ROYAL_WEDDING_DETAILS.dateLabel}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="font-serif-luxury text-5xl sm:text-7xl md:text-8xl font-semibold tracking-tight text-[#FFF8EC] drop-shadow-[0_6px_28px_rgba(0,0,0,0.55)]"
          >
            {ROYAL_WEDDING_DETAILS.groomShort}{' '}
            <span className="text-[#E7C878] italic font-normal">&amp;</span>{' '}
            {ROYAL_WEDDING_DETAILS.brideShort}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.48 }}
            className="mt-4 max-w-xl text-sm sm:text-base text-[#F4EAD9] bg-[#260A10]/55 backdrop-blur-md px-6 py-2.5 rounded-2xl border border-[#DFBA67]/30"
          >
            Together with their families, joyfully invite you to a floating celebration above{' '}
            {ROYAL_WEDDING_DETAILS.venueAddress}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.64 }}
            className="mt-7 flex flex-wrap items-center justify-center gap-3"
          >
            <button
              type="button"
              onClick={() => scrollToElement('intro-countdown')}
              className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#C9A24D] via-[#E7C878] to-[#C9A24D] text-[#28130D] text-xs font-semibold uppercase tracking-[0.24em] shadow-xl hover:brightness-110 transition cursor-pointer"
            >
              Enter Wedding ↓
            </button>
            <button
              type="button"
              onClick={() => scrollToElement('rsvp')}
              className="px-7 py-3.5 rounded-full bg-[#3A0911]/80 border border-[#DFBA67]/65 text-[#FBF7F0] text-xs uppercase tracking-[0.22em] backdrop-blur-md hover:bg-[#5B121D] transition cursor-pointer"
            >
              RSVP Now
            </button>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
          <div className="w-6 h-10 rounded-full border-2 border-[#E7C878] bg-[#2A0B12]/50 backdrop-blur-sm flex justify-center pt-2">
            <span className="w-1 h-2 rounded-full bg-[#FBF7F0] animate-scroll-wheel" />
          </div>
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#F5DC93]">
            Scroll to Enter
          </span>
        </div>
      </section>

      {/* SECTION 1.5: WEDDING INTRODUCTION & LIVE COUNTDOWN */}
      <section
        id="intro-countdown"
        className="relative z-10 bg-[#FBF7F0] text-[#2C1E16] py-20 sm:py-28 px-4 sm:px-8 border-y border-[#C9A24D]/35"
      >
        <div className="mx-auto max-w-4xl text-center space-y-6 mb-14">
          <p className="text-xs uppercase tracking-[0.34em] text-[#8F6822]">
            With Blessings &amp; Eternal Joy
          </p>
          <h2 className="font-serif-luxury text-4xl sm:text-6xl font-semibold text-[#4A0D17]">
            {ROYAL_WEDDING_DETAILS.groom} &amp; {ROYAL_WEDDING_DETAILS.bride}
          </h2>
          <p className="text-sm sm:text-base text-[#5C4537] max-w-2xl mx-auto leading-relaxed">
            {ROYAL_WEDDING_DETAILS.story}
          </p>
        </div>

        <WeddingCountdown
          targetISO={ROYAL_WEDDING_DETAILS.weddingDateISO}
          weddingDateLabel={`${ROYAL_WEDDING_DETAILS.ceremonyDate} · ${ROYAL_WEDDING_DETAILS.ceremonyTime}`}
        />
      </section>

      {/* SECTION 2: DAY TO NIGHT TRANSFORMATION (PINNED + SCRUBBED ON DESKTOP) */}
      <section
        ref={dayNightSectionRef}
        id="day-to-night"
        className="relative h-screen w-full overflow-hidden bg-[#13080A]"
      >
        <SmartVideo
          ref={dayNightVideoRef}
          src={WEDDING_VIDEOS.dayToNight.src}
          scrubControlled={enableScrub}
          loop={!enableScrub}
          autoPlayInView={!enableScrub}
          preload="auto"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#18080C]/85 via-transparent to-[#18080C]/65" />

        <div className="pointer-events-none absolute inset-x-0 bottom-12 sm:bottom-16 z-10 px-6 flex flex-col items-center text-center">
          <div className="max-w-xl rounded-3xl bg-[#240910]/70 backdrop-blur-xl border border-[#DFBA67]/45 px-6 py-5 shadow-2xl">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#E7C878] mb-1">
              {dayNightStage.eyebrow}
            </p>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl font-semibold text-[#FFF8EC]">
              {dayNightStage.heading}
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-[#EADCC6]">{dayNightStage.caption}</p>
            {enableScrub && (
              <div className="mt-3 h-1 w-full rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#E7C878] to-[#FFF4D1]"
                  style={{ width: `${Math.round(dayNightProgress * 100)}%` }}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 3: THE PALACE DOORS OPENING (PINNED + SCRUBBED ON DESKTOP) */}
      <section
        ref={doorsSectionRef}
        id="doors"
        className="relative h-screen w-full overflow-hidden bg-[#18080C]"
      >
        <SmartVideo
          ref={doorsVideoRef}
          src={WEDDING_VIDEOS.doors.src}
          scrubControlled={enableScrub}
          loop={!enableScrub}
          autoPlayInView={!enableScrub}
          preload="auto"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#24080E]/85 via-transparent to-[#24080E]/55" />

        {/* Cross-fade golden veil when doors open fully */}
        {enableScrub && doorsProgress > 0.84 && (
          <div
            className="pointer-events-none absolute inset-0 bg-[#320911] transition-opacity duration-200"
            style={{ opacity: Math.min(1, (doorsProgress - 0.84) / 0.16) * 0.72 }}
          />
        )}

        <div className="pointer-events-none absolute inset-x-0 bottom-12 sm:bottom-16 z-10 px-6 flex justify-center text-center">
          <div className="max-w-lg rounded-3xl bg-[#2A0911]/72 backdrop-blur-xl border border-[#DFBA67]/45 px-6 py-4 shadow-2xl">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#E7C878]">
              Royal Welcome
            </p>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl font-semibold text-[#FFF8EC]">
              The Palace Doors Open For You
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[#EADCC6]">
              {enableScrub
                ? 'Continue scrolling to step inside the golden court.'
                : 'Step inside our candlelit celebration hall.'}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: INVITATION REVEAL WITH REAL HTML TEXT OVER CARD */}
      <section
        id="invitation"
        className="relative h-screen w-full overflow-hidden bg-[#2D080F]"
      >
        <SmartVideo
          src={WEDDING_VIDEOS.invitation.src}
          loop
          autoPlayInView
          preload="metadata"
          onTimeProgress={(_, sec) => {
            if (sec >= 1.35 && !inviteCardReady) setInviteCardReady(true);
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#24070D]/40 via-transparent to-[#24070D]/70" />

        {/* Real HTML Typography centered cleanly inside the video card's gold borders */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: inviteCardReady ? 1 : 0.92, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 z-10 flex items-center justify-center p-4 pointer-events-none"
        >
          <div className="w-[235px] sm:w-[270px] md:w-[300px] rounded-2xl px-4 py-7 text-center bg-[radial-gradient(ellipse_at_center,#4E1019_64%,rgba(78,16,25,0.92)_85%,transparent_100%)] shadow-[0_0_32px_rgba(78,16,25,0.95)]">
            <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.28em] text-[#E8CA7E] mb-1.5">
              Cordially Invite You
            </p>
            <h2 className="font-serif-luxury text-2xl sm:text-3xl font-semibold text-[#F8E2A6] leading-tight">
              {ROYAL_WEDDING_DETAILS.groomShort}
              <span className="block text-lg sm:text-xl italic text-[#DFBA67] my-0.5">&amp;</span>
              {ROYAL_WEDDING_DETAILS.brideShort}
            </h2>

            <div className="my-3 mx-auto w-20 h-[1px] bg-[#DFBA67]/70" />

            <p className="text-xs sm:text-sm font-semibold text-[#FFF7EA]">
              {ROYAL_WEDDING_DETAILS.ceremonyDate}
            </p>
            <p className="text-[11px] sm:text-xs text-[#E8CA7E] mt-0.5">
              {ROYAL_WEDDING_DETAILS.ceremonyTime}
            </p>

            <p className="mt-3 text-[11px] sm:text-xs font-serif-luxury text-[#F7EAD2] leading-snug">
              {ROYAL_WEDDING_DETAILS.venueName}
              <span className="block opacity-85">{ROYAL_WEDDING_DETAILS.venueAddress}</span>
            </p>

            <div className="mt-4 pointer-events-auto">
              <button
                type="button"
                onClick={() => scrollToElement('rsvp')}
                className="px-4 py-1.5 rounded-full bg-gradient-to-r from-[#C9A24D] to-[#E7C878] text-[#2B120C] text-[10px] font-semibold uppercase tracking-[0.2em] shadow-md hover:brightness-110 transition cursor-pointer"
              >
                RSVP Below
              </button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* SECTION 5: WEDDING EVENTS – FULL-SCREEN PANELS + STICKY DOTS */}
      <section id="events" className="relative bg-[#1B090C]">
        {/* Sticky right-side event indicator */}
        <div className="sticky top-24 z-30 flex justify-end px-4 sm:px-8 pointer-events-none h-0">
          <div className="pointer-events-auto flex items-center gap-2 px-3.5 py-2 rounded-full backdrop-blur-xl bg-[#2A0B12]/78 border border-[#DFBA67]/45 shadow-lg">
            {EVENT_CARDS.map((ev, idx) => (
              <button
                key={ev.id}
                type="button"
                onClick={() => scrollToElement(`event-${ev.id}`)}
                className={`px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wider transition cursor-pointer ${
                  activeEventIdx === idx
                    ? 'bg-[#DFBA67] text-[#2A0B12] font-semibold'
                    : 'text-[#F4EAD9]/80 hover:text-white'
                }`}
              >
                {ev.name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {EVENT_CARDS.map((ev, idx) => (
          <motion.div
            key={ev.id}
            id={`event-${ev.id}`}
            onViewportEnter={() => setActiveEventIdx(idx)}
            viewport={{ amount: 0.45 }}
            className="relative h-screen w-full overflow-hidden border-t border-[#DFBA67]/20"
          >
            <SmartVideo src={ev.video} loop autoPlayInView preload="metadata" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#19080B]/88 via-[#19080B]/20 to-[#19080B]/55" />

            <div className="absolute inset-x-0 bottom-10 sm:bottom-14 z-10 px-4 sm:px-10">
              <div className="mx-auto max-w-6xl flex flex-col md:flex-row md:items-end justify-between gap-6">
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.65 }}
                  className="max-w-xl rounded-3xl bg-[#27090F]/78 backdrop-blur-xl border border-[#DFBA67]/50 p-6 sm:p-8 shadow-2xl"
                >
                  <p className="text-[11px] uppercase tracking-[0.3em] text-[#E7C878]">
                    Event 0{idx + 1} · {ev.date}
                  </p>
                  <h2 className="font-serif-luxury text-3xl sm:text-5xl font-semibold text-[#FFF8EC] mt-1">
                    {ev.name}
                  </h2>
                  <p className="mt-2 text-xs sm:text-sm text-[#EADCC6] leading-relaxed">
                    {ev.description}
                  </p>
                  <div className="mt-4 pt-4 border-t border-[#DFBA67]/25 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#F5E4BF]">
                    <div>
                      <strong className="text-[#E7C878]">Time:</strong> {ev.time}
                    </div>
                    <div>
                      <strong className="text-[#E7C878]">Venue:</strong> {ev.venue}
                    </div>
                    <div className="sm:col-span-2">
                      <strong className="text-[#E7C878]">Dress Code:</strong> {ev.attire}
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* SECTION 6: COUPLE SECTION – BRIDE & GROOM PROFILES OVER COUPLE VIDEO */}
      <section id="couple" className="relative min-h-screen w-full overflow-hidden bg-[#1D090D]">
        <div className="absolute inset-0">
          <SmartVideo src={WEDDING_VIDEOS.couple.src} loop autoPlayInView preload="metadata" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1D090D]/75 via-[#1D090D]/45 to-[#1D090D]/90" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-8 py-24 sm:py-32 flex flex-col justify-between min-h-screen">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs uppercase tracking-[0.34em] text-[#E7C878] mb-2">
              Two Souls, One Sacred Bond
            </p>
            <h2 className="font-serif-luxury text-4xl sm:text-6xl font-semibold text-[#FFF8EC]">
              Meet The Bride &amp; Groom
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65 }}
              className="rounded-3xl bg-[#2B0A11]/75 backdrop-blur-xl border border-[#DFBA67]/45 p-7 shadow-2xl"
            >
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#E7C878]">The Bride</p>
              <h3 className="font-serif-luxury text-3xl font-semibold text-[#FFF8EC] mt-1">
                {ROYAL_WEDDING_DETAILS.bride}
              </h3>
              <p className="mt-2 text-sm text-[#EADCC6] leading-relaxed">
                Architect and classical dance enthusiast who finds magic in heritage courtyards,
                handwritten letters, and quiet golden-hour conversations.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65 }}
              className="rounded-3xl bg-[#2B0A11]/75 backdrop-blur-xl border border-[#DFBA67]/45 p-7 shadow-2xl"
            >
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#E7C878]">The Groom</p>
              <h3 className="font-serif-luxury text-3xl font-semibold text-[#FFF8EC] mt-1">
                {ROYAL_WEDDING_DETAILS.groom}
              </h3>
              <p className="mt-2 text-sm text-[#EADCC6] leading-relaxed">
                Design technologist and connoisseur of classical music who believes the finest
                journeys are the ones shared with warmth, laughter, and family.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 7: PHOTO & VIDEO GALLERY WITH LIGHTBOX */}
      <VideoGallery />

      {/* SECTION 8: VENUE, GOOGLE MAPS & RSVP */}
      <section
        id="venue"
        className="relative z-10 bg-gradient-to-b from-[#FBF7F0] to-[#EFE1C8] text-[#2C1E16] py-20 sm:py-28 px-4 sm:px-8 border-t border-[#C9A24D]/35"
      >
        <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            <p className="text-xs uppercase tracking-[0.32em] text-[#8F6822]">
              Destination &amp; Directions
            </p>
            <h2 className="font-serif-luxury text-4xl sm:text-5xl font-semibold text-[#4A0D17]">
              {ROYAL_WEDDING_DETAILS.venueName}
            </h2>
            <p className="text-sm sm:text-base text-[#5C4537]">
              {ROYAL_WEDDING_DETAILS.venueAddress}
            </p>

            <div className="rounded-2xl bg-white/80 border border-[#C9A24D]/45 p-5 space-y-2 text-xs sm:text-sm text-[#4B3629] shadow-sm">
              <p>
                <strong>Main Ceremony:</strong> {ROYAL_WEDDING_DETAILS.ceremonyDate} ·{' '}
                {ROYAL_WEDDING_DETAILS.ceremonyTime}
              </p>
              <p>
                <strong>Boat Jetty Transfers:</strong> Private royal boats depart from Bansi Ghat
                Jetty starting 1 hour prior to each ceremony.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={ROYAL_WEDDING_DETAILS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full bg-[#5B121D] text-[#FBF7F0] text-xs font-semibold uppercase tracking-[0.2em] shadow-md hover:brightness-110 transition"
              >
                Get Directions →
              </a>
              <button
                type="button"
                onClick={() => scrollToElement('rsvp')}
                className="px-6 py-3 rounded-full border border-[#C9A24D] text-[#3A1E14] text-xs font-medium uppercase tracking-[0.2em] hover:bg-white transition cursor-pointer"
              >
                Proceed to RSVP
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border-2 border-[#C9A24D]/60 shadow-xl bg-[#E8D5B5] aspect-[16/11]">
            <iframe
              title="Lake Pichola Udaipur Wedding Venue Map"
              src={ROYAL_WEDDING_DETAILS.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0"
            />
          </div>
        </div>
      </section>

      {/* CLOSING RSVP SECTION */}
      <section
        id="rsvp"
        className="relative z-10 bg-gradient-to-b from-[#3A0911] via-[#26060B] to-[#170407] py-20 sm:py-28 px-4 sm:px-8"
      >
        <div className="mx-auto max-w-4xl text-center mb-10">
          <p className="text-xs uppercase tracking-[0.34em] text-[#E7C878] mb-2">
            Join Us Under The Stars
          </p>
          <h2 className="font-serif-luxury text-4xl sm:text-5xl font-semibold text-[#FFF8EC]">
            We Would Love To Celebrate With You
          </h2>
        </div>

        <InlineRSVPForm rsvpStatus={rsvpStatus} onSubmitRSVP={onSubmitRSVP} />

        <footer className="mt-16 text-center text-xs text-[#DFBA67]/75 tracking-[0.2em] uppercase">
          {ROYAL_WEDDING_DETAILS.groomShort} &amp; {ROYAL_WEDDING_DETAILS.brideShort} ·{' '}
          {ROYAL_WEDDING_DETAILS.dateLabel} · Udaipur
        </footer>
      </section>
    </div>
  );
}
