/**
 * Static HTML prerender — Google/Facebook nhận nội dung ngay (mạnh hơn SPA thuần).
 * Chạy sau `vite build`.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  buildImageAlt,
  injectArticleToc,
  normalizeCategory,
  prepareArticleHtml,
  rewriteApexHostInHtml,
  rewriteRetiredHrefsInHtml,
  getFallbackPost,
  seedPosts,
} from "../../../lib/seed-content/src/index.ts";
import {
  defaultCategoryPages,
  defaultFaqs,
  defaultPageBanners,
} from "../src/lib/home-content.ts";
import { defaultNavMenu } from "../src/lib/menu.ts";
import { MAU_NHA_CATEGORIES } from "../src/lib/mau-nha.ts";
import {
  getMenuLeafSlug,
  postMatchesSubSlug,
} from "../src/lib/menu-posts.ts";
import { enhanceArticleHtml } from "./lib/prerender-utils.ts";
import {
  breadcrumbListJsonLd,
  buildFAQSchema,
  buildHowToSchema,
  buildPostBreadcrumbItems,
  extractFaqFromArticleHtml,
  extractHowToStepsFromArticleHtml,
  itemListJsonLd,
  stripPlainText,
} from "./lib/seo-prerender.ts";
import { getPostPublicPath } from "../src/lib/post-url.ts";
import {
  BAO_GIA_SEO_DESCRIPTION,
  BAO_GIA_SEO_TITLE,
  buildLocalBusinessSchema,
  buildWebSiteSchema,
  CAI_TAO_SEO_DESCRIPTION,
  CAI_TAO_SEO_TITLE,
  HOME_SEO_DESCRIPTION,
  HOME_SEO_H1,
  HOME_SEO_TITLE,
  THIET_KE_SEO_DESCRIPTION,
  THIET_KE_SEO_TITLE,
  XAY_MOI_SEO_DESCRIPTION,
  XAY_MOI_SEO_TITLE,
  XAY_NHA_SEO_DESCRIPTION,
  XAY_NHA_SEO_TITLE,
} from "../src/lib/seo.ts";
import { DEFAULT_GOOGLE_MAPS_LINK } from "../src/lib/social-links.ts";
import {
  buildHeadTags,
  buildJsonLdScript,
  escapeHtml,
  absoluteUrl,
  type PrerenderMeta,
} from "./lib/prerender-head.ts";
import type { SeedPost } from "../../../lib/seed-content/src/index.ts";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const distDir = join(scriptDir, "..", "dist", "public");
const SITE_URL = (process.env.SITE_URL ?? process.env.VITE_SITE_URL ?? "https://www.kientrucsaokhue.com").replace(
  /\/$/,
  "",
);

function resolveAbsoluteImage(url?: string | null): string | undefined {
  const trimmed = (url ?? "").trim();
  if (!trimmed) return undefined;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return absoluteUrl(SITE_URL, trimmed);
}

const BRAND = "CÔNG TY TNHH THIẾT KẾ VÀ XÂY DỰNG SAO KHUÊ";
const BRAND_SHORT = "Kiến Trúc Sao Khuê";
const DEFAULT_OG = `${SITE_URL}/images/og-sao-khue.jpg`;
const FOOTER_DESC =
  "Thiết kế và thi công nhà phố, biệt thự trọn gói tại TP.HCM và Đắk Lắk. Khảo sát miễn phí, báo giá minh bạch, bảo hành kết cấu 10 năm.";
const SITE_ADDRESS = "21 Đường 9B, KDC Gia Hoà, P. Phước Long, TP.HCM";
const SITE_BRANCH = "Xuân Thạnh 2, Tây Hòa, Đắk Lắk";
const SITE_PHONE = "+84909075668";
const SITE_EMAIL = "ctyxaydungsaokhue@gmail.com";

function globalBusinessJsonLd(): Record<string, unknown>[] {
  return [
    buildLocalBusinessSchema({
      name: BRAND_SHORT,
      url: SITE_URL,
      telephone: SITE_PHONE,
      email: SITE_EMAIL,
      image: DEFAULT_OG,
      address: SITE_ADDRESS,
      branchAddress: SITE_BRANCH,
      sameAs: [],
      description: FOOTER_DESC,
      openingHours: "Mo-Fr 08:00-17:30",
      mapsUrl: DEFAULT_GOOGLE_MAPS_LINK,
    }) as Record<string, unknown>,
    buildWebSiteSchema(BRAND_SHORT, SITE_URL) as Record<string, unknown>,
  ];
}

function withGlobalJsonLd(page: PrerenderPage): PrerenderPage {
  const base = globalBusinessJsonLd();
  const extra = page.jsonLd ?? [];
  return { ...page, jsonLd: [...base, ...extra] };
}

const SHELL_STYLE = `
  <style id="prerender-shell-style">
    .prerender-shell{max-width:52rem;margin:0 auto;padding:1.5rem 1.25rem 3rem;font-family:system-ui,sans-serif;line-height:1.65;color:#1e293b}
    .prerender-shell h1{font-size:1.75rem;color:#17579d;margin:0 0 1rem;line-height:1.25}
    .prerender-shell h2{font-size:1.25rem;color:#17579d;margin:1.5rem 0 .75rem}
    .prerender-shell p{margin:0 0 1rem}
    .prerender-shell a{color:#17579d;font-weight:600}
    .prerender-shell nav{margin:1rem 0;padding:0;list-style:none;display:flex;flex-wrap:wrap;gap:.5rem 1rem}
    .prerender-shell .excerpt{font-size:1.1rem;color:#475569;border-left:4px solid #e63946;padding-left:1rem;margin:1rem 0}
    .prerender-shell table{width:100%;border-collapse:collapse;margin:1rem 0;font-size:.9rem}
    .prerender-shell th,.prerender-shell td{border:1px solid #e2e8f0;padding:.5rem .75rem;text-align:left}
  </style>`;

type PrerenderPage = {
  path: string;
  meta: PrerenderMeta;
  bodyHtml: string;
  jsonLd?: Record<string, unknown>[];
};

const CATEGORY_PATHS: Record<string, keyof typeof defaultCategoryPages> = {
  "/gioi-thieu": "gioi-thieu",
  "/dich-vu": "dich-vu",
  "/cong-trinh": "cong-trinh",
  "/tin-tuc": "tin-tuc",
};

function shell(inner: string): string {
  return `${SHELL_STYLE}<div class="prerender-shell">${inner}</div>`;
}

function navHome(): string {
  return `<nav aria-label="Điều hướng">
    <a href="/">Trang chủ</a> ·
    <a href="/dich-vu/xay-nha-tron-goi-tphcm">Xây nhà trọn gói TPHCM</a> ·
    <a href="/dich-vu/thiet-ke-biet-thu">Thiết kế biệt thự</a> ·
    <a href="/dich-vu/xay-dung-biet-thu">Xây dựng biệt thự</a> ·
    <a href="/dich-vu">Dịch vụ</a> ·
    <a href="/bao-gia">Báo giá</a> ·
    <a href="/cong-trinh">Công trình</a> ·
    <a href="/tin-tuc">Tin tức</a> ·
    <a href="/lien-he">Liên hệ</a>
  </nav>`;
}

function buildStaticPages(): PrerenderPage[] {
  const pages: PrerenderPage[] = [
    {
      path: "/",
      meta: {
        title: HOME_SEO_TITLE,
        description: HOME_SEO_DESCRIPTION,
        path: "/",
        keywords:
          "thiết kế nhà phố tphcm, xây nhà phố, biệt thự, kiến trúc sao khuê",
        ogImage: DEFAULT_OG,
        ogImageAlt: `Đội ngũ ${BRAND_SHORT} — tư vấn thiết kế, thi công xây dựng và cải tạo nhà`,
      },
      bodyHtml: shell(`
        ${navHome()}
        <h1>${escapeHtml(HOME_SEO_H1)}</h1>
        <p>Công ty TNHH Thiết kế và Xây dựng Sao Khuê thi công nhà phố và biệt thự tại TP.HCM, Bình Dương, Đồng Nai. Khảo sát miễn phí, bảo hành kết cấu 10 năm. Hotline 0909 075 668. Xem <a href="/dich-vu/xay-nha-tron-goi-tphcm">dịch vụ xây nhà trọn gói</a>.</p>
        <h2>Về Sao Khuê</h2>
        <p>Văn phòng: <strong>21 Đường 9B, KDC Gia Hoà, P. Phước Long, TP.HCM</strong>. Đội ngũ kiến trúc sư và kỹ sư trực tiếp giám sát hiện trường — không bán thầu phụ trá hình. Vật tư ghi rõ trong hợp đồng; phát sinh chỉ khi chủ nhà đổi thiết kế hoặc chủng loại.</p>
        <p>Phù hợp chủ đất nhà phố hẻm, nhà mặt tiền kinh doanh, cải tạo nhà đang ở và xây mới chìa khóa trao tay. Xem vị trí trên <a href="https://maps.google.com/?q=21%20%C4%90%C6%B0%E1%BB%9Dng%209B%2C%20KDC%20Gia%20Ho%C3%A0%2C%20P.%20Ph%C6%B0%E1%BB%9Bc%20Long%2C%20TP.HCM" rel="noopener noreferrer" target="_blank">Google Maps</a>.</p>
        <h2>Dịch vụ chính</h2>
        <ul>
          <li><a href="/dich-vu/xay-nha-tron-goi-tphcm">Xây nhà trọn gói TP.HCM</a> — thô + hoàn thiện, đơn giá tham khảo 4,85–6,7 triệu/m².</li>
          <li><a href="/dich-vu/sua-nha-tron-goi-tphcm">Sửa nhà trọn gói TP.HCM</a> — làm mới, đổi công năng, gia cố; báo giá theo hạng mục.</li>
          <li><a href="/dich-vu/thiet-ke-biet-thu">Thiết kế biệt thự</a> · <a href="/dich-vu/xay-dung-biet-thu">Xây dựng biệt thự</a> — tân cổ điển, sân vườn, đơn giá tham khảo 5,5–8 triệu/m².</li>
          <li><a href="/dich-vu/xay-dung-phan-tho">Xây phần thô</a> · <a href="/dich-vu/thiet-ke-nha">Thiết kế nhà</a> · <a href="/dich-vu/cai-tao-nha-cu">Cải tạo nhà cũ</a>.</li>
        </ul>
        <h2>Công trình đã bàn giao</h2>
        <ul>
          <li><a href="/cong-trinh/xay-nha-pho-thuan-an">Nhà phố Thuận An</a></li>
          <li><a href="/cong-trinh/thiet-ke-nha-phong-cach-hien-dai">Nhà phố phong cách hiện đại</a></li>
          <li><a href="/cong-trinh/thiet-ke-nha-biet-thu-thu-duc">Biệt thự Thủ Đức</a></li>
          <li><a href="/cong-trinh">Xem toàn bộ công trình</a></li>
        </ul>
        <h2>Cách làm việc</h2>
        <ol>
          <li>Gửi ảnh / mô tả hiện trạng (Zalo hoặc form).</li>
          <li>Kỹ sư khảo sát miễn phí tại nhà.</li>
          <li>Dự toán từng hạng mục, chốt vật tư, ký hợp đồng.</li>
          <li>Thi công, nghiệm thu, kích hoạt bảo hành.</li>
        </ol>
        <p><a href="/bao-gia">Bảng báo giá &amp; máy tính chi phí</a> · <a href="/cong-trinh">Công trình đã bàn giao</a> · <a href="/lien-he">Liên hệ tư vấn</a></p>
        <h2>Câu hỏi thường gặp</h2>
        ${defaultFaqs
          .map(
            (f) =>
              `<h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(stripPlainText(f.a))}</p>`,
          )
          .join("\n        ")}
      `),
      jsonLd: [
        buildFAQSchema(
          defaultFaqs.map((f) => ({ q: f.q, a: stripPlainText(f.a) })),
        ),
      ],
    },
    {
      path: "/bao-gia",
      meta: {
        title: BAO_GIA_SEO_TITLE,
        description: BAO_GIA_SEO_DESCRIPTION,
        path: "/bao-gia",
        keywords: "báo giá xây nhà, đơn giá xây dựng, xây nhà trọn gói giá",
        ogImage: DEFAULT_OG,
        ogImageAlt: `Báo giá xây dựng 2026 — ${BRAND_SHORT}`,
      },
      bodyHtml: shell(`
        ${navHome()}
        <h1>Dự toán chi phí xây nhà</h1>
        <p>${escapeHtml(defaultPageBanners.pricing.subtitle)} Đơn giá tính theo m² sàn ở, chưa gồm tum, lửng và sân.</p>
        <h2>Báo giá xây nhà theo m²</h2>
        <ul>
          <li>Phần thô: 3,55–3,8 triệu/m².</li>
          <li>Trọn gói tiêu chuẩn: 4,85–5,5 triệu/m².</li>
          <li>Trọn gói khá: 5,5–6,0 triệu/m².</li>
          <li>Trọn gói cao cấp: 6,0–6,7 triệu/m² trở lên.</li>
        </ul>
        <h2>Chi phí phụ thuộc vào đâu</h2>
        <p>Loại nhà, số tầng, chiều rộng hẻm, móng, mái và các hạng mục thêm như lửng, sân thượng, ban công. Máy tính trên trang cho số tham khảo. Hợp đồng chốt sau khi khảo sát mặt bằng.</p>
        <p>Gói xây tại TP.HCM xem <a href="/dich-vu/xay-nha-tron-goi-tphcm">xây nhà trọn gói TP.HCM</a>. Nhà đang có thì xem <a href="/dich-vu/sua-nha-tron-goi-tphcm">sửa nhà trọn gói</a> hoặc <a href="/dich-vu/cai-tao-nha-cu">cải tạo nhà trọn gói</a>. <a href="/lien-he">Đặt lịch khảo sát</a> hoặc gọi 0909 075 668.</p>
      `),
    },
    {
      path: "/thiet-ke",
      meta: {
        title: THIET_KE_SEO_TITLE,
        description: THIET_KE_SEO_DESCRIPTION,
        path: "/thiet-ke",
        keywords: "thiết kế nhà phố, thiết kế biệt thự, thiết kế kiến trúc tphcm",
        ogImage: DEFAULT_OG,
        ogImageAlt: `Thiết kế kiến trúc nhà ở — ${BRAND_SHORT}`,
      },
      bodyHtml: shell(`
        ${navHome()}
        <h1>Thiết kế nhà phố TP.HCM</h1>
        <p>${escapeHtml(defaultPageBanners.thietKe.subtitle)}</p>
        <p><a href="/dich-vu/thiet-ke-nha">Thiết kế nhà phố</a> · <a href="/dich-vu/thiet-ke-biet-thu">Thiết kế biệt thự</a> · <a href="/lien-he">Đặt lịch tư vấn miễn phí</a></p>
      `),
    },
    {
      path: "/xay-moi",
      meta: {
        title: XAY_MOI_SEO_TITLE,
        description: XAY_MOI_SEO_DESCRIPTION,
        path: "/xay-moi",
        keywords: "kinh nghiệm xây nhà mới, nhà phố, biệt thự, nhà cấp 4",
        ogImage: DEFAULT_OG,
        ogImageAlt: `Kinh nghiệm xây nhà mới 2026 — ${BRAND_SHORT}`,
      },
      bodyHtml: shell(`
        ${navHome()}
        <h1>Kinh nghiệm xây nhà mới</h1>
        <p>${escapeHtml(defaultPageBanners.xayMoi.subtitle)}</p>
        <p><a href="/dich-vu/xay-nha-tron-goi-tphcm">Xây nhà trọn gói TP.HCM</a> · <a href="/dich-vu/xay-dung-biet-thu">Xây dựng biệt thự</a> · <a href="/bao-gia">Bảng báo giá</a> · <a href="/lien-he">Đặt lịch tư vấn miễn phí</a></p>
      `),
    },
    {
      path: "/xay-nha",
      meta: {
        title: XAY_NHA_SEO_TITLE,
        description: XAY_NHA_SEO_DESCRIPTION,
        path: "/xay-nha",
        keywords: "xây nhà chìa khóa trao tay, báo giá xây nhà phố, kiến trúc sao khuê",
        noindex: true,
        follow: true,
        ogImage: `${SITE_URL}/images/ads/hero-xay-nha.jpg`,
        ogImageAlt: XAY_NHA_SEO_TITLE,
      },
      bodyHtml: shell(`
        ${navHome()}
        <h1>Xây nhà trọn gói chìa khóa trao tay</h1>
        <p>${escapeHtml(XAY_NHA_SEO_DESCRIPTION)} <a href="/dich-vu/xay-nha-tron-goi-tphcm">Xem dịch vụ xây nhà trọn gói</a>.</p>
        <p>Hotline: <a href="tel:0909075668">0909 075 668</a> · <a href="/xay-nha#bao-gia">Nhận báo giá miễn phí</a></p>
      `),
    },
    {
      path: "/cai-tao-nha",
      meta: {
        title: CAI_TAO_SEO_TITLE,
        description: CAI_TAO_SEO_DESCRIPTION,
        path: "/cai-tao-nha",
        keywords: "cải tạo nhà phố tphcm, nâng tầng nhà phố, chống thấm nhà",
        noindex: true,
        follow: true,
        ogImage: `${SITE_URL}/images/ads/hero-cai-tao.jpg`,
        ogImageAlt: CAI_TAO_SEO_TITLE,
      },
      bodyHtml: shell(`
        ${navHome()}
        <h1>Cải tạo nhà phố TP.HCM</h1>
        <p>${escapeHtml(CAI_TAO_SEO_DESCRIPTION)} <a href="/dich-vu/sua-nha-tron-goi-tphcm">Xem dịch vụ sửa nhà trọn gói</a>.</p>
        <p>Hotline: <a href="tel:0909075668">0909 075 668</a> · <a href="/cai-tao-nha#bao-gia">Nhận báo giá miễn phí</a></p>
      `),
    },
    {
      path: "/lien-he",
      meta: {
        title: `Liên hệ ${BRAND_SHORT} | Hotline 0909 075 668`,
        description: defaultPageBanners.contact.subtitle,
        path: "/lien-he",
        keywords: "liên hệ xây dựng, báo giá xây nhà tphcm",
        ogImage: DEFAULT_OG,
        ogImageAlt: `Liên hệ ${BRAND_SHORT} — khảo sát và báo giá`,
      },
      bodyHtml: shell(`
        ${navHome()}
        <h1>${escapeHtml(defaultPageBanners.contact.title)}</h1>
        <p>${escapeHtml(defaultPageBanners.contact.subtitle)}</p>
        <p>Hotline: <a href="tel:0909075668">0909 075 668</a> · Email: ctyxaydungsaokhue@gmail.com</p>
      `),
    },
    {
      path: "/admin",
      meta: {
        title: "Quản trị website",
        description: "Khu vực quản trị nội bộ.",
        path: "/admin",
        noindex: true,
      },
      bodyHtml: shell(`<p>Khu vực quản trị nội bộ — đăng nhập để tiếp tục.</p>`),
    },
    {
      path: "/404",
      meta: {
        title: defaultPageBanners.notFound.title,
        description: defaultPageBanners.notFound.subtitle,
        path: "/404",
        noindex: true,
      },
      bodyHtml: shell(`
        ${navHome()}
        <h1>${escapeHtml(defaultPageBanners.notFound.title)}</h1>
        <p>${escapeHtml(defaultPageBanners.notFound.bodyText)}</p>
        <p><a href="/">Về trang chủ</a> · <a href="/lien-he">Liên hệ tư vấn</a></p>
      `),
    },
  ];

  for (const [path, key] of Object.entries(CATEGORY_PATHS)) {
    const cat = defaultCategoryPages[key];
    pages.push({
      path,
      meta: {
        title: `${cat.title} | ${BRAND_SHORT}`,
        description: cat.description,
        path,
        keywords: `${cat.title}, xây dựng tphcm, ${BRAND_SHORT}`,
        ogImage: DEFAULT_OG,
      },
      bodyHtml: shell(`
        ${navHome()}
        <h1>${escapeHtml(cat.title)}</h1>
        <p>${escapeHtml(cat.description)}</p>
        <p>${cat.highlights.map((h) => escapeHtml(h)).join(" · ")}</p>
      `),
    });
  }

  pages.push({
    path: "/mau-nha",
    meta: {
      title: `Mẫu nhà hiện đại — cấp 4, 2 tầng, 3 tầng | ${BRAND_SHORT}`,
      description:
        "Catalog mẫu nhà hiện đại Sao Khuê: nhà cấp 4, nhà phố 2–4 tầng, biệt thự, nhà ống. Ảnh thực tế — bấm danh mục để xem list mẫu.",
      path: "/mau-nha",
      keywords: "mẫu nhà hiện đại, mẫu nhà cấp 4, mẫu nhà phố 2 tầng",
      ogImage: `${SITE_URL}${MAU_NHA_CATEGORIES[0]?.cover ?? "/images/hero-1.jpg"}`,
      ogImageAlt: `Mẫu nhà hiện đại — ${BRAND_SHORT}`,
    },
    bodyHtml: shell(`
      ${navHome()}
      <h1>Mẫu nhà hiện đại</h1>
      <p>Chọn loại nhà để xem list mẫu ảnh thực tế.</p>
      <nav>${MAU_NHA_CATEGORIES.map((c) => `<a href="/mau-nha/${c.slug}">${escapeHtml(c.title)}</a>`).join(" · ")}</nav>
    `),
  });

  for (const cat of MAU_NHA_CATEGORIES) {
    pages.push({
      path: `/mau-nha/${cat.slug}`,
      meta: {
        title: `${cat.title} đẹp hiện đại | ${BRAND_SHORT}`,
        description: cat.description,
        path: `/mau-nha/${cat.slug}`,
        keywords: `${cat.title}, mẫu nhà hiện đại`,
        ogImage: `${SITE_URL}${cat.cover}`,
        ogImageAlt: `${cat.title} — ${BRAND_SHORT}`,
      },
      bodyHtml: shell(`
        ${navHome()}
        <h1>${escapeHtml(cat.title)}</h1>
        <p>${escapeHtml(cat.description)}</p>
        <ul>
          ${cat.models
            .map(
              (m) =>
                `<li><a href="/mau-nha/${cat.slug}/${m.slug}">${escapeHtml(m.name)}</a> — ${escapeHtml(m.size)}</li>`,
            )
            .join("\n          ")}
        </ul>
      `),
    });
    for (const model of cat.models) {
      pages.push({
        path: `/mau-nha/${cat.slug}/${model.slug}`,
        meta: {
          title: `${model.name} — ${model.size} | ${BRAND_SHORT}`,
          description: `${model.name} (${model.size}, phong cách ${model.style}). Nhận báo giá xây nhà trọn gói tại Sao Khuê.`,
          path: `/mau-nha/${cat.slug}/${model.slug}`,
          keywords: `${model.name}, ${cat.title}, mẫu nhà hiện đại`,
          ogImage: `${SITE_URL}${model.image}`,
          ogImageAlt: `${model.name} — ${BRAND_SHORT}`,
        },
        bodyHtml: shell(`
          ${navHome()}
          <h1>${escapeHtml(model.name)}</h1>
          <p>${escapeHtml(model.size)} · ${escapeHtml(model.style)}</p>
          <p><a href="/mau-nha/${cat.slug}">Xem tất cả ${escapeHtml(cat.shortTitle)}</a> · <a href="/xay-nha#bao-gia">Nhận báo giá</a></p>
        `),
      });
    }
  }

  return pages;
}

function buildMenuSubPages(
  posts: SeedPost[],
  reservedPaths: ReadonlySet<string>,
): PrerenderPage[] {
  const pages: PrerenderPage[] = [];

  for (const section of defaultNavMenu) {
    if (!section.children?.length || !section.category) continue;

    for (const child of section.children) {
      const path = child.href;
      if (reservedPaths.has(path)) continue;
      const leaf = getMenuLeafSlug(path);
      const matched = posts.filter((p) =>
        postMatchesSubSlug(p, leaf, defaultNavMenu),
      );
      const primary = matched[0];
      const description =
        primary?.metaDescription?.trim() ||
        primary?.excerpt ||
        `${child.title} — ${BRAND_SHORT}`;

      const jsonLd: Record<string, unknown>[] = [];
      if (matched.length > 0) {
        jsonLd.push(
          itemListJsonLd(
            matched.map((p) => ({
              name: p.title,
              path: getPostPublicPath(p),
            })),
            SITE_URL,
            child.title,
          ),
        );
      }

      pages.push({
        path,
        meta: {
          title: `${child.title} | ${BRAND_SHORT}`,
          description,
          path,
          keywords: primary?.metaKeywords?.trim(),
          ogImage: primary?.imageUrl ?? DEFAULT_OG,
        },
        jsonLd: jsonLd.length > 0 ? jsonLd : undefined,
        bodyHtml: shell(`
          ${navHome()}
          <h1>${escapeHtml(child.title)}</h1>
          ${primary?.excerpt ? `<p class="excerpt">${escapeHtml(primary.excerpt)}</p>` : `<p>${escapeHtml(description)}</p>`}
          ${
            primary
              ? `<p><a href="/bai-viet/${primary.slug}">Đọc chi tiết: ${escapeHtml(primary.title)}</a></p>`
              : ""
          }
          ${
            matched.length > 1
              ? `<h2>Bài viết liên quan</h2><ul>${matched
                  .slice(1)
                  .map(
                    (p) =>
                      `<li><a href="${escapeHtml(getPostPublicPath(p))}">${escapeHtml(p.title)}</a></li>`,
                  )
                  .join("")}</ul>`
              : ""
          }
        `),
      });
    }
  }

  return pages;
}

function buildPostPages(posts: PrerenderPost[]): PrerenderPage[] {
  return posts.map((post) => {
    const path = getPostPublicPath(post);
    const title = post.metaTitle?.trim() || `${post.title} | ${BRAND_SHORT}`;
    const description = post.metaDescription?.trim() || post.excerpt || "";
    const imageAlt =
      post.imageAlt?.trim() ||
      buildImageAlt({ slug: post.slug, metaKeywords: post.metaKeywords });
    const imageCaption = post.imageCaption?.trim() || imageAlt;
    const articleContent = post.content ?? "";
    const { html: prepared } = prepareArticleHtml(articleContent, {
      imageUrl: post.imageUrl,
      imageAlt,
      imageCaption,
    });
    const contentHtml = rewriteApexHostInHtml(
      rewriteRetiredHrefsInHtml(enhanceArticleHtml(injectArticleToc(prepared), imageAlt)),
    );
    const crumbs = buildPostBreadcrumbItems(post);
    const crumbNav = crumbs
      .map(
        (c, i) =>
          i === crumbs.length - 1
            ? escapeHtml(c.name)
            : `<a href="${escapeHtml(c.path)}">${escapeHtml(c.name)}</a>`,
      )
      .join(" › ");
    const wordCount = stripPlainText(articleContent)
      .split(/\s+/)
      .filter(Boolean).length;
    const sectionPath =
      crumbs.length >= 3 ? crumbs[crumbs.length - 2]?.path : `/${post.category}`;

    const postFaq = extractFaqFromArticleHtml(post.content ?? "");
    const editorialCreatedAt = getFallbackPost(post.slug)?.createdAt;
    const publishedAt = post.createdAt ?? editorialCreatedAt ?? "2026-01-15T00:00:00.000Z";
    const published = publishedAt.slice(0, 10);
    const editorialUpdatedAt = getFallbackPost(post.slug)?.updatedAt;
    const modified = (post.updatedAt ?? editorialUpdatedAt ?? publishedAt).slice(0, 10);
    const isTurnkey = post.slug === "xay-nha-tron-goi-tphcm";
    const isRepair = post.slug === "sua-nha-tron-goi-tphcm";
    const isVillaDesign = post.slug === "thiet-ke-biet-thu";
    const isVillaBuild = post.slug === "xay-dung-biet-thu";
    const isVillaService = isVillaDesign || isVillaBuild;
    const pageSchema =
      isRepair || isTurnkey || isVillaService
        ? {
            "@context": "https://schema.org",
            "@type": "Service",
            name: isTurnkey
              ? "Xây nhà trọn gói TPHCM"
              : isVillaDesign
                ? "Thiết kế biệt thự"
                : isVillaBuild
                  ? "Xây dựng biệt thự"
                  : post.title,
            serviceType: isTurnkey
              ? "Xây nhà trọn gói TPHCM"
              : isVillaDesign
                ? "Thiết kế biệt thự"
                : isVillaBuild
                  ? "Xây dựng biệt thự"
                  : "Sửa nhà trọn gói",
            description,
            url: absoluteUrl(SITE_URL, path),
            dateModified: modified,
            image: resolveAbsoluteImage(post.imageUrl)
              ? [resolveAbsoluteImage(post.imageUrl)!]
              : undefined,
            provider: {
              "@type": "HomeAndConstructionBusiness",
              name: BRAND,
              telephone: "+84909075668",
              openingHours: "Mo-Sa 08:00-17:30",
              address: isVillaService
                ? {
                    "@type": "PostalAddress",
                    streetAddress: "21 Đường 9B, KDC Gia Hoà, P. Phước Long",
                    addressLocality: "TP.HCM",
                    addressRegion: "Hồ Chí Minh",
                    addressCountry: "VN",
                  }
                : {
                    "@type": "PostalAddress",
                    streetAddress: "21 Đường 9B, KDC Gia Hoà, P. Phước Long",
                    addressLocality: "TP.HCM",
                    addressRegion: "Hồ Chí Minh",
                    addressCountry: "VN",
                  },
            },
            areaServed: { "@type": "City", name: "Thành phố Hồ Chí Minh" },
            offers: isTurnkey
              ? {
                  "@type": "AggregateOffer",
                  priceCurrency: "VND",
                  lowPrice: 4850000,
                  highPrice: 6700000,
                  unitText: "m² sàn ở",
                  description:
                    "Đơn giá tham khảo mỗi m² sàn ở. Chưa gồm móng cọc, mái, phụ phí hẻm và lệ phí.",
                  url: absoluteUrl(SITE_URL, path),
                }
                : isRepair
                ? {
                    "@type": "AggregateOffer",
                    priceCurrency: "VND",
                    lowPrice: 1500000,
                    highPrice: 15000000,
                    unitText: "m² sàn",
                    description:
                      "Đơn giá tham khảo theo m² sàn (sơn lát nhẹ đến cải tạo toàn căn). Bóc theo hạng mục sau khảo sát.",
                    url: absoluteUrl(SITE_URL, path),
                  }
                : isVillaBuild
                  ? {
                      "@type": "AggregateOffer",
                      priceCurrency: "VND",
                      lowPrice: 5500000,
                      highPrice: 8000000,
                      unitText: "m² sàn ở",
                      description:
                        "Đơn giá tham khảo mỗi m² sàn biệt thự. Chưa gồm sân, hàng rào, hồ và phào chỉ.",
                      url: absoluteUrl(SITE_URL, path),
                    }
                  : undefined,
          }
        : {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description,
            image: resolveAbsoluteImage(post.imageUrl)
              ? [resolveAbsoluteImage(post.imageUrl)!]
              : undefined,
            datePublished: published,
            dateModified: modified,
            inLanguage: "vi-VN",
            wordCount: wordCount > 0 ? wordCount : undefined,
            author: { "@type": "Organization", name: BRAND },
            mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(SITE_URL, path) },
          };
    const jsonLd = [
      pageSchema,
      breadcrumbListJsonLd(crumbs, SITE_URL),
      ...(postFaq.length > 0 ? [buildFAQSchema(postFaq)] : []),
      ...(isTurnkey
        ? [
            buildHowToSchema(
              "Quy trình xây nhà trọn gói TPHCM",
              extractHowToStepsFromArticleHtml(post.content ?? ""),
            ),
          ].filter((schema) => schema.step.length >= 3)
        : []),
    ];

    return {
      path,
      meta: {
        title,
        description,
        path,
        keywords: post.metaKeywords?.trim(),
        ogImage: resolveAbsoluteImage(post.imageUrl) || DEFAULT_OG,
        ogImageAlt: imageAlt,
        ogType: "article",
        publishedTime: publishedAt,
        modifiedTime: post.updatedAt ?? editorialUpdatedAt ?? publishedAt,
        noindex: Boolean(post.noindex),
      },
      bodyHtml: shell(`
        ${navHome()}
        <nav aria-label="Breadcrumb">${crumbNav}</nav>
        <h1>${escapeHtml(post.title)}</h1>
        ${post.excerpt ? `<p class="excerpt">${escapeHtml(post.excerpt)}</p>` : ""}
        <div class="prose-article">${contentHtml}</div>
        <p><a href="${escapeHtml(sectionPath)}">← Xem tất cả bài trong mục này</a></p>
        <p><strong><a href="/lien-he">Liên hệ ${escapeHtml(BRAND_SHORT)}</a></strong> — khảo sát &amp; báo giá miễn phí.</p>
      `),
      jsonLd,
    };
  });
}

function injectPage(template: string, page: PrerenderPage): string {
  let html = template.replace(/<title>[^<]*<\/title>/i, "");
  html = html.replace(
    /<meta\s+name="description"[^>]*>/i,
    "",
  );
  html = html.replace(/<meta\s+name="keywords"[^>]*>/i, "");
  html = html.replace(/<meta\s+name="robots"[^>]*>/i, "");
  html = html.replace(/<link\s+rel="canonical"[^>]*>/i, "");
  html = html.replace(/<meta\s+property="og:[^"]+"[^>]*>/gi, "");
  html = html.replace(/<meta\s+name="twitter:[^"]+"[^>]*>/gi, "");

  const headInject = [
    buildHeadTags(page.meta, SITE_URL),
    ...(page.jsonLd?.map((j) => buildJsonLdScript(j)) ?? []),
  ].join("\n    ");

  html = html.replace("</head>", `    ${headInject}\n  </head>`);
  html = html.replace(
    /<div id="root"><\/div>/,
    `<div id="root">${page.bodyHtml}</div>`,
  );
  return html;
}

function writePage(template: string, page: PrerenderPage, outRoot: string) {
  const filePath =
    page.path === "/"
      ? join(outRoot, "index.html")
      : join(outRoot, page.path.slice(1), "index.html");

  mkdirSync(dirname(filePath), { recursive: true });
  writeFileSync(filePath, injectPage(template, page), "utf8");
}

type PrerenderPost = SeedPost & { createdAt?: string; updatedAt?: string };

const seedBySlug = new Map(seedPosts.map((p) => [p.slug, p]));

function isStaleSeoMeta(metaTitle: string, metaDescription: string): boolean {
  const title = metaTitle.trim();
  const desc = metaDescription.trim();
  if (!title && !desc) return true;
  if (/^Dịch vụ .+:( khảo sát| uy tín)/i.test(desc)) return true;
  if (/^Dịch vụ .+ tại .+:( khảo sát| uy tín)/i.test(desc)) return true;
  if (/,\s*,/.test(desc)) return true;
  if (/\| Sao Khuê$/i.test(title) && !/—/.test(title)) return true;
  if (title.includes("…")) return true;
  return false;
}

function rowNeedsSeedSeo(row: PrerenderPost): boolean {
  if (isStaleSeoMeta(row.metaTitle ?? "", row.metaDescription ?? "")) return true;
  const content = row.content ?? "";
  if (content.includes("Sao Khuê ở TP.HCM")) return true;
  if (/https?:\/\/(?!www\.)kientrucsaokhue\.com/i.test(content)) return true;
  if (/245\/[58]\s*Bình Lợi|kientrucsaokhue@gmail\.com|36 Đường 27|làm đúng từ khảo sát, không từ giá mạng|Từ khóa tìm kiếm phổ biến/i.test(content)) {
    return true;
  }
  return false;
}

function mergeSeedSeo(row: PrerenderPost): PrerenderPost {
  const seed = seedBySlug.get(row.slug);
  if (!seed) return row;
  if (
    row.slug === "sua-nha-tron-goi-tphcm" ||
    row.slug === "xay-nha-tron-goi-tphcm" ||
    row.slug === "mau-nha-pho-2-tang-binh-duong"
  ) {
    return {
      ...row,
      title: seed.title,
      excerpt: seed.excerpt,
      content: seed.content,
      imageUrl: seed.imageUrl,
      imageAlt: seed.imageAlt,
      imageCaption: seed.imageCaption,
      metaTitle: seed.metaTitle,
      metaDescription: seed.metaDescription,
      metaKeywords: seed.metaKeywords,
      updatedAt: getFallbackPost(row.slug)?.updatedAt ?? row.updatedAt,
      noindex: seed.noindex ?? row.noindex,
    };
  }
  if (!rowNeedsSeedSeo(row)) {
    const seedImage = seed.imageUrl ?? "";
    if (seedImage.includes("/images/nha-2-tang/") || seedImage.includes("/images/nha-cap-4/")) {
      return {
        ...row,
        imageUrl: seed.imageUrl,
        imageAlt: seed.imageAlt || row.imageAlt,
        imageCaption: seed.imageCaption || row.imageCaption,
        noindex: seed.noindex ?? row.noindex,
      };
    }
    return { ...row, noindex: seed.noindex ?? row.noindex };
  }
  const seedImage = seed.imageUrl ?? "";
  const useSeedImage =
    seedImage.includes("/images/nha-2-tang/") ||
    seedImage.includes("/images/nha-cap-4/") ||
    (row.imageUrl ?? "").includes("/images/thuc-te/");
  return {
    ...row,
    excerpt: seed.excerpt || row.excerpt,
    content: seed.content || row.content,
    imageUrl: useSeedImage ? seed.imageUrl : row.imageUrl || seed.imageUrl,
    imageAlt: seed.imageAlt || row.imageAlt,
    imageCaption: seed.imageCaption || row.imageCaption,
    metaTitle: seed.metaTitle || row.metaTitle,
    metaDescription: seed.metaDescription || row.metaDescription,
    metaKeywords: seed.metaKeywords || row.metaKeywords,
    noindex: seed.noindex ?? row.noindex,
  };
}

async function loadPostsForPrerender(): Promise<PrerenderPost[]> {
  // Vercel build: tránh kết nối DB (pg/ssl) — dùng seed. Bật PRERENDER_USE_DB=1 nếu cần.
  if (process.env.VERCEL && process.env.PRERENDER_USE_DB !== "1") {
    return seedPosts;
  }

  const conn =
    process.env.DATABASE_URL ?? process.env.SUPABASE_DATABASE_URL ?? "";
  if (!conn) return seedPosts;

  try {
    const { db, postsTable } = await import("@workspace/db");
    const rows = await db.select().from(postsTable);
    if (rows.length === 0) return seedPosts;
    return rows.map((r) =>
      mergeSeedSeo({
        slug: r.slug,
        title: r.title,
        category: r.category,
        excerpt: r.excerpt,
        content: r.content,
        imageUrl: r.imageUrl,
        imageAlt: r.imageAlt,
        imageCaption: r.imageCaption,
        metaTitle: r.metaTitle || undefined,
        metaDescription: r.metaDescription || undefined,
        metaKeywords: r.metaKeywords || undefined,
        createdAt: r.createdAt?.toISOString(),
        updatedAt: r.updatedAt?.toISOString(),
      }),
    );
  } catch (err) {
    console.warn("[prerender] DB unavailable, using seed posts:", err);
    return seedPosts;
  }
}

async function main() {
  const templatePath = join(distDir, "index.html");
  const template = readFileSync(templatePath, "utf8");
  const posts = await loadPostsForPrerender();
  const staticPages = buildStaticPages();
  const reservedPaths = new Set(staticPages.map((page) => page.path));
  const pages = [
    ...staticPages,
    ...buildMenuSubPages(posts, reservedPaths),
    ...buildPostPages(posts),
  ];

  for (const page of pages) {
    writePage(template, withGlobalJsonLd(page), distDir);
  }

  const notFoundPage = pages.find((p) => p.path === "/404");
  if (notFoundPage) {
    writeFileSync(
      join(distDir, "404.html"),
      injectPage(template, withGlobalJsonLd(notFoundPage)),
      "utf8",
    );
  }

  console.log(`[prerender] Wrote ${pages.length} HTML pages + 404.html → ${distDir}`);
  console.log(`[prerender] Site URL: ${SITE_URL}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
