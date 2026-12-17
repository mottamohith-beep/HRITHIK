import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { WEDDING_VIDEOS } from '../../assets/weddingVideos';

const GALLERY_ITEMS = Object.values(WEDDING_VIDEOS);

export function VideoGallery() {
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <section
      id="gallery"
      className="relative z-10 bg-[#F4EAD9] py-20 sm:py-28 px-4 sm:px-8 border-t border-[#C9A24D]/30"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs uppercase tracking-[0.32em] text-[#8F6822] mb-2">
            Cinematic Moments
          </p>
          <h2 className="font-serif-luxury text-4xl sm:text-5xl font-semibold text-[#2C1E16]">
            The Floating World Gallery
          </h2>
          <p className="mt-3 text-sm text-[#5C4537]">
            Explore all eight chapters of our palace invitation—tap any scene to view it in full
            cinematic motion.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              onClick={() => setSelectedItem(item)}
              className="group relative overflow-hidden rounded-2xl border border-[#C9A24D]/50 bg-[#2C1E16] text-left shadow-lg hover:-translate-y-1 transition cursor-pointer"
            >
              <div className="aspect-[16/10] w-full overflow-hidden">
                <video
                  src={item.src}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
                  onMouseLeave={(e) => {
                    e.currentTarget.pause();
                    e.currentTarget.currentTime = 0;
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <div className="p-4 bg-gradient-to-t from-[#24120E] via-[#2C1712] to-[#3A1E16] text-[#FBF7F0]">
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#E7C878]">
                  Scene 0{idx + 1}
                </p>
                <h3 className="font-serif-luxury text-xl font-semibold mt-0.5">{item.title}</h3>
                <p className="text-xs text-[#E4D6C1]/85 mt-1 line-clamp-2">{item.caption}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Video Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-3xl overflow-hidden border border-[#DFBA67]/70 bg-[#1B0D10] shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#DFBA67]/30 text-[#FBF7F0]">
                <div>
                  <h3 className="font-serif-luxury text-2xl font-semibold">
                    {selectedItem.title}
                  </h3>
                  <p className="text-xs text-[#E7C878]">{selectedItem.caption}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="h-9 w-9 rounded-full border border-[#DFBA67]/50 text-sm hover:bg-white/10 transition cursor-pointer"
                >
                  ✕
                </button>
              </div>
              <div className="aspect-video w-full bg-black">
                <video
                  src={selectedItem.src}
                  controls
                  autoPlay
                  loop
                  playsInline
                  className="w-full h-full object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
