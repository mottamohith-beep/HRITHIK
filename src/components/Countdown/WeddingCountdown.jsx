import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

function getRemainingTime(targetISO) {
  const diff = Math.max(0, new Date(targetISO).getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, finished: diff === 0 };
}

export function WeddingCountdown({ targetISO, weddingDateLabel }) {
  const [timeLeft, setTimeLeft] = useState(() => getRemainingTime(targetISO));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getRemainingTime(targetISO));
    }, 1000);
    return () => clearInterval(timer);
  }, [targetISO]);

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <div className="w-full max-w-3xl mx-auto text-center">
      <p className="text-xs uppercase tracking-[0.32em] text-[#8F6822] mb-2">
        Counting Down To The Sacred Muhurat
      </p>
      <h3 className="font-serif-luxury text-3xl sm:text-4xl font-semibold text-[#2C1E16] mb-8">
        {weddingDateLabel}
      </h3>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {units.map((u, idx) => (
          <motion.div
            key={u.label}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            className="rounded-2xl bg-[#FBF7F0] border border-[#C9A24D]/55 px-4 py-6 shadow-md"
          >
            <div className="font-serif-luxury text-4xl sm:text-5xl font-semibold text-[#5B121D] tabular-nums">
              {String(u.value).padStart(2, '0')}
            </div>
            <div className="mt-2 text-[11px] uppercase tracking-[0.26em] text-[#7B6150]">
              {u.label}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
