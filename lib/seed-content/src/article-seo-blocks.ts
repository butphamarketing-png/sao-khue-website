/**
 * Khối HTML dùng chung — CTA, ảnh, link trang chủ (chuẩn brief SEO).
 */
import { buildInlineImageFigure } from "./image-seo";
import {
  detectRepairSubtopic,
  metaPriceHint,
  type RepairSubtopic,
} from "./article-content-blocks";

export const META_TITLE_MAX = 60;
export const META_DESC_MAX = 160;
export const BRAND_SUFFIX = " | Sao Khuê";

export type MetaTitleIntent = "repair" | "renovation" | "build" | "pricing" | "design" | "general";

/** Hook ngắn — chỉ gắn khi từ khóa + địa danh vẫn nằm trọn trong 60 ký tự. */
const META_TITLE_HOOKS: Record<MetaTitleIntent, string> = {
  repair: "Chống thấm",
  renovation: "Đẹp hơn",
  build: "BH 10 năm",
  pricing: "Giá 2026",
  design: "Phối cảnh 3D",
  general: "Khảo sát miễn phí",
};

const TITLE_CASE_SKIP = new Set(["tại", "và", "của", "theo", "cho", "với", "trên", "dưới"]);

export function titleCaseVi(text: string): string {
  return text
    .trim()
    .split(/\s+/)
    .map((word, i) => {
      if (i > 0 && TITLE_CASE_SKIP.has(word.toLowerCase())) return word.toLowerCase();
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}

export function detectMetaTitleIntent(keyword: string, slug = ""): MetaTitleIntent {
  const k = keyword.toLowerCase();
  const s = slug.toLowerCase();
  if (/báo giá|chi phí|đơn giá|giá\s/.test(k) || /bao-gia|chi-phi|don-gia/.test(s)) return "pricing";
  if (/thiết kế|mẫu nhà|kiến trúc|phối cảnh/.test(k) || /thiet-ke|mau-nha|kien-truc/.test(s)) return "design";
  if (
    /sửa|chống thấm|gia cố|thấm dột|sửa điện|sửa tường|sửa mái|sửa sàn/.test(k) ||
    /sua-|chong-tham|gia-co|tham-dot/.test(s)
  )
    return "repair";
  if (
    /cải tạo|nâng tầng|nâng cấp|tái thiết|làm mới|mở rộng|pha dỡ/.test(k) ||
    /cai-tao|nang-tang|nang-cap|lam-moi|mo-rong|pha-do/.test(s)
  )
    return "renovation";
  if (/xây|thi công|xây dựng|trọn gói|nhà thầu|công ty|nhà phố|biệt thự/.test(k) || /xay-|thi-cong/.test(s))
    return "build";
  return "general";
}

/** Map topic nội bộ batch bài viết → intent meta title. */
export function mapBatchTopicToIntent(batchTopic: string, slug = ""): MetaTitleIntent {
  switch (batchTopic) {
    case "repair":
    case "waterproof":
    case "structural":
      return "repair";
    case "renovation":
    case "renovate":
    case "extend":
    case "finish":
    case "coastal":
      return "renovation";
    case "pricing":
      return "pricing";
    case "design":
    case "sample":
      return "design";
    case "build":
    case "turnkey":
    case "contractor":
    case "general":
    case "floors":
    case "villa":
    case "townhouse":
    case "rowhouse":
    case "locality":
    case "district":
    case "rough":
    case "commercial":
    case "hub":
    case "budget":
    case "shophouse":
    case "cap4":
    case "garden":
    case "homestay":
    case "permit":
    case "remote":
    case "legal":
      return detectMetaTitleIntent("", slug) === "general" ? "build" : detectMetaTitleIntent("", slug);
    default:
      return detectMetaTitleIntent("", slug);
  }
}

/** Giữ nguyên cụm từ khóa. Chỉ bỏ từ đầu nếu không còn chỗ cho hậu tố thương hiệu. */
function fitKeywordForTitle(keyword: string, maxLen: number): string {
  const kw = titleCaseVi(keyword);
  if (kw.length <= maxLen) return kw;
  const parts = kw.split(/\s+/).filter(Boolean);
  while (parts.length > 1 && parts.join(" ").length > maxLen) parts.shift();
  const joined = parts.join(" ");
  if (joined.length <= maxLen) return joined;
  const slice = joined.slice(0, maxLen);
  const lastSpace = slice.lastIndexOf(" ");
  return (lastSpace > maxLen * 0.6 ? slice.slice(0, lastSpace) : slice).trimEnd();
}

/**
 * Meta title: từ khóa (kèm địa danh) đứng trước, hook chỉ khi còn chỗ, ≤60 ký tự.
 * Không chèn dấu … vào giữa tên địa phương.
 */
export function buildCtrMetaTitle(
  keyword: string,
  opts?: { intent?: MetaTitleIntent; slug?: string; batchTopic?: string },
): string {
  const slug = opts?.slug ?? "";
  const intent =
    opts?.intent ??
    (opts?.batchTopic ? mapBatchTopicToIntent(opts.batchTopic, slug) : detectMetaTitleIntent(keyword, slug));
  const hook = META_TITLE_HOOKS[intent];
  const kw = titleCaseVi(keyword);
  const withHook = `${kw} — ${hook}${BRAND_SUFFIX}`;
  if (withHook.length <= META_TITLE_MAX) return withHook;

  const plain = `${kw}${BRAND_SUFFIX}`;
  if (plain.length <= META_TITLE_MAX) return plain;

  return `${fitKeywordForTitle(keyword, META_TITLE_MAX - BRAND_SUFFIX.length)}${BRAND_SUFFIX}`;
}

function resolveMetaIntent(
  keyword: string,
  opts?: { intent?: MetaTitleIntent; slug?: string; batchTopic?: string },
): MetaTitleIntent {
  const slug = opts?.slug ?? "";
  return (
    opts?.intent ??
    (opts?.batchTopic ? mapBatchTopicToIntent(opts.batchTopic, slug) : detectMetaTitleIntent(keyword, slug))
  );
}

/** Tránh lặp "tại Quận 7" khi keyword đã chứa địa danh. */
function locationSuffix(keyword: string, location?: string): string {
  if (!location?.trim()) return "";
  const loc = location.trim();
  if (keyword.toLowerCase().includes(loc.toLowerCase())) return "";
  return ` tại ${loc}`;
}

function slugVariant(slug: string, count: number): number {
  let h = 0;
  for (const ch of slug) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h % count;
}

function stripPricingKeyword(kw: string): string {
  return kw.replace(/^báo giá\s+/i, "").replace(/^chi phí\s+/i, "").trim() || kw;
}

function repairDescVariants(kw: string, at: string, sub: RepairSubtopic): string[] {
  const base = `${kw}${at}`;
  const hints: Record<RepairSubtopic, string[]> = {
    waterproof: [
      `${base}: xử lý thấm dột tận gốc, BH chống thấm 5 năm. Khảo sát miễn phí — từ 5 triệu/m².`,
      `Nhà thấm mốc${at}? ${base} trọn gói, nghiệm thu ngâm nước. Gọi Sao Khuê 0909 075 668.`,
    ],
    electrical: [
      `${base}: thay điện nước âm tường, an toàn PCCC. Báo giá rõ từng hạng mục — 0909 075 668.`,
      `Sửa điện nước cũ${at}? ${base} uy tín, bảo hành 2 năm. Khảo sát miễn phí.`,
    ],
    structural: [
      `${base}: gia cố cột, dầm, tường nứt đúng kỹ thuật. Kỹ sư khảo sát trước khi thi công.`,
      `Tường nứt, sàn lún${at}? ${base} — đánh giá kết cấu miễn phí. Hotline 0909 075 668.`,
    ],
    roof: [
      `${base}: thay mái, chống thấm kỹ, vật liệu bền. BH mái 3–5 năm — khảo sát miễn phí.`,
      `Mái dột mỗi mùa mưa${at}? ${base} trọn gói. Sao Khuê 0909 075 668.`,
    ],
    general: [
      `${base}: chống thấm, gia cố trọn gói ${metaPriceHint("repair")}. Khảo sát miễn phí, BH 10 năm.`,
      `Nhà xuống cấp${at}? ${base} — báo giá từng hạng mục, không phát sinh. Gọi 0909 075 668.`,
      `${base} uy tín: sơn, lát, WC, điện nước. Tiết kiệm 20–40% so với xây mới.`,
    ],
  };
  return hints[sub];
}

const BUILD_DESC_VARIANTS = (kw: string, at: string, price: string) => [
  `${kw}${at}: thiết kế + thi công trọn gói ${price}. BH kết cấu 10 năm — 0909 075 668.`,
  `Xây nhà đẹp${at}? ${kw} một đầu mối, bàn giao đúng hạn. Khảo sát miễn phí — Sao Khuê.`,
  `${kw}${at} uy tín — giám sát móng, cốt thép từng giai đoạn. ${price}.`,
];

const RENOVATION_DESC_VARIANTS = (kw: string, at: string) => [
  `${kw}${at} — tiết kiệm 30–50%, đẹp như nhà mới. Báo giá minh bạch — 0909 075 668.`,
  `Nhà cũ${at}? ${kw} trọn gói, phối cảnh 3D trước thi công. Sao Khuê tư vấn miễn phí.`,
  `${kw}: nâng tầm không gian, tăng giá trị BĐS. Khảo sát & dự toán miễn phí.`,
];

/**
 * Meta description thu hút click — biến thể theo slug + hook theo subtopic.
 */
export function buildCtrMetaDescription(
  keyword: string,
  opts?: { intent?: MetaTitleIntent; slug?: string; batchTopic?: string; location?: string },
): string {
  const slug = opts?.slug ?? "";
  const intent = resolveMetaIntent(keyword, opts);
  const kw = titleCaseVi(keyword);
  const at = locationSuffix(keyword, opts?.location);
  const loc = opts?.location ?? "";

  let desc = "";

  if (intent === "repair") {
    const variants = repairDescVariants(kw, at, detectRepairSubtopic(slug));
    desc = variants[slugVariant(slug, variants.length)]!;
  } else if (intent === "build") {
    const variants = BUILD_DESC_VARIANTS(kw, at, metaPriceHint("build", loc, slug));
    desc = variants[slugVariant(slug, variants.length)]!;
  } else if (intent === "renovation") {
    const variants = RENOVATION_DESC_VARIANTS(kw, at);
    desc = variants[slugVariant(slug, variants.length)]!;
  } else if (intent === "pricing") {
    const label = titleCaseVi(stripPricingKeyword(keyword));
    const price = metaPriceHint("pricing", loc, slug);
    desc = `Bảng giá ${label} 2026${at}: ${price}. Khảo sát miễn phí, không phát sinh — Sao Khuê 0909 075 668.`;
  } else if (intent === "design") {
    desc = `${kw}${at}: phối cảnh 3D, tối ưu thông gió & ánh sáng. Tư vấn miễn phí — Kiến Trúc Sao Khuê.`;
  } else {
    desc = `${kw}${at} uy tín. Khảo sát miễn phí, báo giá rõ từng hạng mục — 0909 075 668.`;
  }

  return clipAtWord(desc, META_DESC_MAX);
}

function clipAtWord(text: string, maxLen: number): string {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (normalized.length <= maxLen) return normalized;
  const slice = normalized.slice(0, maxLen);
  const lastSpace = slice.lastIndexOf(" ");
  return (lastSpace > maxLen * 0.7 ? slice.slice(0, lastSpace) : slice).trimEnd();
}

const EXCERPT_TEMPLATES: Record<MetaTitleIntent, (kw: string, at: string) => string> = {
  repair: (kw, at) => `${kw}${at}: chống thấm trọn gói, khảo sát miễn phí — Sao Khuê BH 10 năm.`,
  renovation: (kw, at) => `${kw}${at}: cải tạo tiết kiệm, đẹp như nhà mới — báo giá rõ từng hạng mục.`,
  build: (kw, at) => `${kw}${at}: thi công trọn gói, bảo hành kết cấu 10 năm — 0909 075 668.`,
  pricing: (kw, at) => `${kw}${at}: bảng giá 2026 minh bạch, không phát sinh — Sao Khuê.`,
  design: (kw, at) => `${kw}${at}: phối cảnh 3D, tư vấn miễn phí — Kiến Trúc Sao Khuê.`,
  general: (kw, at) => `${kw}${at}: khảo sát miễn phí, báo giá rõ ràng — Sao Khuê 0909 075 668.`,
};

/** Excerpt ngắn gọn, khác meta description — dùng trên listing & OG fallback. */
export function buildCtrExcerpt(
  keyword: string,
  opts?: { intent?: MetaTitleIntent; slug?: string; batchTopic?: string; location?: string },
  maxLen = 180,
): string {
  const intent = resolveMetaIntent(keyword, opts);
  const at = locationSuffix(keyword, opts?.location);
  return clipAtWord(EXCERPT_TEMPLATES[intent](titleCaseVi(keyword), at), maxLen);
}

export const SITE_HOME = "https://www.kientrucsaokhue.com/";
export const SITE_FANPAGE = "https://www.facebook.com/dichvusuachuanha.caitaonhatrongoi";

export function slugifyAlt(focusKeyword: string): string {
  return focusKeyword
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d")
    .toLowerCase()
    .replace(/\./g, "")
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function imageFigure(
  src: string,
  focusKeyword: string,
  index: 1 | 2 | 3 | 4 | 5,
): string {
  const kw = focusKeyword.trim();
  return buildInlineImageFigure(src, kw, `${kw} — hình ${index}`);
}

/** Một liên kết về trang chủ (www) và hai liên kết nội bộ — tránh 3 anchor trùng homepage. */
export function homeLinkParagraph(intro = "Tham khảo thêm thông tin tại"): string {
  return `<p>${intro} <a href="${SITE_HOME}">Kiến Trúc Sao Khuê</a> — <a href="/dich-vu/xay-nha-tron-goi-tphcm">xây nhà trọn gói TPHCM</a>, <a href="/bao-gia">báo giá</a> và <a href="/dich-vu">dịch vụ</a> tại TP.HCM.</p>`;
}

export function seoCtaBlock(focusKeyword: string): string {
  const topic = focusKeyword.trim();
  const heading = topic.length > 42 ? "Liên hệ tư vấn" : `Liên hệ tư vấn ${topic}`;
  return `<h2>${heading}</h2>
<p>Nếu bạn đang cần tư vấn ${topic.length > 42 ? "xây dựng" : `<strong>${topic}</strong>`}, hãy liên hệ <strong>Kiến Trúc Sao Khuê</strong> để được tư vấn miễn phí và nhận báo giá chi tiết.</p>
<ul>
  <li><strong>Website:</strong> <a href="${SITE_HOME}">${SITE_HOME}</a></li>
  <li><strong>Fanpage:</strong> <a href="${SITE_FANPAGE}" rel="noopener noreferrer" target="_blank">${SITE_FANPAGE}</a></li>
  <li><strong>Hotline:</strong> 0909 075 668 · <strong>Email:</strong> ctyxaydungsaokhue@gmail.com</li>
  <li><strong>Địa chỉ:</strong> TP.HCM: 21 Đường 9B, KDC Gia Hoà, P. Phước Long · Đắk Lắk: Xuân Thạnh 2, Tây Hòa</li>
</ul>
<p>Hoặc để lại thông tin tại <a href="/lien-he">form liên hệ</a> — đội ngũ phản hồi trong giờ hành chính.</p>`;
}

export function faqSection(
  items: { q: string; a: string }[],
  heading = "FAQ — Câu hỏi thường gặp",
): string {
  const body = items
    .map((item) => `<h3>${item.q}</h3>\n<p>${item.a}</p>`)
    .join("\n");
  return `<h2>${heading}</h2>\n${body}`;
}

/** Gỡ khối FAQ khỏi HTML bài viết (h2 FAQ / Câu hỏi thường gặp → các cặp h3 + p). */
export function stripFaqSectionFromHtml(html: string): string {
  return html
    .replace(
      /<h2[^>]*>[^<]*(?:FAQ|Câu hỏi thường gặp)[^<]*<\/h2>[\s\S]*?(?=<h2\b|$)/gi,
      "",
    )
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
