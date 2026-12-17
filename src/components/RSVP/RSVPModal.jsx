import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { WEDDING_INFO, WORLD_SECTIONS } from '../../assets/weddingData';
import { REFERENCE_VIDEO_CONFIG } from '../../assets/referencePlaceholder';

export function RSVPModal({
  mode, // 'rsvp' | 'decline' | 'details' | null
  onClose,
  rsvpStatus,
  onSubmitRSVP,
  onJumpToSection,
}) {
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestCount, setGuestCount] = useState(2);
  const [events, setEvents] = useState({
    mehendi: true,
    haldi: true,
    wedding: true,
  });
  const [message, setMessage] = useState('');

  const eventSections = WORLD_SECTIONS.filter((s) => s.eventDetails);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmitRSVP({
      status: mode === 'decline' ? 'declined' : 'attending',
      guestName: guestName.trim() || 'Honoured Guest',
      guestEmail: guestEmail.trim(),
      guestCount: mode === 'decline' ? 0 : guestCount,
      events,
      message,
    });
  };

  return (
    <AnimatePresence>
      {mode && (
        <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A0D10]/70 backdrop-blur-md p-4 overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          transition={{ duration: 0.35 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-xl rounded-3xl bg-[#FBF7F0] border-2 border-[#C9A24D] shadow-2xl overflow-hidden text-[#2C1E16]"
        >
          {/* Maroon & Gold Header Banner */}
          <div className="bg-gradient-to-r from-[#4A0D17] via-[#661422] to-[#4A0D17] px-6 py-5 text-[#FBF7F0] flex items-center justify-between border-b border-[#C9A24D]/60">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#E7C878]">
                {WEDDING_INFO.coupleNames}
              </p>
              <h2 className="font-serif-luxury text-2xl sm:text-3xl font-semibold">
                {mode === 'details'
                  ? 'Ceremony Schedule & Details'
                  : mode === 'decline'
                    ? 'Send Warm Blessings'
                    : 'Confirm Your Attendance'}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="h-9 w-9 rounded-full border border-[#E7C878]/50 flex items-center justify-center text-sm hover:bg-white/10 transition cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="p-6 max-h-[75vh] overflow-y-auto">
            {mode === 'details' ? (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-[#F4EAD9]/75 border border-[#C9A24D]/40">
                  <p className="text-xs uppercase tracking-[0.22em] text-[#8F6822] mb-1">
                    Venue &amp; Dates
                  </p>
                  <p className="font-serif-luxury text-xl font-semibold">
                    {WEDDING_INFO.venueName}
                  </p>
                  <p className="text-sm text-[#5C4537]">
                    {WEDDING_INFO.venueCity} · {WEDDING_INFO.dateRange}
                  </p>
                </div>

                {eventSections.map((sec) => (
                  <div
                    key={sec.id}
                    className="p-4 rounded-2xl bg-white/80 border border-[#C9A24D]/35 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <h3 className="font-serif-luxury text-xl font-semibold text-[#5B121D]">
                        {sec.title}
                      </h3>
                      <p className="text-xs font-medium text-[#8F6822] mt-0.5">
                        {sec.eventDetails.date} · {sec.eventDetails.time}
                      </p>
                      <p className="text-xs text-[#5C4537] mt-1">
                        <strong>Attire:</strong> {sec.eventDetails.attire}
                      </p>
                      <p className="text-xs text-[#5C4537]">
                        <strong>Highlights:</strong> {sec.eventDetails.highlights}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onJumpToSection(sec.id);
                      }}
                      className="shrink-0 px-4 py-2 rounded-full border border-[#C9A24D] text-[11px] uppercase tracking-wider text-[#3A1E14] hover:bg-[#C9A24D]/20 transition cursor-pointer"
                    >
                      Fly to Stage →
                    </button>
                  </div>
                ))}

                {!REFERENCE_VIDEO_CONFIG.available && (
                  <p className="text-[11px] text-[#7B6150] bg-[#F4EAD9]/60 p-3 rounded-xl border border-[#C9A24D]/25">
                    Note: Reference video asset slot ready at{' '}
                    <code>public/reference/reference.mp4</code>.
                  </p>
                )}
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {rsvpStatus && (
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs">
                    Current saved response: <strong>{rsvpStatus.toUpperCase()}</strong>. You may
                    update it below anytime.
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#5C4537] mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="e.g., Kabir & Meera Malhotra"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#C9A24D]/50 bg-white text-sm focus:outline-none focus:border-[#5B121D]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#5C4537] mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      placeholder="guest@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#C9A24D]/50 bg-white text-sm focus:outline-none focus:border-[#5B121D]"
                    />
                  </div>
                </div>

                {mode !== 'decline' && (
                  <>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#5C4537] mb-1">
                        Number of Guests
                      </label>
                      <select
                        value={guestCount}
                        onChange={(e) => setGuestCount(Number(e.target.value))}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#C9A24D]/50 bg-white text-sm focus:outline-none focus:border-[#5B121D]"
                      >
                        {[1, 2, 3, 4, 5, 6].map((n) => (
                          <option key={n} value={n}>
                            {n} {n === 1 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <span className="block text-xs uppercase tracking-wider text-[#5C4537] mb-2">
                        Ceremonies Attending
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { key: 'mehendi', label: 'Mehendi' },
                          { key: 'haldi', label: 'Haldi' },
                          { key: 'wedding', label: 'Wedding' },
                        ].map((ev) => (
                          <label
                            key={ev.key}
                            className={`flex items-center justify-center gap-2 px-3 py-2 rounded-xl border text-xs cursor-pointer transition ${
                              events[ev.key]
                                ? 'bg-[#5B121D] text-[#FBF7F0] border-[#5B121D]'
                                : 'bg-white text-[#5C4537] border-[#C9A24D]/40'
                            }`}
                          >
                            <input
                              type="checkbox"
                              className="sr-only"
                              checked={events[ev.key]}
                              onChange={(e) =>
                                setEvents((prev) => ({
                                  ...prev,
                                  [ev.key]: e.target.checked,
                                }))
                              }
                            />
                            {ev.label}
                          </label>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#5C4537] mb-1">
                    Blessings or Dietary Notes
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your blessings or arrival preferences..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#C9A24D]/50 bg-white text-sm focus:outline-none focus:border-[#5B121D]"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-2.5 rounded-full border border-[#C9A24D]/50 text-xs uppercase tracking-wider text-[#5C4537] hover:bg-[#F4EAD9] transition cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#5B121D] to-[#7D1A29] text-[#FBF7F0] text-xs font-semibold uppercase tracking-[0.18em] shadow-md hover:brightness-110 transition cursor-pointer"
                  >
                    {mode === 'decline' ? 'Send Regrets' : 'Confirm Attendance'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </motion.div>
      )}
    </AnimatePresence>
  );
}
