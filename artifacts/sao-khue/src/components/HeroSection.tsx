import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { HOME_SEO_H1 } from "@/lib/seo";

const HERO_VIDEO = "/videos/hero.mp4";

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.volume = 0;
    const syncMuted = () => setMuted(video.muted);
    video.addEventListener("volumechange", syncMuted);
    video.play().catch(() => {});

    return () => {
      video.removeEventListener("volumechange", syncMuted);
    };
  }, []);

  const toggleMuted = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    video.volume = video.muted ? 0 : 1;
    if (video.paused) video.play().catch(() => {});
  };

  return (
    <section className="hero-home">
      <video
        ref={videoRef}
        className="hero-home__img absolute inset-0 h-full w-full object-cover object-center"
        src={HERO_VIDEO}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-label={HOME_SEO_H1}
      />
      <button
        type="button"
        onClick={toggleMuted}
        aria-label={muted ? "Bật tiếng video" : "Tắt tiếng video"}
        aria-pressed={muted}
        title={muted ? "Bật tiếng" : "Tắt tiếng"}
        className="absolute bottom-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white shadow-lg ring-1 ring-white/40 backdrop-blur-sm transition hover:bg-black/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:bottom-6 md:right-6 md:h-12 md:w-12"
      >
        {muted ? <VolumeX className="h-5 w-5 md:h-6 md:w-6" /> : <Volume2 className="h-5 w-5 md:h-6 md:w-6" />}
      </button>
      <h1 className="sr-only">{HOME_SEO_H1}</h1>
    </section>
  );
}
