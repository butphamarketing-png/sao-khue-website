import { getPostPublicPathFromSlug } from "./post-url";
import {
  getPostPublicPath,
  HUB_CAI_TAO,
  HUB_SUA_NHA,
  HUB_XAY_NHA,
  normalizeCategory,
  seedPosts,
  shouldNoindexPostSlug,
} from "@workspace/seed-content";

/**
 * Old WordPress URLs indexed by Google (root-level slugs, no /bai-viet/ prefix).
 * Maps legacy slug → new canonical path.
 */
export const LEGACY_SLUG_REDIRECTS: Record<string, string> = {
  // Google / bookmarks — sửa nhà trọn gói (bài riêng, không trùng /dich-vu/sua-chua-nha)
  "sua-nha-tron-goi-tphcm": "/dich-vu/sua-nha-tron-goi-tphcm",
  "sua-nha-tron-goi": "/dich-vu/sua-nha-tron-goi-tphcm",
  "sua-chua-nha-tron-goi": HUB_SUA_NHA,
  "dich-vu-sua-nha-tron-goi-sao-khue": HUB_SUA_NHA,
  "sua-nha-tphcmsua-nha-gia-re-ho-chi-minh": HUB_SUA_NHA,
  "sua-nha-tphcm": HUB_SUA_NHA,
  "sua-nha-gia-re-ho-chi-minh": HUB_SUA_NHA,
  "bang-bao-gia-sua-chua-nha-tron-goi-tai-tp-hcm": HUB_SUA_NHA,
  "don-gia-sua-chua-nha-moi-nhat-tai-tp-hcm-nam-2023": HUB_SUA_NHA,
  "bao-gia-sua-nha-tron-goi-tphcm": HUB_SUA_NHA,
  "sua-nha-tron-goi-anh-thuan-thanh-pho-thu-duc": HUB_SUA_NHA,
  "mot-so-hinh-anh-cai-tao-nha-tai-kien-truc-sao-khue": HUB_CAI_TAO,
  "quy-trinh-xay-dung": "/tin-tuc/quy-trinh-xay-nha-tron-goi-a-z",

  // Xây nhà trọn gói
  "xay-nha-tron-goi-tphcm": HUB_XAY_NHA,
  "xay-nha-tron-goi": HUB_XAY_NHA,
  "xay-dung-nha-dep": HUB_XAY_NHA,
  "xay-dung-nha-dep-tphcm": HUB_XAY_NHA,
  "xay-dung-nha-tron-goi": HUB_XAY_NHA,
  "xay-dung-nha-tron-goi-tphcm": HUB_XAY_NHA,
  "xay-nha-tron-goi-binh-duong": "/dich-vu/xay-nha-tron-goi-binh-duong",
  "xay-nha-tron-goi-dong-nai": "/dich-vu/xay-nha-tron-goi-dong-nai",
  "xay-nha-tai-tp-hcm": HUB_XAY_NHA,
  "xay-nha-tron-goi-gia-re-tphcm": HUB_XAY_NHA,

  // Top-level service shortcuts
  "thiet-ke-nha": "/dich-vu/thiet-ke-nha",
  "xay-dung-phan-tho": "/dich-vu/xay-dung-phan-tho",
  "sua-chua-nha": HUB_SUA_NHA,
  "nang-tang-nha-pho": "/dich-vu/nang-tang-nha-pho",
  "hoan-thien-nha": "/dich-vu/hoan-thien-nha",
  "khuyen-mai-xay-dung": "/dich-vu/khuyen-mai",

  // Giới thiệu
  "ve-chung-toi": "/bai-viet/ve-chung-toi",
  "gioi-thieu-cong-ty": "/bai-viet/ve-chung-toi",
  "tam-nhin-su-menh": "/bai-viet/tam-nhin-su-menh-gia-tri-cot-loi",
  "tam-nhin-su-menh-gia-tri-cot-loi": "/bai-viet/tam-nhin-su-menh-gia-tri-cot-loi",
  "nang-luc-va-doi-ngu-nhan-su": "/bai-viet/nang-luc-va-doi-ngu-nhan-su",
  "so-do-to-chuc": "/bai-viet/so-do-to-chuc",
  "hoat-dong-sao-khue": "/bai-viet/hoat-dong-sao-khue",
  "tuyen-dung": "/bai-viet/tuyen-dung",

  // WordPress taxonomy / archives
  "category": "/dich-vu",
  "tag": "/tin-tuc",
  "author": "/bai-viet/ve-chung-toi",
  "danh-muc": "/tin-tuc",

  // Common typos / old paths
  "gioi-thieu-ve-chung-toi": "/bai-viet/ve-chung-toi",
  "cong-ty-xay-dung-nha-pho-uy-tin-tphcm": "/tin-tuc/cong-ty-xay-dung-nha-pho-uy-tin-tphcm",
  "bao-gia-xay-nha-tron-goi-moi-nhat-tphcm": HUB_XAY_NHA,
  "nha-thau-xay-nha-tron-goi-tphcm": HUB_XAY_NHA,
  "xay-nha-moi": HUB_XAY_NHA,
  "bao-gia-xay-nha-moi": HUB_XAY_NHA,
  "thiet-ke-thi-cong-nha-pho-dong-nai": "/tin-tuc/thiet-ke-thi-cong-nha-pho-dong-nai",
  "thi-cong-nha-pho-dong-nai": "/tin-tuc/thiet-ke-thi-cong-nha-pho-dong-nai",
  "lien-he-ngay": "/lien-he",
  "bang-bao-gia": "/bao-gia",
  "kinh-nghiem-xay-dung": "/tin-tuc",
};

/** Seed post slugs — old WP often linked posts at /{slug} instead of /bai-viet/{slug}. */
export const KNOWN_POST_SLUGS = new Set([
  "sua-nha-tron-goi-tphcm",
  "xay-nha-tron-goi-tphcm",
  "xay-nha-tron-goi-binh-duong",
  "xay-nha-tron-goi-dong-nai",
  "sua-chua-nha-tphcm",
  "xay-dung-phan-tho",
  "thiet-ke-nha",
  "nang-tang-nha-pho",
  "hoan-thien-nha",
  "khuyen-mai-xay-dung",
  "so-do-to-chuc",
  "ve-chung-toi",
  "tam-nhin-su-menh-gia-tri-cot-loi",
  "nang-luc-va-doi-ngu-nhan-su",
  "hoat-dong-sao-khue",
  "tuyen-dung",
  "xay-nha-pho-binh-thanh",
  "xay-nha-pho-thuan-an",
  "sua-nha-quan-3",
  "thiet-ke-nha-biet-thu-thu-duc",
  "thiet-ke-nha-phong-cach-hien-dai",
  "cam-nang-xay-nha-2026",
  "luat-xay-dung-moi-nhat",
  "phong-thuy-nha-o",
  "cong-ty-xay-dung-nha-pho-uy-tin-tphcm",
  "cong-ty-xay-dung-tphcm",
  "bao-gia-xay-nha-tron-goi-moi-nhat-tphcm",
  "mau-nha-pho-2-tang-binh-duong",
  "thiet-ke-thi-cong-nha-pho-dong-nai",
  "thiet-ke-biet-thu-thu-duc",
  "thiet-ke-nha-biet-thu-thu-duc",
]);

/** Slug bài cũ (WordPress) → slug bài hiện tại trong DB/seed */
export const POST_SLUG_ALIASES: Record<string, string> = {
  "xay-dung-nha-dep": "xay-nha-tron-goi-tphcm",
  "xay-dung-nha-dep-tphcm": "xay-nha-tron-goi-tphcm",
  "xay-dung-nha-tron-goi": "xay-nha-tron-goi-tphcm",
  "xay-dung-nha-tron-goi-tphcm": "xay-nha-tron-goi-tphcm",
  "thiet-ke-biet-thu-thu-duc": "thiet-ke-nha-biet-thu-thu-duc",
};

export function resolvePostSlugAlias(slug: string): string {
  const normalized = slug.replace(/^\/+|\/+$/g, "").toLowerCase();
  return POST_SLUG_ALIASES[normalized] ?? slug;
}

/** Redirect cho /bai-viet/{slug-cũ} (Google, bookmark) */
export function resolveBaiVietLegacyRedirect(slug: string): string | null {
  const normalized = slug.replace(/^\/+|\/+$/g, "").toLowerCase();
  if (!normalized) return null;

  if (LEGACY_SLUG_REDIRECTS[normalized]) {
    return LEGACY_SLUG_REDIRECTS[normalized];
  }

  const alias = POST_SLUG_ALIASES[normalized];
  if (alias) {
    return getPostPublicPathFromSlug(alias);
  }

  if (KNOWN_POST_SLUGS.has(normalized)) {
    return getPostPublicPathFromSlug(normalized);
  }

  return null;
}

export function resolveLegacyPath(slug: string): string | null {
  const normalized = slug.replace(/^\/+|\/+$/g, "").toLowerCase();
  if (!normalized || normalized.includes("/")) return null;

  if (LEGACY_SLUG_REDIRECTS[normalized]) {
    return LEGACY_SLUG_REDIRECTS[normalized];
  }

  if (KNOWN_POST_SLUGS.has(normalized)) {
    return getPostPublicPathFromSlug(normalized);
  }

  // Heuristic: long hyphenated slugs were usually WP posts / tin tức
  if (normalized.split("-").length >= 3) {
    return getPostPublicPathFromSlug(normalized);
  }

  return null;
}

const STATIC_PATH_REDIRECTS: [string, string][] = [
  ["/gioi-thieu", "/bai-viet/ve-chung-toi"],
  ["/kinh-nghiem", "/tin-tuc"],
  ["/kinh-nghiem-xay-dung", "/tin-tuc"],
  ["/contact", "/lien-he"],
  ["/about", "/bai-viet/ve-chung-toi"],
  ["/services", "/dich-vu"],
  ["/projects", "/cong-trinh"],
  ["/pricing", "/bao-gia"],
  ["/du-an", "/cong-trinh"],
  ["/bai-viet/thiet-ke-biet-thu-thu-duc", "/cong-trinh/thiet-ke-nha-biet-thu-thu-duc"],
  ["/dich-vu/thiet-ke-nha-pho-hien-dai-tphcm", "/tin-tuc/thiet-ke-nha-pho-hien-dai-tphcm"],
  ["/adminbp", "/admin"],
  // WordPress category archives still indexed
  ["/danh-muc", "/tin-tuc"],
  ["/danh-muc/bao-gia", "/bao-gia"],
  ["/danh-muc/bao-gia/xay-nha-tron-goi", HUB_XAY_NHA],
  ["/category/bao-gia", "/bao-gia"],
  ["/category/xay-nha-tron-goi", HUB_XAY_NHA],
  ["/category/sua-chua-nha", HUB_SUA_NHA],
  ["/dich-vu/xay-nha-tron-goi", HUB_XAY_NHA],
  ["/dich-vu/xay-nha-tron-goi-tphcm-2026", HUB_XAY_NHA],
  ["/tin-tuc/xay-nha-tron-goi-tphcm", "/tin-tuc/xay-nha-tron-goi-tphcm-2026"],
  ["/dich-vu/sua-chua-nha-tphcm", HUB_SUA_NHA],
  ["/dich-vu/sua-chua-nha", HUB_SUA_NHA],
  ["/dich-vu/cong-ty-xay-dung-tphcm", "/tin-tuc/cong-ty-xay-dung-tphcm"],
  ["/dich-vu/cong-ty-xay-dung-nha-pho-uy-tin-tphcm", "/tin-tuc/cong-ty-xay-dung-nha-pho-uy-tin-tphcm"],
  ["/dich-vu/khuyen-mai-xay-dung", "/dich-vu/khuyen-mai"],
  // GSC ghosts — soft-200 homepage; 301 về bài/hub thật
  ["/tin-tuc/xay-nha-tron-goi-quan-binh-thanh", HUB_XAY_NHA],
  ["/xay-nha-tron-goi-quan-binh-thanh", HUB_XAY_NHA],
  ["/tin-tuc/thiet-ke-nha-cap-4-dak-lak", "/tin-tuc/thiet-ke-nha-dep-dak-lak"],
  ["/thiet-ke-nha-cap-4-dak-lak", "/tin-tuc/thiet-ke-nha-dep-dak-lak"],
  // GSC "Alternate page with proper canonical" — WP leftovers + near-miss
  ["/tin-tuc/luat-xay-dung", "/tin-tuc/luat-xay-dung-moi-nhat"],
  ["/luat-xay-dung", "/tin-tuc/luat-xay-dung-moi-nhat"],
  ["/bai-viet/sua-nha-tron-goi-quan-go-vap", HUB_SUA_NHA],
  ["/tin-tuc/sua-nha-tron-goi-quan-go-vap", HUB_SUA_NHA],
  ["/bai-viet/quy-trinh-thiet-ke", "/dich-vu/thiet-ke-nha"],
  ["/quy-trinh-thiet-ke", "/dich-vu/thiet-ke-nha"],
  ["/cong-trinh/xay-nha", "/cong-trinh"],
  ["/tin-tuc/sua-nha-tron-goi", "/dich-vu/sua-nha-tron-goi-tphcm"],
  ["/bai-viet/thiet-ke-nha-pho-2-tang", HUB_XAY_NHA],
  ["/thiet-ke-nha-pho-2-tang", HUB_XAY_NHA],
  ["/tag", "/tin-tuc"],
  ["/shop", "/"],
  // GSC 404 — URL WordPress / theme cũ
  ["/giao-dien-moi", "/"],
  ["/wp-admin", "/"],
  ["/wp-login.php", "/"],
  // P0 SEO — slug calendar #473 không tách bài; gộp seed “giá rẻ”
  ["/tin-tuc/xay-nha-tron-goi-gia-re-tphcm", HUB_XAY_NHA],
  ["/bai-viet/xay-nha-tron-goi-gia-re-tphcm", HUB_XAY_NHA],
  ["/tin-tuc/xay-nha-gia-re-tphcm", HUB_XAY_NHA],
  ["/bai-viet/xay-nha-gia-re-tphcm", HUB_XAY_NHA],
  ["/xay-nha-gia-re-tphcm", HUB_XAY_NHA],

  // GSC 2026-09 — URL chết / soft-404 (Insights trending down)
  ["/tin-tuc/sua-chua-nha-tuy-hoa-phu-yen", "/dich-vu/sua-nha-tron-goi-tphcm"],
  ["/sua-chua-nha-tuy-hoa-phu-yen", "/dich-vu/sua-nha-tron-goi-tphcm"],
  ["/sua-nha-tron-goi-quan-tan-binh", HUB_SUA_NHA],

  // Cannibalization — gom về 1 URL tiền “sửa nhà trọn gói TP.HCM”
  ["/tin-tuc/sua-chua-nha-tron-goi-tphcm", "/dich-vu/sua-nha-tron-goi-tphcm"],
  ["/bai-viet/sua-chua-nha-tron-goi-tphcm", "/dich-vu/sua-nha-tron-goi-tphcm"],
  ["/sua-chua-nha-tron-goi-tphcm", "/dich-vu/sua-nha-tron-goi-tphcm"],
  ["/dich-vu/sua-nha", "/dich-vu/sua-nha-tron-goi-tphcm"],
  ["/bai-viet/sua-chua-nha-tuy-hoa-phu-yen", "/dich-vu/sua-nha-tron-goi-tphcm"],
  ["/tin-tuc/bao-gia-sua-nha-tron-goi-tphcm", "/dich-vu/sua-nha-tron-goi-tphcm"],
  ["/bai-viet/bao-gia-sua-nha-tron-goi-tphcm", "/dich-vu/sua-nha-tron-goi-tphcm"],
  ["/bao-gia-sua-nha-tron-goi-tphcm", "/dich-vu/sua-nha-tron-goi-tphcm"],

  // Cluster sua-chua-cai-tao → hub cai-tao quận / trang tiền (hết trùng KW)
  ["/tin-tuc/sua-chua-cai-tao-nha-tphcm", "/dich-vu/sua-nha-tron-goi-tphcm"],
  ["/sua-chua-cai-tao-nha-tphcm", "/dich-vu/sua-nha-tron-goi-tphcm"],
  ["/bai-viet/sua-chua-cai-tao-nha-tphcm", "/dich-vu/sua-nha-tron-goi-tphcm"],
  ["/tin-tuc/sua-chua-cai-tao-nha-binh-thanh", HUB_SUA_NHA],
  ["/sua-chua-cai-tao-nha-binh-thanh", HUB_SUA_NHA],
  ["/bai-viet/sua-chua-cai-tao-nha-binh-thanh", HUB_SUA_NHA],
  ["/tin-tuc/sua-chua-cai-tao-nha-thu-duc", HUB_SUA_NHA],
  ["/sua-chua-cai-tao-nha-thu-duc", HUB_SUA_NHA],
  ["/bai-viet/sua-chua-cai-tao-nha-thu-duc", HUB_SUA_NHA],
  ["/tin-tuc/sua-chua-cai-tao-nha-quan-7", HUB_SUA_NHA],
  ["/sua-chua-cai-tao-nha-quan-7", HUB_SUA_NHA],
  ["/bai-viet/sua-chua-cai-tao-nha-quan-7", HUB_SUA_NHA],
  ["/tin-tuc/sua-chua-cai-tao-nha-go-vap", HUB_SUA_NHA],
  ["/sua-chua-cai-tao-nha-go-vap", HUB_SUA_NHA],
  ["/bai-viet/sua-chua-cai-tao-nha-go-vap", HUB_SUA_NHA],
  ["/tin-tuc/sua-chua-cai-tao-nha-binh-chanh", HUB_SUA_NHA],
  ["/sua-chua-cai-tao-nha-binh-chanh", HUB_SUA_NHA],
  ["/bai-viet/sua-chua-cai-tao-nha-binh-chanh", HUB_SUA_NHA],
  ["/tin-tuc/sua-chua-cai-tao-nha-tan-phu", HUB_SUA_NHA],
  ["/sua-chua-cai-tao-nha-tan-phu", HUB_SUA_NHA],
  ["/bai-viet/sua-chua-cai-tao-nha-tan-phu", HUB_SUA_NHA],
  ["/tin-tuc/sua-chua-cai-tao-nha-quan-1", HUB_SUA_NHA],
  ["/sua-chua-cai-tao-nha-quan-1", HUB_SUA_NHA],
  ["/bai-viet/sua-chua-cai-tao-nha-quan-1", HUB_SUA_NHA],
  ["/tin-tuc/sua-chua-cai-tao-nha-hoc-mon", HUB_SUA_NHA],
  ["/sua-chua-cai-tao-nha-hoc-mon", HUB_SUA_NHA],
  ["/bai-viet/sua-chua-cai-tao-nha-hoc-mon", HUB_SUA_NHA],

  // District / geo thin — đích cũ 404; gom về landing / trang tiền
  ["/tin-tuc/cai-tao-nha-tan-binh", HUB_CAI_TAO],
  ["/tin-tuc/cai-tao-nha-binh-thanh", HUB_CAI_TAO],
  ["/tin-tuc/cai-tao-nha-thu-duc", HUB_CAI_TAO],
  ["/tin-tuc/cai-tao-nha-quan-7", HUB_CAI_TAO],
  ["/tin-tuc/cai-tao-nha-go-vap", HUB_CAI_TAO],
  ["/tin-tuc/cai-tao-nha-binh-chanh", HUB_CAI_TAO],
  ["/tin-tuc/cai-tao-nha-tan-phu", HUB_CAI_TAO],
  ["/tin-tuc/cai-tao-nha-quan-1", HUB_CAI_TAO],
  ["/tin-tuc/cai-tao-nha-hoc-mon", HUB_CAI_TAO],
  ["/tin-tuc/cai-tao-nha-tphcm", HUB_CAI_TAO],
  ["/tin-tuc/sua-nha-go-vap", HUB_SUA_NHA],
  ["/tin-tuc/sua-nha-thu-duc", HUB_SUA_NHA],
  ["/tin-tuc/bao-gia-sua-chua-nha-tphcm", HUB_SUA_NHA],
  ["/tin-tuc/xay-nha-tron-goi-binh-thanh", HUB_XAY_NHA],
  ["/tin-tuc/thiet-ke-nha-pho-2-tang-tphcm", HUB_XAY_NHA],
  ["/tin-tuc/xay-nha-tphcm", HUB_XAY_NHA],

  // Cannibalization — gom về 1 URL tiền “xây nhà trọn gói TP.HCM”
  ["/tin-tuc/bao-gia-xay-nha-tron-goi-moi-nhat-tphcm", HUB_XAY_NHA],
  ["/bai-viet/bao-gia-xay-nha-tron-goi-moi-nhat-tphcm", HUB_XAY_NHA],
  ["/tin-tuc/nha-thau-xay-nha-tron-goi-tphcm", HUB_XAY_NHA],
  ["/bai-viet/nha-thau-xay-nha-tron-goi-tphcm", HUB_XAY_NHA],
  ["/dich-vu/xay-nha-moi", HUB_XAY_NHA],
  ["/bai-viet/xay-nha-moi", HUB_XAY_NHA],
  ["/tin-tuc/bao-gia-xay-nha-moi", HUB_XAY_NHA],
  ["/bai-viet/bao-gia-xay-nha-moi", HUB_XAY_NHA],
];

/** Redirect 301 Vercel — một nguồn, không sinh trùng từ nhiều vòng lặp. */
export function collectServerRedirects(): Map<string, string> {
  const map = new Map<string, string>();

  const add = (source: string, destination: string) => {
    const src = source.startsWith("/") ? source : `/${source}`;
    const dst = destination.startsWith("/") ? destination : `/${destination}`;
    if (src === dst) return;
    if (map.has(src) && map.get(src) !== dst) {
      console.warn(`[redirects] conflict: ${src} → ${map.get(src)} vs ${dst} (giữ bản đầu)`);
      return;
    }
    map.set(src, dst);
  };

  for (const [src, dst] of STATIC_PATH_REDIRECTS) add(src, dst);
  /** WP /kinh-nghiem/{slug} → đúng bài /tin-tuc/{slug}, không gộp về hub */
  add("/gioi-thieu/:path*", "/bai-viet/:path*");
  add("/kinh-nghiem/:path*", "/tin-tuc/:path*");
  add("/kinh-nghiem-xay-dung/:path*", "/tin-tuc/:path*");
  add("/danh-muc/:path*", "/tin-tuc");
  add("/category/:path*", "/tin-tuc");
  add("/tag/:path*", "/tin-tuc");

  for (const [slug, target] of Object.entries(LEGACY_SLUG_REDIRECTS)) {
    add(`/${slug}`, target);
  }

  for (const [alias, realSlug] of Object.entries(POST_SLUG_ALIASES)) {
    const canonical = getPostPublicPathFromSlug(realSlug);
    add(`/${alias}`, canonical);
    add(`/bai-viet/${alias}`, canonical);
  }

  for (const post of seedPosts) {
    // Factory/noindex: không 301 /slug → /tin-tuc/slug (đích 404). Catch-all Edge/Express gom về hub.
    if (shouldNoindexPostSlug(post.slug) || post.noindex) continue;

    const canonical = getPostPublicPath(post);
    const cat = normalizeCategory(post.category);

    if (!canonical.startsWith("/bai-viet/")) {
      add(`/bai-viet/${post.slug}`, canonical);
    }

    if (cat === "dich-vu" || cat === "cong-trinh") {
      const leaf = canonical.split("/").pop();
      if (leaf && leaf !== post.slug) {
        add(`/${cat}/${post.slug}`, canonical);
      }
      // WP root URL — chỉ tin tức / công trình; dịch vụ đã có trong LEGACY_SLUG_REDIRECTS
      if (cat === "cong-trinh") {
        add(`/${post.slug}`, canonical);
      }
    }

    if (cat === "tin-tuc") {
      add(`/${post.slug}`, canonical);
    }
  }

  return map;
}
