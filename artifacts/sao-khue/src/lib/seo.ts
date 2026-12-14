/** SEO helpers — meta tags, canonical, JSON-LD (tương đương Rank Math cơ bản). */

import { getMenuChildren, getMenuLeafSlug } from "@/lib/menu-posts";
import { defaultNavMenu, type MenuItem } from "@/lib/menu";
import { getPostPublicPath, getPostUrlLeaf } from "@/lib/post-url";

const DEFAULT_SITE_URL = "https://www.kientrucsaokhue.com";

export const SEO_TITLE_MAX = 60;
export const SEO_DESC_MAX = 160;
/** Tên ngắn trên title/OG. Tên pháp lý dài làm Google cắt mất từ khóa. */
export const SEO_BRAND = "Kiến Trúc Sao Khuê";
/** Trang chủ không giành đúng cụm với /dich-vu/xay-nha-tron-goi-tphcm. */
export const HOME_SEO_H1 = "Nhà thầu xây nhà phố và biệt thự TPHCM";
export const HOME_SEO_TITLE = "Kiến Trúc Sao Khuê | nhà phố, biệt thự TPHCM";
export const HOME_SEO_DESCRIPTION =
  "Kiến Trúc Sao Khuê thi công nhà phố và biệt thự tại TPHCM. Gói xây nhà trọn gói từ 4,85 triệu/m², khảo sát miễn phí, bảo hành kết cấu 10 năm.";
/** Tiêu đề hub — từ khóa đứng trước, đủ ngắn để Google không cắt thương hiệu. */
export const BAO_GIA_SEO_TITLE = `Dự toán chi phí xây nhà | ${SEO_BRAND}`;
export const BAO_GIA_SEO_DESCRIPTION =
  "Báo giá xây nhà theo m² sàn ở: phần thô 3,55–3,8 triệu, trọn gói tiêu chuẩn 4,85–5,5 triệu. Dự toán tham khảo, chốt sau khảo sát.";
export const THIET_KE_SEO_TITLE = `Thiết kế nhà phố TP.HCM | ${SEO_BRAND}`;
export const THIET_KE_SEO_DESCRIPTION =
  "Thiết kế nhà phố TP.HCM: mặt bằng 2D/3D, biệt thự và nhà ống. Tối ưu công năng trước khi xây, khảo sát miễn phí.";
export const XAY_MOI_SEO_TITLE = `Kinh nghiệm xây nhà mới | ${SEO_BRAND}`;
export const XAY_MOI_SEO_DESCRIPTION =
  "Bài kinh nghiệm xây nhà mới: nhà phố, biệt thự, nhà cấp 4 tại TP.HCM. Đơn giá trọn gói nằm ở trang dịch vụ.";
export const XAY_NHA_SEO_TITLE = `Xây nhà trọn gói chìa khóa trao tay | ${SEO_BRAND}`;
export const XAY_NHA_SEO_DESCRIPTION =
  "Báo giá xây nhà phố và biệt thự tại TP.HCM. Khảo sát miễn phí, bảo hành kết cấu 10 năm. Gói trọn gói xem tại trang dịch vụ.";
export const CAI_TAO_SEO_TITLE = `Cải tạo nhà phố TP.HCM | ${SEO_BRAND}`;
export const CAI_TAO_SEO_DESCRIPTION =
  "Cải tạo nhà phố TP.HCM: nâng tầng, chống thấm, đổi mặt tiền. Khảo sát hiện trạng miễn phí, báo giá sau khi xem nhà.";
export const DICH_VU_HEADING = "Dịch vụ thiết kế, xây dựng và sửa nhà";
export const CONG_TRINH_HEADING = "Công trình nhà phố đã thi công";
export const TIN_TUC_HEADING = "Kinh nghiệm xây nhà";

export function seoBrandName(companyName?: string | null): string {
  const name = (companyName ?? "").replace(/\s+/g, " ").trim();
  if (!name || name.length > 32) return SEO_BRAND;
  return name;
}
export const DEFAULT_OG_IMAGE_ALT =
  "Kiến Trúc Sao Khuê — thiết kế và xây nhà trọn gói TP.HCM";
export const OG_SITE_NAME = "Kiến Trúc Sao Khuê";

export const CATEGORY_CRUMBS: Record<string, { label: string; path: string }> = {
  "dich-vu": { label: "Dịch vụ", path: "/dich-vu" },
  "gioi-thieu": { label: "Giới thiệu", path: "/bai-viet/ve-chung-toi" },
  "cong-trinh": { label: "Công trình", path: "/cong-trinh" },
  "tin-tuc": { label: "Tin tức", path: "/tin-tuc" },
  "kinh-nghiem": { label: "Tin tức", path: "/tin-tuc" },
};

/** Cắt title/description để snippet Google không bị cắt xấu. */
export function truncateMeta(text: string | null | undefined, maxLen: number): string {
  const normalized = (text ?? "").replace(/\s+/g, " ").trim();
  if (normalized.length <= maxLen) return normalized;
  const slice = normalized.slice(0, maxLen - 1);
  const lastSpace = slice.lastIndexOf(" ");
  const cut = lastSpace > maxLen * 0.55 ? slice.slice(0, lastSpace) : slice;
  return `${cut.trimEnd()}…`;
}

export function countWordsFromHtml(html: string): number {
  return stripHtmlForSchema(html).split(/\s+/).filter(Boolean).length;
}

/** Fallback OG — path tĩnh (prerender Node không import được .jpg/.png qua Vite). */
const DEFAULT_OG_FALLBACK_PATH = "/images/og-sao-khue.jpg";

export function resolveOgImage(
  url?: string | null,
  fallback = absoluteUrl(DEFAULT_OG_FALLBACK_PATH),
): string {
  const trimmed = (url ?? "").trim();
  if (!trimmed) return fallback;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return absoluteUrl(trimmed.startsWith("/") ? trimmed : `/${trimmed}`);
}

export function getSiteOrigin(): string {
  if (typeof window !== "undefined") {
    return window.location.origin.replace(/\/$/, "");
  }
  const fromEnv = import.meta.env.VITE_SITE_URL as string | undefined;
  return (fromEnv ?? DEFAULT_SITE_URL).replace(/\/$/, "");
}

export function absoluteUrl(path: string = "/"): string {
  const origin = getSiteOrigin();
  if (!path || path === "/") return `${origin}/`;
  return `${origin}${path.startsWith("/") ? path : `/${path}`}`;
}

export function setMetaName(name: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!content) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("name", name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export function setMetaProperty(property: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);
  if (!content) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("property", property);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export function setCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export function setStructuredData(id: string, data: Record<string, unknown> | null) {
  const selector = `script[data-structured="${id}"]`;
  const existing = document.head.querySelector<HTMLScriptElement>(selector);
  if (!data) {
    existing?.remove();
    return;
  }
  let el = existing;
  if (!el) {
    el = document.createElement("script");
    el.type = "application/ld+json";
    el.dataset.structured = id;
    document.head.appendChild(el);
  }
  el.text = JSON.stringify(data);
}

export function setStructuredDataList(id: string, items: Record<string, unknown>[]) {
  if (items.length === 0) {
    setStructuredData(id, null);
    return;
  }
  setStructuredData(id, { "@context": "https://schema.org", "@graph": items });
}

/** Schema trang do prerender chèn — gỡ trước khi React ghi @graph để tránh trùng FAQPage/BlogPosting. */
const PRERENDER_PAGE_SCHEMA_TYPES = new Set([
  "FAQPage",
  "BlogPosting",
  "Service",
  "BreadcrumbList",
  "ItemList",
  "CollectionPage",
]);

function schemaNodeTypes(node: Record<string, unknown>): string[] {
  const raw = node["@type"];
  if (Array.isArray(raw)) return raw.map(String);
  return raw ? [String(raw)] : [];
}

export function removePrerenderPageJsonLd(): void {
  document.head
    .querySelectorAll<HTMLScriptElement>(
      'script[type="application/ld+json"]:not([data-structured])',
    )
    .forEach((el) => {
      const text = el.textContent?.trim();
      if (!text) return;
      try {
        const data = JSON.parse(text) as Record<string, unknown>;
        const nodes = Array.isArray(data["@graph"])
          ? (data["@graph"] as Record<string, unknown>[])
          : [data];
        const isPageSchema = nodes.some((node) =>
          schemaNodeTypes(node).some((t) => PRERENDER_PAGE_SCHEMA_TYPES.has(t)),
        );
        if (isPageSchema) el.remove();
      } catch {
        /* giữ script lỗi parse */
      }
    });
}

export type PageSeoInput = {
  title: string;
  description: string;
  path?: string;
  keywords?: string;
  ogImage?: string;
  ogImageAlt?: string;
  ogType?: string;
  noindex?: boolean;
  /** Cùng noindex: để follow nếu trang ads vẫn trỏ về trang dịch vụ. */
  follow?: boolean;
  /** ISO 8601 — bài viết (article:published_time) */
  publishedTime?: string;
  modifiedTime?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
};

export function stripHtmlForSchema(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function applyPageSeo(input: PageSeoInput) {
  const canonical = absoluteUrl(input.path ?? window.location.pathname);
  const robots = input.noindex
    ? input.follow
      ? "noindex,follow"
      : "noindex,nofollow"
    : "index,follow,max-image-preview:large";
  const title = truncateMeta(input.title, SEO_TITLE_MAX);
  const description = truncateMeta(input.description, SEO_DESC_MAX);
  const ogImage = resolveOgImage(input.ogImage);
  const isArticle = input.ogType === "article";

  document.title = title;
  setMetaName("description", description);
  setMetaName("robots", robots);
  if (input.keywords) setMetaName("keywords", input.keywords);
  else setMetaName("keywords", "");

  setMetaProperty("og:type", input.ogType ?? "website");
  setMetaProperty("og:title", title);
  setMetaProperty("og:description", description);
  setMetaProperty("og:url", canonical);
  setMetaProperty("og:locale", "vi_VN");
  setMetaProperty("og:site_name", OG_SITE_NAME);
  if (ogImage) {
    setMetaProperty("og:image", ogImage);
    setMetaProperty("og:image:alt", input.ogImageAlt || DEFAULT_OG_IMAGE_ALT);
  }

  if (isArticle && input.publishedTime) {
    setMetaProperty("article:published_time", input.publishedTime);
    setMetaProperty("article:modified_time", input.modifiedTime ?? input.publishedTime);
  } else {
    setMetaProperty("article:published_time", "");
    setMetaProperty("article:modified_time", "");
  }

  setMetaName("twitter:card", "summary_large_image");
  setMetaName("twitter:title", title);
  setMetaName("twitter:description", description);
  setMetaName("twitter:image", ogImage);

  setCanonical(canonical);

  if (input.jsonLd) {
    removePrerenderPageJsonLd();
    const list = Array.isArray(input.jsonLd) ? input.jsonLd : [input.jsonLd];
    setStructuredDataList("page", list);
  } else {
    removePrerenderPageJsonLd();
    setStructuredData("page", null);
  }
}

export type LocalBusinessInput = {
  name: string;
  url: string;
  telephone: string;
  email: string;
  image: string;
  address: string;
  sameAs: string[];
  description?: string;
  /** Link Google Maps (hasMap) — khớp NAP & embed trên /lien-he */
  mapsUrl?: string;
  taxID?: string;
  foundingDate?: string;
  legalName?: string;
  /** Chi nhánh Đắk Lắk — cùng NAP với footer. */
  branchAddress?: string;
};

export type AggregateRatingInput = {
  ratingValue: number;
  reviewCount: number;
};

const DEFAULT_SERVICE_OFFERS = [
  { name: "Xây nhà trọn gói TPHCM", url: "/dich-vu/xay-nha-tron-goi-tphcm" },
  { name: "Thiết kế biệt thự", url: "/dich-vu/thiet-ke-biet-thu" },
  { name: "Xây dựng biệt thự", url: "/dich-vu/xay-dung-biet-thu" },
  { name: "Thiết kế nhà phố", url: "/dich-vu/thiet-ke-nha" },
  { name: "Sửa nhà trọn gói TP.HCM", url: "/dich-vu/sua-nha-tron-goi-tphcm" },
  { name: "Báo giá xây dựng", url: "/bao-gia" },
];

function postalParts(address: string): { addressLocality: string; addressRegion: string } {
  if (/đắk lắk/i.test(address)) {
    return { addressLocality: "Tây Hòa", addressRegion: "Đắk Lắk" };
  }
  if (/thủ đức/i.test(address)) {
    return { addressLocality: "Thủ Đức", addressRegion: "Hồ Chí Minh" };
  }
  if (/bình thạnh/i.test(address)) {
    return { addressLocality: "Bình Thạnh", addressRegion: "Hồ Chí Minh" };
  }
  return { addressLocality: "TP. Hồ Chí Minh", addressRegion: "Hồ Chí Minh" };
}

export function buildLocalBusinessSchema(
  input: LocalBusinessInput & {
    openingHours?: string;
    aggregateRating?: AggregateRatingInput;
  },
) {
  const origin = input.url.replace(/\/$/, "");
  const hq = postalParts(input.address);
  const branch = input.branchAddress?.trim() ?? "";
  const branchParts = branch ? postalParts(branch) : null;
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    "@id": `${origin}/#localbusiness`,
    name: input.name,
    legalName: input.legalName?.trim() || undefined,
    logo: input.image
      ? { "@type": "ImageObject", url: input.image }
      : undefined,
    description:
      input.description ??
      "Thiết kế và thi công nhà phố, biệt thự trọn gói tại TP.HCM và Đắk Lắk. Khảo sát miễn phí, bảo hành kết cấu 10 năm.",
    url: input.url,
    telephone: input.telephone,
    email: input.email || undefined,
    image: input.image,
    priceRange: "$$",
    taxID: input.taxID?.trim() || undefined,
    foundingDate: input.foundingDate?.trim() || "2014",
    knowsAbout: [
      "Xây nhà trọn gói TPHCM",
      "Xây nhà Đắk Lắk",
      "Sửa nhà Đắk Lắk",
      "Xây nhà trọn gói",
      "Báo giá xây nhà",
      "Cải tạo nhà cũ",
      "Thiết kế nhà phố",
      "Thiết kế biệt thự",
      "Xây dựng biệt thự",
    ],
    makesOffer: DEFAULT_SERVICE_OFFERS.map((s) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: s.name,
        url: `${origin}${s.url}`,
        provider: { "@type": "LocalBusiness", name: input.name },
      },
    })),
    openingHours: input.openingHours || undefined,
    aggregateRating: input.aggregateRating
      ? {
          "@type": "AggregateRating",
          ratingValue: input.aggregateRating.ratingValue,
          reviewCount: input.aggregateRating.reviewCount,
          bestRating: 5,
          worstRating: 1,
        }
      : undefined,
    areaServed: [
      { "@type": "City", name: "Thành phố Hồ Chí Minh" },
      { "@type": "AdministrativeArea", name: "Đắk Lắk" },
      { "@type": "AdministrativeArea", name: "Bình Dương" },
      { "@type": "AdministrativeArea", name: "Đồng Nai" },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: input.address,
      addressLocality: hq.addressLocality,
      addressRegion: hq.addressRegion,
      addressCountry: "VN",
    },
    location: [
      {
        "@type": "Place",
        name: "Kiến Trúc Sao Khuê TP.HCM",
        address: {
          "@type": "PostalAddress",
          streetAddress: input.address,
          addressLocality: hq.addressLocality,
          addressRegion: hq.addressRegion,
          addressCountry: "VN",
        },
      },
      ...(branch && branchParts
        ? [
            {
              "@type": "Place",
              name: "Kiến Trúc Sao Khuê Đắk Lắk",
              address: {
                "@type": "PostalAddress",
                streetAddress: branch,
                addressLocality: branchParts.addressLocality,
                addressRegion: branchParts.addressRegion,
                addressCountry: "VN",
              },
            },
          ]
        : []),
    ],
    sameAs: input.sameAs.length > 0 ? input.sameAs : undefined,
    hasMap: input.mapsUrl?.trim() || undefined,
  };
}

export function buildWebSiteSchema(name: string, url: string) {
  const origin = url.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${origin}/#website`,
    name,
    url,
    inLanguage: "vi-VN",
    publisher: { "@type": "Organization", "@id": `${origin}/#localbusiness`, name },
  };
}

export type ArticleSchemaInput = {
  headline: string;
  description: string;
  image?: string;
  datePublished: string;
  dateModified: string;
  authorName: string;
  url: string;
  publisherLogoUrl?: string;
};

export function buildArticleSchema(
  input: ArticleSchemaInput & { wordCount?: number; articleBody?: string },
) {
  const wordCount =
    input.wordCount ??
    (input.articleBody ? countWordsFromHtml(input.articleBody) : undefined);

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: input.headline,
    description: input.description,
    image: input.image ? [resolveOgImage(input.image)] : undefined,
    datePublished: input.datePublished,
    dateModified: input.dateModified,
    inLanguage: "vi-VN",
    wordCount: wordCount && wordCount > 0 ? wordCount : undefined,
    author: { "@type": "Organization", name: input.authorName },
    publisher: {
      "@type": "Organization",
      name: input.authorName,
      logo: input.publisherLogoUrl
        ? { "@type": "ImageObject", url: input.publisherLogoUrl }
        : undefined,
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": input.url },
  };
}

/** Trang dịch vụ — không gắn BlogPosting cho URL tiền như sửa nhà trọn gói. */
export function buildServiceSchema(input: {
  name: string;
  description: string;
  url: string;
  providerName: string;
  serviceType: string;
  areaServed?: string;
  image?: string;
  telephone?: string;
  streetAddress?: string;
  /** Đơn giá mỗi m² sàn ở, không phải tổng giá căn nhà. */
  pricePerSqm?: { low: number; high: number };
  offerDescription?: string;
  dateModified?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    serviceType: input.serviceType,
    description: input.description,
    url: input.url,
    dateModified: input.dateModified,
    image: input.image ? [resolveOgImage(input.image)] : undefined,
    offers: input.pricePerSqm
      ? {
          "@type": "AggregateOffer",
          priceCurrency: "VND",
          lowPrice: input.pricePerSqm.low,
          highPrice: input.pricePerSqm.high,
          unitText: "m² sàn ở",
          description:
            input.offerDescription ??
            "Đơn giá tham khảo mỗi m² sàn ở. Chưa gồm móng cọc, mái, phụ phí hẻm và lệ phí.",
          url: input.url,
        }
      : undefined,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: input.providerName,
      telephone: input.telephone,
      openingHours: input.telephone ? "Mo-Sa 08:00-17:30" : undefined,
      address: input.streetAddress
        ? {
            "@type": "PostalAddress",
            streetAddress: input.streetAddress,
            addressLocality: "Bình Thạnh",
            addressRegion: "Hồ Chí Minh",
            addressCountry: "VN",
          }
        : undefined,
    },
    areaServed: {
      "@type": "City",
      name: input.areaServed ?? "Thành phố Hồ Chí Minh",
    },
  };
}

/** Chuẩn hóa HTML bài viết: lazy-load ảnh, alt, external link an toàn */
export function enhanceArticleHtml(html: string, defaultImageAlt?: string): string {
  // Bỏ khoảng trắng giữa thẻ HTML — tránh chèn <br/> ảo gây giãn dòng (ul/li, h2/p…)
  let out = html.replace(/>\s+</g, "><").trim();
  // Chỉ dùng <br/> khi nội dung thuần text (không có thẻ block)
  if (!/<(?:p|h[1-6]|ul|ol|li|table|div|figure|blockquote)\b/i.test(out)) {
    out = out.replace(/\n/g, "<br/>");
  }
  out = out.replace(/<img\b([^>]*)>/gi, (_match, attrs: string) => {
    let next = attrs;
    const safeAlt = defaultImageAlt?.replace(/"/g, "&quot;") ?? "";
    if (safeAlt) {
      if (!/\balt\s*=/i.test(next)) {
        next = `${next} alt="${safeAlt}"`;
      } else if (/\balt\s*=\s*["']\s*["']/i.test(next)) {
        next = next.replace(/\balt\s*=\s*["']\s*["']/i, `alt="${safeAlt}"`);
      }
    }
    if (!/loading\s*=/i.test(next)) next = `${next} loading="lazy"`;
    if (!/decoding\s*=/i.test(next)) next = `${next} decoding="async"`;
    return `<img${next}>`;
  });
  out = out.replace(/<a\b([^>]*href=["']https?:\/\/[^"']+["'][^>]*)>/gi, (match, attrs: string) => {
    if (/rel\s*=/i.test(attrs)) return match;
    return `<a${attrs} rel="noopener noreferrer" target="_blank">`;
  });
  return out;
}

export function buildServiceOfferSchema(
  serviceName: string,
  description: string,
  lowPrice: number,
  highPrice: number,
  url: string,
  providerName: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: serviceName,
    description,
    provider: { "@type": "Organization", name: providerName },
    areaServed: "TP. Hồ Chí Minh",
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "VND",
      lowPrice,
      highPrice,
      url,
    },
  };
}

export type BreadcrumbItem = { name: string; path: string };

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** Trích các bước trong mục «Quy trình» (h2 + ol/li). */
export function extractHowToStepsFromArticleHtml(html: string): { name: string; text: string }[] {
  const block = html.match(/<h2[^>]*>[^<]*Quy trình[^<]*<\/h2>\s*<ol[^>]*>([\s\S]*?)<\/ol>/i);
  if (!block) return [];
  const steps: { name: string; text: string }[] = [];
  const re = /<li[^>]*>([\s\S]*?)<\/li>/gi;
  let match: RegExpExecArray | null;
  while ((match = re.exec(block[1])) !== null) {
    const text = stripHtmlForSchema(match[1]);
    if (!text) continue;
    const name = text.split(/[:：]/)[0]?.trim() || text;
    steps.push({ name, text });
  }
  return steps;
}

export function buildHowToSchema(name: string, steps: { name: string; text: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    step: steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.name,
      text: step.text,
    })),
  };
}

/** Trích FAQ từ HTML bài viết (h2 FAQ → các cặp h3 + p). */
export function extractFaqFromArticleHtml(html: string): { q: string; a: string }[] {
  const faqBlock = html.match(
    /<h2[^>]*>[^<]*(?:FAQ|Câu hỏi thường gặp)[^<]*<\/h2>([\s\S]*?)(?=<h2\b|$)/i,
  );
  if (!faqBlock) return [];

  const items: { q: string; a: string }[] = [];
  const re = /<h3[^>]*>([\s\S]*?)<\/h3>\s*<p[^>]*>([\s\S]*?)<\/p>/gi;
  let match: RegExpExecArray | null;
  while ((match = re.exec(faqBlock[1])) !== null) {
    const q = stripHtmlForSchema(match[1]);
    const a = stripHtmlForSchema(match[2]);
    if (q && a) items.push({ q, a });
  }
  return items;
}

export function buildFAQSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function buildItemListSchema(
  items: { name: string; url: string }[],
  listName?: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: listName,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: item.url,
    })),
  };
}

export function buildCollectionPageSchema(
  name: string,
  description: string,
  url: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description: truncateMeta(description, SEO_DESC_MAX),
    url,
    inLanguage: "vi-VN",
    isPartOf: { "@type": "WebSite", url: getSiteOrigin() },
  };
}

type PostBreadcrumbInput = {
  slug: string;
  title: string;
  category: string;
};

/** Breadcrumb đầy đủ: Trang chủ → Danh mục → Mục menu con → Bài viết */
export function buildPostBreadcrumbItems(
  post: PostBreadcrumbInput,
  menu: MenuItem[] = defaultNavMenu,
): BreadcrumbItem[] {
  const items: BreadcrumbItem[] = [{ name: "Trang chủ", path: "/" }];
  const cat = CATEGORY_CRUMBS[post.category];
  if (cat) items.push({ name: cat.label, path: cat.path });

  const postPath = getPostPublicPath(post, menu);
  const leaf = getPostUrlLeaf(post, menu);
  if (leaf) {
    const child = getMenuChildren(post.category, menu).find(
      (c) => getMenuLeafSlug(c.href) === leaf,
    );
    if (child && child.href !== postPath) items.push({ name: child.title, path: child.href });
  }

  items.push({ name: post.title, path: postPath });
  return items;
}

export function findMenuSectionPathForPost(
  post: PostBreadcrumbInput,
  menu: MenuItem[] = defaultNavMenu,
): string | null {
  const leaf = getPostUrlLeaf(post, menu);
  const categoryPath = CATEGORY_CRUMBS[post.category]?.path ?? null;
  if (!leaf) return categoryPath;
  const postPath = getPostPublicPath(post, menu);
  const child = getMenuChildren(post.category, menu).find(
    (c) => getMenuLeafSlug(c.href) === leaf,
  );
  if (!child || child.href === postPath) return categoryPath;
  return child.href;
}
