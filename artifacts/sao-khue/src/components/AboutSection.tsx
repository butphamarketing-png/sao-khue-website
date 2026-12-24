import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { useAboutContent } from "@/lib/site-settings";

const CARDS = [
  {
    image: "/images/sao-khue/sk-61.jpg",
    title: "Thi công trực tiếp",
    text: "Đội Sao Khuê vào hiện trường sau khi ký hợp đồng. Không bán thầu phụ trá hình.",
  },
  {
    image: "/images/sao-khue/sk-03.jpg",
    title: "Một đầu mối",
    text: "Bản vẽ, phần thô và hoàn thiện trong một hợp đồng. Bảo hành kết cấu 10 năm.",
  },
] as const;

export function AboutSection() {
  const content = useAboutContent();

  return (
    <section id="gioi-thieu" className="relative overflow-hidden bg-[#e8f1fa]">
      <img
        src={content.imageUrl}
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white via-white/92 to-white/70" />

      <div className="site-container relative grid items-center gap-10 py-16 md:py-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14 lg:py-24">
        <div>
          <p className="mb-4 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.14em] text-primary">
            <span className="h-0.5 w-10 bg-accent" aria-hidden />
            {content.eyebrow}
          </p>
          <h2 className="mb-6 text-4xl font-bold leading-tight text-primary md:text-5xl">Giới thiệu</h2>
          <p className="mb-4 text-base leading-relaxed text-slate-700 md:text-lg">{content.intro}</p>
          <p className="mb-8 leading-relaxed text-slate-600">{content.body}</p>
          <Link
            href="/bai-viet/ve-chung-toi"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-primary/90"
          >
            Tìm hiểu thêm
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="flex flex-col gap-4">
          {CARDS.map((card) => (
            <article
              key={card.title}
              className="flex items-center gap-4 rounded-2xl border border-white/80 bg-white/85 p-4 shadow-lg shadow-slate-200/70 backdrop-blur-sm md:gap-5 md:p-5"
            >
              <img
                src={card.image}
                alt={card.title}
                className="h-24 w-24 shrink-0 rounded-xl object-cover md:h-28 md:w-28"
              />
              <div className="min-w-0">
                <h3 className="text-lg font-bold text-primary md:text-xl">{card.title}</h3>
                <span className="mb-2 mt-1 block h-0.5 w-14 bg-accent" aria-hidden />
                <p className="text-sm leading-relaxed text-slate-600">{card.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <svg
        className="relative block h-10 w-full text-white md:h-14"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path fill="currentColor" d="M0,40 C240,80 480,0 720,30 C960,60 1200,10 1440,40 L1440,80 L0,80 Z" />
      </svg>
    </section>
  );
}
