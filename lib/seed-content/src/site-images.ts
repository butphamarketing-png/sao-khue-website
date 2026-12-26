import { MONEY_PAGE_OVERRIDE_SLUGS } from "./articles/money-page-overrides";

/** Ảnh công trình Sao Khuê — thư mục public/images/sao-khue/ (sk-01 … sk-69). */
export const SAO_KHUE_IMAGE_COUNT = 69;
export const SAO_KHUE_IMAGE_DIR = "/images/sao-khue";

/** Ảnh hiện trường mới — thumbnail/tin tức phụ, không dùng cho trang chính. */
export const THUC_TE_IMAGE_COUNT = 68;
export const THUC_TE_IMAGE_DIR = "/images/thuc-te";

/** Mẫu nhà 2 tầng — thư mục public/images/nha-2-tang/ (nha-2-tang-01 … 15). */
export const NHA_2_TANG_IMAGE_COUNT = 15;
export const NHA_2_TANG_IMAGE_DIR = "/images/nha-2-tang";

/** Mẫu nhà cấp 4 — thư mục public/images/nha-cap-4/ (nha-cap-4-01 … 09). */
export const NHA_CAP_4_IMAGE_COUNT = 9;
export const NHA_CAP_4_IMAGE_DIR = "/images/nha-cap-4";

/** Hình cải tạo / sửa chữa — thư mục public/images/cai-tao/ (cai-tao-01 … 13). */
export const CAI_TAO_IMAGE_COUNT = 13;
export const CAI_TAO_IMAGE_DIR = "/images/cai-tao";

/** Hình xây nhà / thi công — thư mục public/images/xay-nha/ (xay-nha-01 … 04). */
export const XAY_NHA_IMAGE_COUNT = 4;
export const XAY_NHA_IMAGE_DIR = "/images/xay-nha";

/** Ảnh bài nhôm kính — public/images/nhom-kinh/{slug}.jpg (1 ảnh/bài, không logo). */
export const NHOM_KINH_IMAGE_DIR = "/images/nhom-kinh";

const NHOM_KINH_SLUG_PREFIXES = [
  "thi-cong-nhom-kinh",
  "nha-thau-thi-cong-nhom-kinh",
  "cua-nhom-kinh",
  "cua-di-nhom-kinh",
  "cua-nhom-xingfa",
  "cua-nhom-slim",
  "mau-cua-nhom-kinh",
  "bao-gia-cua-nhom",
  "bao-gia-vach-ngan",
  "bao-gia-mat-dung",
  "gia-cua-nhom-kinh",
  "bang-gia-nhom-kinh",
  "gia-thi-cong-nhom-kinh",
  "chi-phi-lam-cua-nhom",
  "vach-ngan-nhom-kinh",
  "vach-kinh-cuong-luc",
  "mat-dung-nhom-kinh",
  "thi-cong-mat-dung-nhom",
  "mau-vach-ngan-nhom",
  "lan-can-kinh",
  "cau-thang-kinh",
  "phong-tam-kinh",
  "buong-tam-kinh",
  "mai-kinh-nhom",
  "tu-bep-nhom-kinh",
  "cua-luoi-chong-muoi",
  "nen-chon-cua-nhom",
  "nhom-xingfa-he",
  "cach-chon-cua-nhom",
  "uu-nhuoc-diem-cua-nhom",
  "xu-huong-nhom-kinh",
  "phu-kien-cua-nhom",
  "kinh-nghiem-thi-cong-nhom",
] as const;

export function isNhomKinhSlug(slug: string): boolean {
  return NHOM_KINH_SLUG_PREFIXES.some((prefix) => slug.startsWith(prefix));
}

export function nhomKinhArticleImage(slug: string): string {
  return `${NHOM_KINH_IMAGE_DIR}/${slug}.jpg`;
}

/** Ảnh render/banner đẹp — chỉ dùng cho thumbnail (featuredImageForSlug). Không chèn logo/icon. */
const FEATURED_NHA_2_TANG = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15] as const;
const FEATURED_NHA_CAP_4 = [1, 2, 3, 5, 6, 7, 8, 9] as const;
const FEATURED_CAI_TAO = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13] as const;
/** Banner quảng cáo — tránh ảnh thi công thô / lễ động thổ (sk-01 … sk-34). */
const FEATURED_SK = [35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 48, 52, 61, 62, 63, 64] as const;

function isNha2TangSlug(slug: string): boolean {
  return slug.includes("2-tang");
}

function isNhaCap4Slug(slug: string): boolean {
  return slug.includes("cap-4");
}

/** Bài cải tạo, sửa chữa, nâng cấp, tái thiết nhà. */
function isCaiTaoSlug(slug: string): boolean {
  return (
    slug.includes("cai-tao") ||
    slug.includes("sua-chua") ||
    slug.includes("lam-moi") ||
    slug.includes("nang-cap") ||
    slug.includes("tai-thiet") ||
    slug.includes("sua-nha")
  );
}

/** Bài xây dựng, thi công, báo giá xây nhà trọn gói. */
function isXayNhaSlug(slug: string): boolean {
  return (
    slug.includes("xay-nha") ||
    slug.includes("xay-dung") ||
    slug.includes("thi-cong") ||
    slug.includes("don-gia-xay") ||
    slug.includes("chi-phi-xay") ||
    slug.includes("bao-gia-xay") ||
    slug.includes("phan-tho") ||
    slug.includes("doi-tho") ||
    slug.includes("nha-thau") ||
    slug.includes("cong-ty-xay") ||
    (slug.includes("tron-goi") &&
      !slug.includes("sua-chua") &&
      !slug.includes("sua-nha") &&
      !slug.includes("cai-tao"))
  );
}

function hashSlug(slug: string, slot = 0): number {
  let h = slot * 997;
  for (let j = 0; j < slug.length; j++) h = (h * 31 + slug.charCodeAt(j)) >>> 0;
  return h;
}

function mapIndices(count: number, fn: (index: number) => string): string[] {
  return Array.from({ length: count }, (_, i) => fn(i + 1));
}

function mapFeatured(indices: readonly number[], fn: (index: number) => string): string[] {
  return indices.map((i) => fn(i));
}

function uniqueUrls(urls: readonly string[]): readonly string[] {
  return [...new Set(urls)];
}

function buildThumbPool(...groups: readonly string[][]): readonly string[] {
  return uniqueUrls(groups.flat());
}

function pickFromUrlPool(pool: readonly string[], slug: string): string {
  if (pool.length === 0) return `${SAO_KHUE_IMAGE_DIR}/sk-35.jpg`;
  const h = hashSlug(slug);
  const h2 = hashSlug(slug, 1);
  const idx = ((h ^ (h2 * 2654435761)) >>> 0) % pool.length;
  return pool[idx]!;
}

export function nha2TangImage(index: number): string {
  const n = ((Math.floor(index) - 1 + NHA_2_TANG_IMAGE_COUNT * 1000) % NHA_2_TANG_IMAGE_COUNT) + 1;
  return `${NHA_2_TANG_IMAGE_DIR}/nha-2-tang-${String(n).padStart(2, "0")}.jpg`;
}

export function nhaCap4Image(index: number): string {
  const n = ((Math.floor(index) - 1 + NHA_CAP_4_IMAGE_COUNT * 1000) % NHA_CAP_4_IMAGE_COUNT) + 1;
  return `${NHA_CAP_4_IMAGE_DIR}/nha-cap-4-${String(n).padStart(2, "0")}.jpg`;
}

export function caiTaoImage(index: number): string {
  const n = ((Math.floor(index) - 1 + CAI_TAO_IMAGE_COUNT * 1000) % CAI_TAO_IMAGE_COUNT) + 1;
  return `${CAI_TAO_IMAGE_DIR}/cai-tao-${String(n).padStart(2, "0")}.jpg`;
}

export function xayNhaImage(index: number): string {
  const n = ((Math.floor(index) - 1 + XAY_NHA_IMAGE_COUNT * 1000) % XAY_NHA_IMAGE_COUNT) + 1;
  return `${XAY_NHA_IMAGE_DIR}/xay-nha-${String(n).padStart(2, "0")}.jpg`;
}

export function siteImage(index: number): string {
  const n = ((Math.floor(index) - 1 + SAO_KHUE_IMAGE_COUNT * 1000) % SAO_KHUE_IMAGE_COUNT) + 1;
  return `${SAO_KHUE_IMAGE_DIR}/sk-${String(n).padStart(2, "0")}.jpg`;
}

export function thucTeImage(index: number): string {
  const n = ((Math.floor(index) - 1 + THUC_TE_IMAGE_COUNT * 1000) % THUC_TE_IMAGE_COUNT) + 1;
  return `${THUC_TE_IMAGE_DIR}/tt-${String(n).padStart(2, "0")}.jpg`;
}

/** Trang chính / dịch vụ / công trình / giới thiệu — giữ ảnh hiện tại. */
const MAIN_PAGE_SLUGS = new Set<string>([
  ...MONEY_PAGE_OVERRIDE_SLUGS,
  "xay-dung-biet-thu",
  "thiet-ke-biet-thu",
  "thiet-ke-nha-tan-co-dien",
  "thiet-ke-nha-cap-4",
  "thiet-ke-nha-2-tang",
  "xay-dung-nha-2-tang",
  "xay-dung-nha-3-tang",
  "xay-nha-moi",
  "xay-nha-tron-goi-tphcm",
  "xay-nha-tron-goi-binh-duong",
  "xay-nha-tron-goi-dong-nai",
  "sua-nha-tron-goi-tphcm",
  "cai-tao-nha-cu",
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
  "xay-nha-binh-thanh",
  "xay-nha-thu-duc",
  "xay-nha-go-vap",
  "cong-ty-xay-dung-tphcm",
  "cong-ty-xay-dung-nha-pho-uy-tin-tphcm",
  "cam-nang-xay-nha-2026",
  "mau-nha-pho-2-tang-binh-duong",
]);

export function isMainPageSlug(slug: string): boolean {
  return MAIN_PAGE_SLUGS.has(slug);
}

/** Rải 68 ảnh hiện trường đều trên thumbnail tin tức phụ đang hiện. */
export function spreadThucTeThumbnails<
  T extends { slug: string; category: string; imageUrl: string; noindex?: boolean },
>(posts: T[]): T[] {
  const targets = posts
    .filter(
      (p) =>
        (p.category === "tin-tuc" || p.category === "kinh-nghiem") &&
        !isNhomKinhSlug(p.slug) &&
        !isMainPageSlug(p.slug) &&
        !isNha2TangSlug(p.slug) &&
        !isNhaCap4Slug(p.slug) &&
        !p.noindex,
    )
    .sort((a, b) => a.slug.localeCompare(b.slug));
  const assigned = new Map<string, string>();
  targets.forEach((p, i) => {
    assigned.set(p.slug, thucTeImage((i % THUC_TE_IMAGE_COUNT) + 1));
  });
  return posts.map((p) => {
    const imageUrl = assigned.get(p.slug);
    return imageUrl ? { ...p, imageUrl } : p;
  });
}

function pickThucTeImage(slug: string, slot = 0): string {
  return thucTeImage((hashSlug(slug, slot) % THUC_TE_IMAGE_COUNT) + 1);
}

/** Pool thumbnail — gộp nhiều folder render/banner để giảm trùng ảnh giữa các bài. */
const THUMB_POOL_XAY_NHA = buildThumbPool(
  mapIndices(XAY_NHA_IMAGE_COUNT, xayNhaImage),
  mapFeatured(FEATURED_NHA_2_TANG, nha2TangImage),
  mapFeatured(FEATURED_SK, siteImage),
);

const THUMB_POOL_CAI_TAO = buildThumbPool(mapFeatured(FEATURED_CAI_TAO, caiTaoImage));

const THUMB_POOL_NHA_CAP_4 = buildThumbPool(
  mapFeatured(FEATURED_NHA_CAP_4, nhaCap4Image),
  mapFeatured(FEATURED_NHA_2_TANG, nha2TangImage),
);

const THUMB_POOL_NHA_2_TANG = buildThumbPool(
  mapFeatured(FEATURED_NHA_2_TANG, nha2TangImage),
  mapIndices(XAY_NHA_IMAGE_COUNT, xayNhaImage),
  mapFeatured(FEATURED_SK, siteImage),
);

const THUMB_POOL_GENERAL = buildThumbPool(
  mapFeatured(FEATURED_SK, siteImage),
  mapFeatured(FEATURED_NHA_2_TANG, nha2TangImage),
  mapFeatured(FEATURED_NHA_CAP_4, nhaCap4Image),
  mapIndices(XAY_NHA_IMAGE_COUNT, xayNhaImage),
  mapFeatured(FEATURED_CAI_TAO, caiTaoImage),
);

/** Thumbnail tùy chỉnh — ưu tiên hiển thị trang chủ / OG. */
const CUSTOM_FEATURED_IMAGES: Record<string, string> = {
  "xay-nha-tron-goi-tphcm": "/images/sao-khue/sk-03.jpg",
  "xay-nha-binh-thanh": "/images/sao-khue/sk-24.jpg",
  "xay-nha-thu-duc": "/images/sao-khue/sk-51.jpg",
  "xay-nha-go-vap": "/images/sao-khue/sk-47.jpg",
  "xay-nha-quan-7": "/images/sao-khue/sk-11.jpg",
  "xay-nha-moi": "/images/articles/xay-nha-moi.jpg",
  "cai-tao-nha-cu": "/images/sao-khue/sk-64.jpg",
  "xay-dung-nha-3-tang": "/images/articles/xay-dung-nha-3-tang.jpg",
  "xay-dung-nha-2-tang": "/images/articles/xay-dung-nha-2-tang.jpg",
  "xay-dung-biet-thu": "/images/articles/thiet-ke-biet-thu-1.jpg",
  "thiet-ke-biet-thu": "/images/articles/thiet-ke-biet-thu-1.jpg",
  "thiet-ke-nha-pho": "/images/nha-2-tang/nha-2-tang-09.jpg",
  "thiet-ke-nha-tan-co-dien": "/images/articles/thiet-ke-biet-thu-1.jpg",
  "thiet-ke-nha-cap-4": "/images/nha-cap-4/nha-cap-4-07.jpg",
  "thiet-ke-nha-2-tang": "/images/nha-2-tang/nha-2-tang-01.jpg",
  "biet-thu-tan-co-dien": "/images/articles/thiet-ke-biet-thu-2.jpg",
  "xay-biet-thu": "/images/articles/thiet-ke-biet-thu-1.jpg",
  "thi-cong-biet-thu": "/images/sao-khue/sk-03.jpg",
  "xay-dung-biet-thu-tphcm": "/images/articles/thiet-ke-biet-thu-1.jpg",
  "xay-dung-nha-tan-co-dien-tphcm": "/images/articles/thiet-ke-biet-thu-3.jpg",
  "nang-tang-nha-pho": "/images/articles/nang-tang-nha-pho.jpg",
  "bao-gia-xay-nha-moi": "/images/articles/xay-nha-moi.jpg",
  "bao-gia-cai-tao-nha-cu": "/images/articles/cai-tao-nha-cu.jpg",
  "bao-gia-xay-dung-nha-2-tang": "/images/articles/xay-dung-nha-2-tang.jpg",
  "mau-nha-pho-2-tang-binh-duong": "/images/nha-2-tang/nha-2-tang-02.jpg",
  "bao-gia-xay-dung-nha-3-tang": "/images/articles/xay-dung-nha-3-tang.jpg",
  "bao-gia-xay-dung-biet-thu": "/images/articles/thiet-ke-biet-thu-1.jpg",
  "bao-gia-nang-tang-nha-pho": "/images/articles/nang-tang-nha-pho.jpg",
  "thiet-ke-nha-dep-dong-nai": "/images/articles/thiet-ke-nha-dep-dong-nai.jpg",
  "thiet-ke-nha-dep-long-an": "/images/articles/thiet-ke-nha-dep-long-an.jpg",
  "thiet-ke-nha-dep-binh-duong": "/images/articles/thiet-ke-nha-dep-binh-duong.jpg",
  "thiet-ke-nha-dep-phu-yen": "/images/articles/thiet-ke-nha-dep-phu-yen.jpg",
  "thiet-ke-nha-dep-dak-lak": "/images/articles/thiet-ke-nha-dep-dak-lak.jpg",
  "thiet-ke-nha-dep-tphcm": "/images/articles/thiet-ke-nha-dep-tphcm.jpg",
  "ve-chung-toi": "/images/thuc-te/about-van-phong-doi-ngu.jpg",
  "tam-nhin-su-menh-gia-tri-cot-loi": "/images/thuc-te/about-san-thuong-hoan-thien.jpg",
  "nang-luc-va-doi-ngu-nhan-su": "/images/thuc-te/about-doi-tho-hien-truong.jpg",
  "sua-nha-tron-goi-tphcm": "/images/sao-khue/sk-62.jpg",
  "cong-ty-xay-dung-nha-pho-uy-tin-tphcm": "/images/sao-khue/sk-61.jpg",
  "cong-ty-xay-dung-tphcm": "/images/sao-khue/sk-60.jpg",
  "nha-thau-xay-nha-tron-goi-tphcm": "/images/sao-khue/sk-61.jpg",
  "bao-gia-sua-nha-tron-goi-tphcm": "/images/sao-khue/sk-62.jpg",
};

/** Ảnh đại diện — pool lớn, hash slug ổn định, ít trùng hơn. */
export function featuredImageForSlug(slug: string): string {
  if (isNhomKinhSlug(slug)) return nhomKinhArticleImage(slug);
  const custom = CUSTOM_FEATURED_IMAGES[slug];
  if (custom) return custom;
  if (isNha2TangSlug(slug)) return nha2TangImage((hashSlug(slug) % NHA_2_TANG_IMAGE_COUNT) + 1);
  if (isNhaCap4Slug(slug)) return pickFromUrlPool(THUMB_POOL_NHA_CAP_4, slug);
  if (!isMainPageSlug(slug)) return pickThucTeImage(slug, 0);
  if (isCaiTaoSlug(slug)) return pickFromUrlPool(THUMB_POOL_CAI_TAO, slug);
  if (isXayNhaSlug(slug)) return pickFromUrlPool(THUMB_POOL_XAY_NHA, slug);
  return pickFromUrlPool(THUMB_POOL_GENERAL, slug);
}

/** Ảnh trong nội dung bài (slot 1, 2, …). */
export function slugImage(slug: string, slot = 0): string {
  if (isNhomKinhSlug(slug)) return nhomKinhArticleImage(slug);
  if (isNha2TangSlug(slug)) {
    return nha2TangImage((hashSlug(slug, slot) % NHA_2_TANG_IMAGE_COUNT) + 1);
  }
  if (isNhaCap4Slug(slug)) {
    return nhaCap4Image((hashSlug(slug, slot) % NHA_CAP_4_IMAGE_COUNT) + 1);
  }
  if (!isMainPageSlug(slug)) return pickThucTeImage(slug, slot + 1);
  if (isCaiTaoSlug(slug)) {
    return caiTaoImage((hashSlug(slug, slot) % CAI_TAO_IMAGE_COUNT) + 1);
  }
  if (isNhaCap4Slug(slug)) {
    return nhaCap4Image((hashSlug(slug, slot) % NHA_CAP_4_IMAGE_COUNT) + 1);
  }
  if (isXayNhaSlug(slug)) {
    return xayNhaImage((hashSlug(slug, slot) % XAY_NHA_IMAGE_COUNT) + 1);
  }
  if (isNha2TangSlug(slug)) {
    return nha2TangImage((hashSlug(slug, slot) % NHA_2_TANG_IMAGE_COUNT) + 1);
  }
  return siteImage((hashSlug(slug, slot) % SAO_KHUE_IMAGE_COUNT) + 1);
}
