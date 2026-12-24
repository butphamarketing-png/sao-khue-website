import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, ChevronLeft, ChevronRight, Volume2, VolumeX } from "lucide-react";
import { HOME_SEO_H1 } from "@/lib/seo";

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
  }, [slide.src]);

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
      <video
        key={slide.src}
        ref={videoRef}
        className="hero-home__img absolute inset-0 h-full w-full object-cover object-center"
        src={slide.src}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-label={HOME_SEO_H1}
      />
      <div className="hero-home__shade" aria-hidden />

      <div className="hero-home__copy">
        <p className="hero-home__kicker">Kiến tạo</p>
        <h1 className="hero-home__title">
          không gian sống
          <span>hoàn mỹ</span>
        </h1>
        <p className="hero-home__desc">
          Thiết kế kiến trúc và thi công xây dựng chuyên nghiệp, đồng hành cùng bạn kiến tạo tổ ấm lý tưởng.
        </p>
        <Link href="/cong-trinh" className="hero-home__cta">
          Khám phá dự án
          <ArrowRight size={16} />
        </Link>
      </div>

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
