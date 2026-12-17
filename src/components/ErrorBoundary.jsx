import React from 'react';
import { WEDDING_INFO, WORLD_SECTIONS } from '../assets/weddingData';

/**
 * Fallback UI for devices with WebGL disabled or limited GPU capabilities.
 */
export function FallbackInvitation({ onOpenModal, rsvpStatus }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#B9E2F8] via-[#FBF7F0] to-[#3A0911] text-[#2C1E16] px-6 py-24">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="rounded-3xl bg-[#FBF7F0]/95 border-2 border-[#C9A24D] p-8 text-center shadow-xl">
          <p className="text-xs uppercase tracking-[0.32em] text-[#8F6822] mb-2">
            Shubh Vivah · Floating Palace Invitation
          </p>
          <h1 className="font-serif-luxury text-4xl sm:text-6xl font-semibold">
            {WEDDING_INFO.coupleNames}
          </h1>
          <p className="mt-2 text-sm text-[#5C4537]">
            {WEDDING_INFO.dateRange} · {WEDDING_INFO.venueName}, {WEDDING_INFO.venueCity}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {WORLD_SECTIONS.map((sec) => (
            <div
              key={sec.id}
              className="rounded-2xl bg-[#FBF7F0]/92 border border-[#C9A24D]/50 p-5 shadow-md"
            >
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#8F6822]">
                {sec.subtitle}
              </p>
              <h2 className="font-serif-luxury text-2xl font-semibold mt-1">{sec.title}</h2>
              <p className="text-xs text-[#543F31] mt-1.5 leading-relaxed">{sec.description}</p>
            </div>
          ))}
        </div>

        <div className="rounded-3xl bg-[#4A0D17] border-2 border-[#DFBA67] p-8 text-center text-[#FBF7F0] shadow-2xl">
          <h2 className="font-serif-luxury text-3xl font-semibold text-[#F7DF9C]">
            Royal RSVP
          </h2>
          <p className="text-sm text-[#EAD6B3] mt-1 mb-5">
            {rsvpStatus
              ? `Saved response: ${rsvpStatus.toUpperCase()}`
              : 'Kindly respond by November 30, 2026'}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => onOpenModal('rsvp')}
              className="px-6 py-2.5 rounded-full bg-[#DFBA67] text-[#2C1E16] text-xs font-semibold uppercase tracking-wider cursor-pointer"
            >
              Confirm Attendance
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('decline')}
              className="px-5 py-2.5 rounded-full border border-[#DFBA67] text-xs uppercase tracking-wider cursor-pointer"
            >
              Decline Invitation
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('details')}
              className="px-5 py-2.5 rounded-full bg-[#FBF7F0] text-[#2C1E16] text-xs uppercase tracking-wider cursor-pointer"
            >
              View Wedding Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export class SceneErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}
