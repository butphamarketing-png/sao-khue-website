import { useEffect } from "react";
import { Link, useLocation } from "wouter";
import { ArrowRight, PhoneCall } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CTABanner } from "@/components/CTABanner";
import { usePageSeo } from "@/hooks/use-page-seo";
import { aboutPages, getAboutPage } from "@/lib/about-pages";
import {
  absoluteUrl,
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildFAQSchema,
  seoBrandName,
} from "@/lib/seo";
import { resolveLogoUrl, telHref, usePrimaryPhone, useSiteSettings } from "@/lib/site-settings";

export default function AboutArticle() {
  const [location] = useLocation();
  const slug = location.split("?")[0].split("/").filter(Boolean).pop() ?? "";
  const page = getAboutPage(slug);
  const site = useSiteSettings();
  const phone = usePrimaryPhone();
  const brand = seoBrandName(site.companyName);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const breadcrumbs = page
    ? [
        { name: "Trang chủ", path: "/" },
        { name: "Giới thiệu", path: "/bai-viet/ve-chung-toi" },
        { name: page.navTitle, path: page.path },
      ]
    : [];

  usePageSeo(
    page
      ? {
          title: page.seoTitle,
          description: page.description,
          path: page.path,
          keywords: page.keywords,
          ogImage: page.image,
          ogImageAlt: page.imageAlt,
          ogType: "article",
          jsonLd: [
            buildArticleSchema({
              headline: page.title,
              description: page.description,
              image: page.image,
              articleBody: [
                page.lead,
                ...page.sections.flatMap((section) => [
                  section.title,
                  ...(section.paragraphs ?? []),
                  ...(section.bullets ?? []),
                  ...(section.cards?.flatMap((card) => [card.title, card.text]) ?? []),
                ]),
              ].join(" "),
              datePublished: "2014-01-01T00:00:00.000Z",
              dateModified: "2026-12-23T00:00:00.000Z",
              authorName: brand,
              url: absoluteUrl(page.path),
              publisherLogoUrl: absoluteUrl(resolveLogoUrl(site.logoUrl)),
            }),
            buildBreadcrumbSchema(breadcrumbs),
            buildFAQSchema(page.faqs),
          ],
        }
      : {
          title: `Không tìm thấy trang | ${brand}`,
          description: "Trang giới thiệu không tồn tại.",
          path: location.split("?")[0],
          noindex: true,
        },
  );

  if (!page) {
    return (
      <PageShell>
        <div className="site-container px-4 py-16 text-center">
          <h1 className="text-2xl font-bold text-[#0A2F68]">Không tìm thấy trang giới thiệu</h1>
          <Link href="/bai-viet/ve-chung-toi" className="mt-4 inline-block font-semibold text-[#0A2F68] underline">
            Về trang giới thiệu công ty
          </Link>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <section className="bg-[#0A2F68] px-4 py-12 text-white md:py-14">
        <div className="site-container max-w-[1120px]">
          <Breadcrumbs items={breadcrumbs} light />
          <p className="mt-5 text-sm font-semibold uppercase tracking-[0.16em] text-white/70">Giới thiệu</p>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold leading-tight md:text-4xl">{page.title}</h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-white/88 md:text-lg">{page.lead}</p>
        </div>
      </section>

      <section className="bg-slate-50 px-4 py-10 md:py-14">
        <div className="site-container grid max-w-[1120px] gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <nav aria-label="Các bài giới thiệu" className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
              <p className="px-3 pb-2 pt-1 text-xs font-bold uppercase tracking-[0.14em] text-slate-500">Trong mục này</p>
              {aboutPages.map((item) => {
                const active = item.slug === page.slug;
                return (
                  <Link
                    key={item.slug}
                    href={item.path}
                    className={`block rounded-xl px-3 py-2.5 text-sm font-semibold leading-5 ${
                      active ? "bg-[#0A2F68] text-white" : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {item.navTitle}
                  </Link>
                );
              })}
            </nav>
          </aside>

          <article className="min-w-0">
            <img
              src={page.image}
              alt={page.imageAlt}
              width={1200}
              height={900}
              className="mb-6 max-h-[460px] w-full rounded-2xl bg-slate-100 object-contain"
            />

            <nav aria-label="Mục lục bài viết" className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">Mục lục</p>
              <ol className="mt-3 grid gap-2 sm:grid-cols-2">
                {page.sections.map((section, index) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} className="text-sm font-semibold text-[#0A2F68] hover:underline">
                      {index + 1}. {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="space-y-8">
              {page.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
                  <h2 className="text-xl font-extrabold text-[#0A2F68] md:text-2xl">{section.title}</h2>
                  {section.paragraphs?.map((paragraph) => (
                    <p key={paragraph} className="mt-3 text-[15px] leading-7 text-slate-700 md:text-base">
                      {paragraph}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="mt-4 space-y-2.5">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-3 text-[15px] leading-7 text-slate-700 md:text-base">
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0A2F68]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {section.cards && (
                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
                      {section.cards.map((card) => (
                        <div key={card.title} className="rounded-xl bg-slate-50 p-4">
                          <h3 className="font-bold text-[#0A2F68]">{card.title}</h3>
                          <p className="mt-2 text-sm leading-6 text-slate-600">{card.text}</p>
                        </div>
                      ))}
                    </div>
                  )}
                  {section.figures?.map((figure) => (
                    <figure key={figure.src} className="mt-5">
                      <img
                        src={figure.src}
                        alt={figure.alt}
                        width={1200}
                        height={900}
                        loading="lazy"
                        className="max-h-[520px] w-full rounded-xl bg-slate-100 object-contain"
                      />
                      <figcaption className="mt-2 text-sm leading-6 text-slate-500">{figure.caption}</figcaption>
                    </figure>
                  ))}
                  {section.links && (
                    <p className="mt-4 text-[15px] leading-7 text-slate-700 md:text-base">
                      Xem thêm:{" "}
                      {section.links.map((link, index) => (
                        <span key={link.href}>
                          {index > 0 ? " · " : ""}
                          <Link href={link.href} className="font-semibold text-[#0A2F68] underline">
                            {link.label}
                          </Link>
                        </span>
                      ))}
                    </p>
                  )}
                </section>
              ))}

              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
                <h2 className="text-xl font-extrabold text-[#0A2F68] md:text-2xl">Câu hỏi thường gặp</h2>
                <div className="mt-4 divide-y divide-slate-100">
                  {page.faqs.map((faq) => (
                    <div key={faq.q} className="py-4 first:pt-0 last:pb-0">
                      <h3 className="font-bold text-slate-900">{faq.q}</h3>
                      <p className="mt-2 text-[15px] leading-7 text-slate-700">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
                <h2 className="text-xl font-extrabold text-[#0A2F68]">Xem thêm</h2>
                <div className="mt-4 flex flex-wrap gap-3">
                  {aboutPages
                    .filter((item) => item.slug !== page.slug)
                    .map((item) => (
                      <Link key={item.slug} href={item.path} className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-[#0A2F68] hover:bg-slate-50">
                        {item.navTitle}
                      </Link>
                    ))}
                  <Link href="/bai-viet/so-do-to-chuc" className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-[#0A2F68] hover:bg-slate-50">
                    Sơ đồ tổ chức
                  </Link>
                  <Link href="/cong-trinh" className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-[#0A2F68] hover:bg-slate-50">
                    Công trình
                  </Link>
                </div>
              </section>

              <section className="rounded-2xl bg-[#0A2F68] p-5 text-white md:flex md:items-center md:justify-between md:p-7">
                <div>
                  <h2 className="text-xl font-extrabold">Cần tư vấn công trình?</h2>
                  <p className="mt-2 text-sm leading-6 text-white/80">Gọi hotline hoặc gửi thông tin để được xếp lịch khảo sát.</p>
                </div>
                <div className="mt-4 flex flex-wrap gap-3 md:mt-0">
                  {phone && (
                    <a href={telHref(phone)} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-bold text-[#0A2F68]">
                      <PhoneCall size={16} />
                      {phone}
                    </a>
                  )}
                  <Link href="/lien-he" className="inline-flex items-center gap-2 rounded-full bg-[#e11d2e] px-4 py-2.5 text-sm font-bold text-white">
                    Liên hệ
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </section>
            </div>
          </article>
        </div>
      </section>

      <CTABanner />
    </PageShell>
  );
}
