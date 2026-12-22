import type { SeedPost } from "./index";

const LEGACY_IMAGE_RE =
  /unsplash\.com|images\.unsplash|\/images\/project_[0-9]|\/images\/news_[0-9]|\/images\/service-[0-9]|\/images\/interior_/i;

const LEGACY_CONTENT_RE =
  /unsplash\.com|images\.unsplash|\/images\/project_[23]\.jpg|245\/[58]\s*Bình Lợi|kientrucsaokhue@gmail\.com|36 Đường 27|KDC Vạn Phúc|làm đúng từ khảo sát, không từ giá mạng|Từ khóa tìm kiếm phổ biến/i;

/** URL ảnh placeholder / stock — cần thay bằng ảnh công trình Sao Khuê. */
export function isLegacyPostImageUrl(url: string | null | undefined): boolean {
  const u = (url ?? "").trim();
  if (!u) return true;
  if (LEGACY_IMAGE_RE.test(u)) return true;
  if (u.startsWith("http") && !u.includes("/images/sao-khue/")) return true;
  return false;
}

export function isLegacyPostContent(html: string | null | undefined): boolean {
  const h = (html ?? "").trim();
  if (!h) return true;
  return LEGACY_CONTENT_RE.test(h);
}

type PostRow = {
  slug: string;
  imageUrl?: string | null;
  imageAlt?: string | null;
  imageCaption?: string | null;
  content?: string | null;
  excerpt?: string | null;
  metaTitle?: string | null;
  metaDescription?: string | null;
  metaKeywords?: string | null;
};

/** Banner thumbnail tùy chỉnh trong /images/articles/ — luôn ưu tiên seed. */
function hasCustomArticleThumbnail(seed: SeedPost): boolean {
  const url = seed.imageUrl ?? "";
  return url.includes("/images/articles/") || url.includes("/images/nha-2-tang/");
}

/** Ảnh hiện trường mới trên tin tức phụ — ưu tiên seed, không đụng trang chính. */
function hasThucTeThumbnail(seed: SeedPost): boolean {
  return (seed.imageUrl ?? "").includes("/images/thuc-te/");
}

/** Gộp ảnh/nội dung từ seed khi DB còn URL hoặc HTML cũ. */
export function mergePostMedia<T extends PostRow>(
  row: T,
  seed?: SeedPost,
  opts?: { includeContent?: boolean },
): T {
  if (!seed) return row;

  const includeContent = opts?.includeContent !== false;
  const imageUrl = hasCustomArticleThumbnail(seed) || hasThucTeThumbnail(seed)
    ? seed.imageUrl
    : isLegacyPostImageUrl(row.imageUrl)
      ? seed.imageUrl
      : String(row.imageUrl ?? "").trim() || seed.imageUrl;
  const content = includeContent
    ? hasThucTeThumbnail(seed) || isLegacyPostContent(row.content)
      ? seed.content
      : (row.content ?? seed.content)
    : "";

  return {
    ...row,
    imageUrl,
    content,
    excerpt: String(row.excerpt ?? "").trim() || seed.excerpt,
    metaTitle: String(row.metaTitle ?? "").trim() || seed.metaTitle || "",
    metaDescription: String(row.metaDescription ?? "").trim() || seed.metaDescription || "",
    metaKeywords: String(row.metaKeywords ?? "").trim() || seed.metaKeywords || "",
    imageAlt: String(row.imageAlt ?? "").trim() || seed.imageAlt,
    imageCaption:
      String(row.imageCaption ?? "").trim() || seed.imageCaption || seed.imageAlt,
  };
}
