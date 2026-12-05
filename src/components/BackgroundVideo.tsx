"use client";

import { useEffect, useRef } from "react";

/**
 * Decorative, muted, looping background video.
 * - Reduced motion: never plays; the poster frame is shown instead.
 * - Pauses while off screen to save battery and CPU.
 */
export function BackgroundVideo({ src, poster, className = "" }: { src: string; poster: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;

    const sync = () => {
      if (visible && !motion.matches) {
        video.play().catch(() => {
          /* Autoplay refused (e.g. power saving): the poster stays visible. */
        });
      } else {
        video.pause();
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { rootMargin: "100px" },
    );
    io.observe(video);
    motion.addEventListener("change", sync);

    return () => {
      io.disconnect();
      motion.removeEventListener("change", sync);
    };
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
      tabIndex={-1}
      disablePictureInPicture
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
