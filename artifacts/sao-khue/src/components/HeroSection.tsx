import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Volume2, VolumeX } from "lucide-react";
import { HOME_SEO_H1 } from "@/lib/seo";
import { isSiteLoaderDone } from "@/lib/site-loader-state";

const HERO_VIDEOS = [
  {
    src: "/videos/hero.mp4",
    title: "Kiến tạo không gian sống hoàn mỹ",
  },
];

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [index, setIndex] = useState(0);
  const slide = HERO_VIDEOS[index] ?? HERO_VIDEOS[0];
  const hasMany = HERO_VIDEOS.length > 1;
  const [videoReady, setVideoReady] = useState(() => isSiteLoaderDone());

  useEffect(() => {
    if (videoReady) return;
    const enableVideo = () => setVideoReady(true);
    window.addEventListener("saokhue:loader-done", enableVideo, { once: true });
    return () => window.removeEventListener("saokhue:loader-done", enableVideo);
  }, [videoReady]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoReady) return;

    video.muted = true;
    video.volume = 0;
    const syncMuted = () => setMuted(video.muted);
    video.addEventListener("volumechange", syncMuted);
    video.play().catch(() => {});

    return () => {
      video.removeEventListener("volumechange", syncMuted);
    };
  }, [slide.src, videoReady]);

  const toggleMuted = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    video.volume = video.muted ? 0 : 1;
    if (video.paused) video.play().catch(() => {});
  };

  const go = (next: number) => {
    const total = HERO_VIDEOS.length;
    setIndex((next + total) % total);
  };

  return (
    <section className="hero-home">
      <h1 className="sr-only">{HOME_SEO_H1}</h1>
      <video
        key={slide.src}
        ref={videoRef}
        className="hero-home__img absolute inset-0 h-full w-full object-cover object-center"
        src={videoReady ? slide.src : undefined}
        autoPlay={videoReady}
        muted
        loop
        playsInline
        preload={videoReady ? "auto" : "none"}
        aria-label={HOME_SEO_H1}
      />

      {hasMany && (
        <>
          <button type="button" className="hero-home__nav hero-home__nav--prev" onClick={() => go(index - 1)} aria-label="Video trước">
            <ChevronLeft size={22} />
          </button>
          <button type="button" className="hero-home__nav hero-home__nav--next" onClick={() => go(index + 1)} aria-label="Video sau">
            <ChevronRight size={22} />
          </button>
          <div className="hero-home__dots">
            {HERO_VIDEOS.map((item, i) => (
              <button
                key={item.src}
                type="button"
                className={i === index ? "is-active" : ""}
                aria-label={`Video ${i + 1}`}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
        </>
      )}

      <button
        type="button"
        onClick={toggleMuted}
        aria-label={muted ? "Bật tiếng video" : "Tắt tiếng video"}
        aria-pressed={muted}
        title={muted ? "Bật tiếng" : "Tắt tiếng"}
        className="hero-home__mute absolute bottom-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white shadow-lg ring-1 ring-white/40 backdrop-blur-sm transition hover:bg-black/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:bottom-6 md:right-6 md:h-12 md:w-12"
      >
        {muted ? <VolumeX className="h-5 w-5 md:h-6 md:w-6" /> : <Volume2 className="h-5 w-5 md:h-6 md:w-6" />}
      </button>
    </section>
  );
}
