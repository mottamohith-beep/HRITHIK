import React, { useState } from 'react';
import { ROYAL_WEDDING_DETAILS } from '../../assets/weddingVideos';

export function InlineRSVPForm({ rsvpStatus, onSubmitRSVP }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [guests, setGuests] = useState(2);
  const [attendance, setAttendance] = useState('attending');
  const [events, setEvents] = useState({
    mehendi: true,
    haldi: true,
    wedding: true,
    reception: true,
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedPayload, setSubmittedPayload] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');

    const payload = {
      status: attendance,
      guestName: name.trim(),
      guestEmail: email.trim(),
      guestCount: attendance === 'declined' ? 0 : guests,
      events: attendance === 'declined' ? {} : events,
      message: message.trim(),
      submittedAt: new Date().toISOString(),
    };

    setSubmittedPayload(payload);
    if (onSubmitRSVP) onSubmitRSVP(payload);
  };

  const buildMailtoLink = () => {
    const subject = encodeURIComponent(
      `Wedding RSVP: ${name || 'Guest'} (${attendance === 'attending' ? 'Attending' : 'Unable to Attend'})`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nStatus: ${attendance}\nGuests: ${guests}\nMessage: ${message}`
    );
    return `mailto:?subject=${subject}&body=${body}`;
  };

  return (
    <div className="w-full max-w-2xl mx-auto rounded-3xl bg-[#FBF7F0]/95 border-2 border-[#C9A24D] p-6 sm:p-10 text-[#2C1E16] shadow-2xl">
      <div className="text-center mb-6">
        <p className="text-xs uppercase tracking-[0.3em] text-[#8F6822] mb-1">
          Kindly Reply By November 30, 2026
        </p>
        <h3 className="font-serif-luxury text-3xl sm:text-4xl font-semibold text-[#4A0D17]">
          Confirm Your Presence
        </h3>
        {rsvpStatus && (
          <p className="mt-2 inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-900">
            Saved on this device: {rsvpStatus.toUpperCase()}
          </p>
        )}
      </div>

      {submittedPayload ? (
        <div className="rounded-2xl bg-[#F4EAD9] border border-[#C9A24D]/60 p-6 text-center space-y-3">
          <h4 className="font-serif-luxury text-2xl font-semibold text-[#5B121D]">
            {submittedPayload.status === 'attending'
              ? `We look forward to celebrating with you, ${submittedPayload.guestName}!`
              : `Thank you for your warm wishes, ${submittedPayload.guestName}.`}
          </h4>
          <p className="text-xs text-[#5C4537] leading-relaxed">
            Your RSVP has been recorded locally in your browser. Since no remote RSVP server is
            configured yet, you can also send your response via email directly:
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a
              href={buildMailtoLink()}
              className="px-5 py-2.5 rounded-full bg-[#5B121D] text-[#FBF7F0] text-xs uppercase tracking-wider font-medium hover:brightness-110 transition"
            >
              Send via Email App
            </a>
            <button
              type="button"
              onClick={() => setSubmittedPayload(null)}
              className="px-5 py-2.5 rounded-full border border-[#C9A24D] text-xs uppercase tracking-wider text-[#3A1E14] hover:bg-white transition cursor-pointer"
            >
              Edit Response
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {error && (
            <div className="rounded-xl bg-rose-50 border border-rose-300 px-4 py-2.5 text-xs text-rose-800">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#5C4537] mb-1">
                Guest Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Kabir & Meera Malhotra"
                className="w-full px-4 py-2.5 rounded-xl border border-[#C9A24D]/55 bg-white text-sm focus:outline-none focus:border-[#5B121D]"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#5C4537] mb-1">
                Email Address *
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="guest@example.com"
                className="w-full px-4 py-2.5 rounded-xl border border-[#C9A24D]/55 bg-white text-sm focus:outline-none focus:border-[#5B121D]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#5C4537] mb-1">
                Attendance
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'attending', label: 'Joyfully Accepts' },
                  { id: 'declined', label: 'Regretfully Declines' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setAttendance(opt.id)}
                    className={`px-3 py-2.5 rounded-xl border text-xs font-medium transition cursor-pointer ${
                      attendance === opt.id
                        ? 'bg-[#5B121D] text-[#FBF7F0] border-[#5B121D]'
                        : 'bg-white text-[#4B3629] border-[#C9A24D]/45'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {attendance === 'attending' && (
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#5C4537] mb-1">
                  Number of Guests
                </label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#C9A24D]/55 bg-white text-sm focus:outline-none focus:border-[#5B121D]"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {attendance === 'attending' && (
            <div>
              <span className="block text-xs uppercase tracking-wider text-[#5C4537] mb-2">
                Events Attending
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { key: 'mehendi', label: 'Mehendi' },
                  { key: 'haldi', label: 'Haldi' },
                  { key: 'wedding', label: 'Wedding' },
                  { key: 'reception', label: 'Reception' },
                ].map((ev) => (
                  <label
                    key={ev.key}
                    className={`flex items-center justify-center px-3 py-2 rounded-xl border text-xs cursor-pointer transition ${
                      events[ev.key]
                        ? 'bg-[#C9A24D] text-[#2C1E16] font-semibold border-[#B38B32]'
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
          )}

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#5C4537] mb-1">
              Optional Message or Dietary Note
            </label>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={`Share your blessings for ${ROYAL_WEDDING_DETAILS.groomShort} & ${ROYAL_WEDDING_DETAILS.brideShort}...`}
              className="w-full px-4 py-2.5 rounded-xl border border-[#C9A24D]/55 bg-white text-sm focus:outline-none focus:border-[#5B121D]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#5B121D] via-[#7A1A28] to-[#5B121D] text-[#FBF7F0] text-xs font-semibold uppercase tracking-[0.24em] shadow-lg hover:brightness-110 transition cursor-pointer"
          >
            Confirm Attendance
          </button>
        </form>
      )}
    </div>
  );
}
