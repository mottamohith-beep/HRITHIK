import React, { useEffect, useRef, useState } from 'react';

/**
 * Viewport-aware video player:
 * - Plays only when visible in viewport and pauses when off-screen (unless externally scrubbed).
 * - Handles muted autoplay gracefully with fallback play button if blocked.
 */
export const SmartVideo = React.forwardRef(function SmartVideo(
  {
    src,
    className = '',
    loop = true,
    muted = true,
    autoPlayInView = true,
    scrubControlled = false,
    preload = 'metadata',
    onTimeProgress,
    onLoadedDuration,
  },
  forwardedRef
) {
  const localRef = useRef(null);
  const videoRef = forwardedRef || localRef;
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleMeta = () => {
      if (onLoadedDuration && Number.isFinite(video.duration)) {
        onLoadedDuration(video.duration);
      }
    };

    const handleTimeUpdate = () => {
      if (onTimeProgress && video.duration > 0) {
        onTimeProgress(video.currentTime / video.duration, video.currentTime);
      }
    };

    video.addEventListener('loadedmetadata', handleMeta);
    video.addEventListener('timeupdate', handleTimeUpdate);

    return () => {
      video.removeEventListener('loadedmetadata', handleMeta);
      video.removeEventListener('timeupdate', handleTimeUpdate);
    };
  }, [videoRef, onTimeProgress, onLoadedDuration]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || scrubControlled || !autoPlayInView) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const p = video.play();
            if (p && typeof p.catch === 'function') {
              p.catch(() => setAutoplayBlocked(true));
            }
          } else {
            video.pause();
          }
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [videoRef, scrubControlled, autoPlayInView]);

  const handleManualPlay = () => {
    const video = videoRef.current;
    if (!video) return;
    video
      .play()
      .then(() => setAutoplayBlocked(false))
      .catch(() => {});
  };

  return (
    <div className="relative w-full h-full">
      <video
        ref={videoRef}
        src={src}
        muted={muted}
        loop={loop}
        playsInline
        preload={preload}
        autoPlay={!scrubControlled && autoPlayInView}
        className={`w-full h-full object-cover ${className}`}
      />
      {autoplayBlocked && (
        <button
          type="button"
          onClick={handleManualPlay}
          className="absolute inset-0 m-auto h-14 w-44 rounded-full bg-[#4A0D17]/85 border border-[#DFBA67] text-[#FBF7F0] text-xs uppercase tracking-[0.22em] shadow-xl backdrop-blur-md cursor-pointer"
        >
          Play Video ▶
        </button>
      )}
    </div>
  );
});
