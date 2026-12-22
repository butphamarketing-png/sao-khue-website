import { useGetSiteSettings, type SiteSettings } from "@workspace/api-client-react";
import { GSC_VERIFICATION_TOKEN } from "@/lib/gsc-verification";
import {
  type CategoryPagesMap,
  type ContactSectionContent,
  type CtaBannerContent,
  type FaqItem,
  type FeaturedPostsConfig,
  type HomeSectionMeta,
  type PageBannerContent,
  type PageBannersMap,
  type ProcessStep,
  type QuoteServiceItem,
  type StatItem,
  type TestimonialItem,
  defaultCategoryPages,
  defaultContactSection,
  defaultCtaBanner,
  defaultFaqs,
  defaultFeaturedPosts,
  defaultPageBanners,
  defaultProcessSteps,
  defaultQuoteServices,
  defaultSectionMeta,
  defaultStats,
  defaultTestimonials,
} from "@/lib/home-content";
import { BUNDLED_LOGO_URL, BUNDLED_OPENGRAPH_URL, resolveLogoUrl } from "@/lib/brand-assets";
import { defaultNavMenu, type MenuItem } from "@/lib/menu";
import { DEFAULT_GOOGLE_MAPS_LINK } from "@/lib/social-links";

export const DEFAULT_GOOGLE_MAP_EMBED =
  '<iframe src="https://maps.google.com/maps?q=21%20%C4%90%C6%B0%E1%BB%9Dng%209B%2C%20KDC%20Gia%20Ho%C3%A0%2C%20P.%20Ph%C6%B0%E1%BB%9Bc%20Long%2C%20TP.HCM&z=16&output=embed" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>';

export type HeroSlide = {
  image: string;
  title: string;
  subtitle: string;
  description: string;
};

export type CommitmentItem = {
  id: number;
  title: string;
  desc: string;
  icon: string;
};

export type PricingItem = {
  id: string;
  name: string;
  priceFrom: string;
  priceTo: string;
  unit: string;
  note: string;
  features: string[];
  ctaHref: string;
  ctaLabel: string;
  highlighted?: boolean;
};

export type HomeVideoSettings = {
  url: string;
  label: string;
};

export type CostCalculatorConfig = {
  phanThoRates: Record<"trung-binh" | "tb-kha" | "kha", number>;
  tronGoiRates: Record<"trung-binh" | "tb-kha" | "kha", number>;
  note: string;
};

export const defaultHeroSlides: HeroSlide[] = [
  {
    image: "/images/hero-1.jpg",
    title: "Xây nhà trọn gói TPHCM",
    subtitle: "Kiến Trúc Sao Khuê",
    description:
      "Kiến tạo không gian sống hiện đại, bền vững và đẳng cấp. Hotline 0909 075 668.",
  },
  {
    image: "/images/hero-2.jpg",
    title: "Thiết kế & thi công nhà phố, biệt thự",
    subtitle: "Kiến Trúc Sao Khuê",
    description:
      "Uy tín — chất lượng — tận tâm. Tư vấn và khảo sát miễn phí tại công trình.",
  },
  {
    image: "/images/hero-3.jpg",
    title: "Cải tạo sửa chữa nhà",
    subtitle: "Kiến Trúc Sao Khuê",
    description:
      "Cải tạo nhà cũ thành không gian mới — minh bạch báo giá, đúng tiến độ.",
  },
];

export const defaultCommitments: CommitmentItem[] = [
  { id: 1, icon: "shield", title: "KHÔNG BÁN THẦU", desc: "Sao Khuê trực tiếp thi công, quản lý nghiêm ngặt chất lượng dự án." },
  { id: 2, icon: "thumbs-up", title: "VẬT TƯ CHẤT LƯỢNG", desc: "Cam kết sử dụng đúng chủng loại vật tư chính hãng đã ký kết." },
  { id: 3, icon: "clock", title: "ĐÚNG TIẾN ĐỘ", desc: "Quản lý tiến độ chuyên nghiệp, bàn giao nhà đúng thời hạn." },
  { id: 4, icon: "map-pin", title: "TƯ VẤN MIỄN PHÍ", desc: "Khảo sát và tư vấn tận nơi miễn phí, nhiệt tình, nhanh chóng." },
  { id: 5, icon: "dollar-sign", title: "BÁO GIÁ CẠNH TRANH", desc: "Bảng giá chi tiết, minh bạch, phù hợp với ngân sách của bạn." },
  { id: 6, icon: "users", title: "ĐỘI NGŨ CHUYÊN NGHIỆP", desc: "Kiến trúc sư, kỹ sư, thợ thi công lành nghề, giàu kinh nghiệm." },
  { id: 7, icon: "award", title: "CAM KẾT BẢO HÀNH", desc: "Bảo hành kết cấu 10 năm, bảo hành hoàn thiện 1-3 năm." },
  { id: 8, icon: "zap", title: "SÁNG TẠO, THẨM MỸ", desc: "Thiết kế hiện đại, tối ưu công năng và tính thẩm mỹ cao." },
  { id: 9, icon: "file-x-2", title: "KHÔNG PHÁT SINH", desc: "Dự toán chính xác, cam kết không phát sinh chi phí." },
];

export const defaultPricingItems: PricingItem[] = [
  {
    id: "phan-tho",
    name: "XÂY DỰNG PHẦN THÔ",
    priceFrom: "3.550.000",
    priceTo: "3.800.000",
    unit: "đ/m²",
    note: "Bao gồm nhân công và vật tư thô",
    features: [
      "Cung cấp vật tư thô",
      "Nhân công xây thô toàn bộ công trình",
      "Nhân công hoàn thiện cơ bản",
      "Lắp đặt hệ thống điện nước âm tường",
      "Bảo hành kết cấu 10 năm",
    ],
    ctaHref: "/lien-he",
    ctaLabel: "Nhận báo giá chi tiết",
  },
  {
    id: "tron-goi",
    name: "XÂY NHÀ TRỌN GÓI",
    priceFrom: "4.850.000",
    priceTo: "6.700.000",
    unit: "đ/m²",
    note: "Chìa khóa trao tay - vào ở ngay",
    features: [
      "Bao gồm toàn bộ dịch vụ xây thô",
      "Cung cấp vật tư hoàn thiện",
      "Lắp đặt cửa, lan can, cầu thang, thiết bị vệ sinh",
      "Miễn phí thiết kế kiến trúc 2D/3D",
      "Bảo hành hoàn thiện 12-36 tháng",
    ],
    ctaHref: "/lien-he",
    ctaLabel: "Nhận báo giá chi tiết",
    highlighted: true,
  },
];

export const defaultAboutPoints = [
  "Khách hàng là trên hết - luôn lắng nghe và thấu hiểu",
  "Sáng tạo không ngừng - mang đến thiết kế độc bản",
  "Đội ngũ giàu kinh nghiệm, tận tâm với từng dự án",
  "Cam kết hành động, thi công đúng tiến độ và chất lượng",
];

export const LOCAL_LOGO = BUNDLED_LOGO_URL;

export { resolveLogoUrl };

export const PRIMARY_PHONE = "0909 075 668";
export const PRIMARY_PHONE_RAW = "0909075668";

export const defaultSiteSettings: SiteSettings & Record<string, unknown> = {
  id: 0,
  companyName: "CÔNG TY TNHH THIẾT KẾ VÀ XÂY DỰNG SAO KHUÊ",
  taxCode: "0317734955",
  hotline1: PRIMARY_PHONE,
  hotline2: "",
  email: "ctyxaydungsaokhue@gmail.com",
  address1: "21 Đường 9B, KDC Gia Hoà, P. Phước Long, TP.HCM",
  address2: "Xuân Thạnh 2, Tây Hòa, Đắk Lắk",
  workingHours: "T2–T7, 8:00–17:30",
  logoUrl: LOCAL_LOGO,
  loadingLogoUrl: LOCAL_LOGO,
  facebookUrl: "https://www.facebook.com/dichvusuachuanha.caitaonhatrongoi",
  facebookUrl2: "https://www.facebook.com/kientrucsaokhue",
  facebookLabel1: "Cải tạo nhà trọn gói",
  facebookLabel2: "Kiến Trúc Sao Khuê",
  youtubeUrl: "",
  instagramUrl: "",
  zaloPhone: PRIMARY_PHONE_RAW,
  messengerUrl: "https://m.me/dichvusuachuanha.caitaonhatrongoi",
  messengerUrl2: "https://m.me/kientrucsaokhue",
  messengerLabel1: "Cải tạo nhà trọn gói",
  messengerLabel2: "Kiến Trúc Sao Khuê",
  footerDescription:
    "Thiết kế và thi công nhà phố, biệt thự trọn gói tại TP.HCM và Đắk Lắk. Một hợp đồng từ bản vẽ đến bàn giao, khảo sát miễn phí, bảo hành kết cấu 10 năm.",
  heroSlidesJson: JSON.stringify(defaultHeroSlides),
  homeCommitmentsJson: JSON.stringify(defaultCommitments),
  homePricingJson: JSON.stringify(defaultPricingItems),
  homeVideoUrl: "",
  homeVideoLabel: "Xem video",
  homeAboutEyebrow: "Về chúng tôi",
  homeAboutTitle: "CÔNG TY TNHH THIẾT KẾ VÀ XÂY DỰNG SAO KHUÊ",
  homeAboutIntro:
    "Chuyên thiết kế, thi công xây mới, sửa chữa và cải tạo nhà phố tại TP.HCM, Bình Dương, Đồng Nai. Khảo sát miễn phí, dự toán theo hạng mục — một đầu mối từ bản vẽ đến chìa khóa trao tay.",
  homeAboutBody:
    "Sao Khuê trực tiếp thi công và giám sát hiện trường — không bán thầu phụ trá hình. Vật tư ghi trong hợp đồng; bảo hành kết cấu 10 năm, hoàn thiện 12–36 tháng. Phù hợp nhà phố hẻm, nhà mặt tiền và cải tạo nhà đang ở. Văn phòng: 21 Đường 9B, KDC Gia Hoà, P. Phước Long, TP.HCM · Hotline 0909 075 668 · xem đánh giá trên Google Maps trước khi ký.",
  homeAboutPointsJson: JSON.stringify(defaultAboutPoints),
  homeAboutImageUrl: "/images/about.jpg?v=2",
  homeAboutExperienceLabel: "Năm Kinh Nghiệm\nXây Dựng",
  homeAboutExperienceYears: "10+",
  homeCalculatorConfigJson: JSON.stringify({
    phanThoRates: { "trung-binh": 3550000, "tb-kha": 3700000, "kha": 3800000 },
    tronGoiRates: { "trung-binh": 4850000, "tb-kha": 5500000, "kha": 6700000 },
    note: "Công thức tham khảo theo đơn giá xây dựng nhà phố/biệt thự phổ biến trên thị trường.",
  } satisfies CostCalculatorConfig),
  homeStatsJson: JSON.stringify(defaultStats),
  homeTestimonialsJson: JSON.stringify(defaultTestimonials),
  homeFaqJson: JSON.stringify(defaultFaqs),
  homeProcessJson: JSON.stringify(defaultProcessSteps),
  categoryPagesJson: JSON.stringify(defaultCategoryPages),
  homeSectionMetaJson: JSON.stringify(defaultSectionMeta),
  homeCtaJson: JSON.stringify(defaultCtaBanner),
  homeQuoteServicesJson: JSON.stringify(defaultQuoteServices),
  homeContactJson: JSON.stringify(defaultContactSection),
  topBarSlogan: "Tận tâm — Uy tín — Chất lượng",
  gaTrackingId: "G-WGDHV88C2B",
  gscVerification: GSC_VERIFICATION_TOKEN,
  googleMapsUrl: DEFAULT_GOOGLE_MAPS_LINK,
  googleMapEmbed: DEFAULT_GOOGLE_MAP_EMBED,
  navMenuJson: JSON.stringify(defaultNavMenu),
  pageBannersJson: JSON.stringify(defaultPageBanners),
  homeFeaturedPostsJson: JSON.stringify(defaultFeaturedPosts),
  opengraphImageUrl: "",
};

function parseJsonValue<T>(value: unknown, fallback: T): T {
  if (typeof value !== "string" || value.trim() === "") return fallback;

  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

/** Use defaults when DB stores `[]` or invalid arrays. */
function parseJsonArray<T>(value: unknown, fallback: T[]): T[] {
  const parsed = parseJsonValue<unknown>(value, fallback);
  return Array.isArray(parsed) && parsed.length > 0 ? (parsed as T[]) : fallback;
}

/** Merge partial CMS objects onto defaults (handles `{}` from empty DB rows). */
function parseJsonObject<T extends object>(value: unknown, fallback: T): T {
  const parsed = parseJsonValue<unknown>(value, fallback);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return fallback;
  const merged = { ...fallback, ...(parsed as Partial<T>) };
  for (const key of Object.keys(fallback) as (keyof T)[]) {
    const v = merged[key];
    if (typeof v === "string" && v.trim() === "") {
      merged[key] = fallback[key];
    }
  }
  return merged;
}

export function restoreKnownVietnameseText(value: string | null | undefined) {
  if (value == null || typeof value !== "string") return "";
  const replacements: Record<string, string> = {
    "CONG TY TNHH THIET KE VA XAY DUNG SAO KHUE": "CÔNG TY TNHH THIẾT KẾ VÀ XÂY DỰNG SAO KHUÊ",
    "Ve chung toi": "Về chúng tôi",
    "Nam Kinh Nghiem\nXay Dung": "Năm Kinh Nghiệm\nXây Dựng",
    "245/8 Binh Loi, Phuong 13, Quan Binh Thanh, TP.HCM":
      "21 Đường 9B, KDC Gia Hoà, P. Phước Long, TP.HCM",
    "245/8 Bình Lợi, Phường 13, Quan Bình Thạnh, TP.HCM":
      "21 Đường 9B, KDC Gia Hoà, P. Phước Long, TP.HCM",
    "245/8 Bình Lợi, Phường 13, Quận Bình Thạnh, TP.HCM":
      "21 Đường 9B, KDC Gia Hoà, P. Phước Long, TP.HCM",
    "146 duong 16, khu do thi Van Phuc": "146 đường 16, khu đô thị Vạn Phúc",
    "Uy tin - Chat luong - Tan tam. Chung toi chuyen thiet ke va thi cong xay dung nha pho, biet thu chuyen nghiep.": "Uy tín - Chất lượng - Tận tâm. Chúng tôi chuyên thiết kế và thi công xây dựng nhà phố, biệt thự chuyên nghiệp.",
    "Chuyen thiet ke, thi cong xay dung, sua chua va cai tao nha tron goi tai TP.HCM, Binh Duong, Dong Nai va cac tinh lan can.": "Chuyên thiết kế, thi công xây dựng, sửa chữa và cải tạo nhà trọn gói tại TP.HCM, Bình Dương, Đồng Nai và các tỉnh lân cận.",
    "Voi tam nhin tro thanh cong ty hang dau trong nganh kien truc va xay dung, Sao Khue tu hao so huu doi ngu kien truc su, ky su gioi chuyen mon va giau nhiet huyet.": "Với tầm nhìn trở thành công ty hàng đầu trong ngành kiến trúc và xây dựng, Sao Khuê tự hào sở hữu đội ngũ kiến trúc sư, kỹ sư giỏi chuyên môn và giàu nhiệt huyết.",
    "KIEN TAO KHONG GIAN SONG DANG CAP": "KIẾN TẠO KHÔNG GIAN SỐNG ĐẲNG CẤP",
    "Thiet ke va thi cong nha pho, biet thu tron goi": "Thiết kế và thi công nhà phố, biệt thự trọn gói",
    "Cong ty TNHH Kien Truc Sao Khue cam ket mang den nhung giai phap khong gian hoan hao, toi uu chi phi va chat luong vuot troi.": "Công ty TNHH Kiến Trúc Sao Khuê cam kết mang đến những giải pháp không gian hoàn hảo, tối ưu chi phí và chất lượng vượt trội.",
    "UY TIN - CHAT LUONG - TAN TAM": "UY TÍN - CHẤT LƯỢNG - TẬN TÂM",
    "Xay dung biet thu hien dai": "Xây dựng biệt thự hiện đại",
    "Voi doi ngu ky su, kien truc su giau kinh nghiem, chung toi tu hao dong hanh cung hang tram gia dinh kien tao to am mo uoc.": "Với đội ngũ kỹ sư, kiến trúc sư giàu kinh nghiệm, chúng tôi tự hào đồng hành cùng hàng trăm gia đình kiến tạo tổ ấm mơ ước.",
    "THI CONG DUNG TIEN DO VA BAO HANH DAI HAN": "THI CÔNG ĐÚNG TIẾN ĐỘ VÀ BẢO HÀNH DÀI HẠN",
    "Quan ly du an chuyen nghiep": "Quản lý dự án chuyên nghiệp",
    "Minh bach trong bao gia, su dung vat tu chinh hang, khong phat sinh chi phi. Bao hanh ket cau len den 10 nam.": "Minh bạch trong báo giá, sử dụng vật tư chính hãng, không phát sinh chi phí. Bảo hành kết cấu lên đến 10 năm.",
    "KHONG BAN THAU": "KHÔNG BÁN THẦU",
    "Sao Khue truc tiep thi cong, quan ly nghiem ngat chat luong du an.": "Sao Khuê trực tiếp thi công, quản lý nghiêm ngặt chất lượng dự án.",
    "VAT TU CHAT LUONG": "VẬT TƯ CHẤT LƯỢNG",
    "Cam ket su dung dung chung loai vat tu chinh hang da ky ket.": "Cam kết sử dụng đúng chủng loại vật tư chính hãng đã ký kết.",
    "DUNG TIEN DO": "ĐÚNG TIẾN ĐỘ",
    "Quan ly tien do chuyen nghiep, ban giao nha dung thoi han.": "Quản lý tiến độ chuyên nghiệp, bàn giao nhà đúng thời hạn.",
    "TU VAN MIEN PHI": "TƯ VẤN MIỄN PHÍ",
    "Khao sat va tu van tan noi mien phi, nhiet tinh, nhanh chong.": "Khảo sát và tư vấn tận nơi miễn phí, nhiệt tình, nhanh chóng.",
    "BAO GIA CANH TRANH": "BÁO GIÁ CẠNH TRANH",
    "Bang gia chi tiet, minh bach, phu hop voi ngan sach cua ban.": "Bảng giá chi tiết, minh bạch, phù hợp với ngân sách của bạn.",
    "DOI NGU CHUYEN NGHIEP": "ĐỘI NGŨ CHUYÊN NGHIỆP",
    "Kien truc su, ky su, tho thi cong lanh nghe, giau kinh nghiem.": "Kiến trúc sư, kỹ sư, thợ thi công lành nghề, giàu kinh nghiệm.",
    "CAM KET BAO HANH": "CAM KẾT BẢO HÀNH",
    "Bao hanh ket cau 10 nam, bao hanh hoan thien 1-3 nam.": "Bảo hành kết cấu 10 năm, bảo hành hoàn thiện 1-3 năm.",
    "SANG TAO, THAM MY": "SÁNG TẠO, THẨM MỸ",
    "Thiet ke hien dai, toi uu cong nang va tinh tham my cao.": "Thiết kế hiện đại, tối ưu công năng và tính thẩm mỹ cao.",
    "KHONG PHAT SINH": "KHÔNG PHÁT SINH",
    "Du toan chinh xac, cam ket khong phat sinh chi phi.": "Dự toán chính xác, cam kết không phát sinh chi phí.",
    "XAY DUNG PHAN THO": "XÂY DỰNG PHẦN THÔ",
    "Bao gom nhan cong va vat tu tho": "Bao gồm nhân công và vật tư thô",
    "Cung cap vat tu tho": "Cung cấp vật tư thô",
    "Nhan cong xay tho toan bo cong trinh": "Nhân công xây thô toàn bộ công trình",
    "Nhan cong hoan thien co ban": "Nhân công hoàn thiện cơ bản",
    "Lap dat he thong dien nuoc am tuong": "Lắp đặt hệ thống điện nước âm tường",
    "Bao hanh ket cau 10 nam": "Bảo hành kết cấu 10 năm",
    "Nhan bao gia chi tiet": "Nhận báo giá chi tiết",
    "XAY NHA TRON GOI": "XÂY NHÀ TRỌN GÓI",
    "Chia khoa trao tay - vao o ngay": "Chìa khóa trao tay - vào ở ngay",
    "Bao gom toan bo dich vu xay tho": "Bao gồm toàn bộ dịch vụ xây thô",
    "Cung cap vat tu hoan thien": "Cung cấp vật tư hoàn thiện",
    "Lap dat cua, lan can, cau thang, thiet bi ve sinh": "Lắp đặt cửa, lan can, cầu thang, thiết bị vệ sinh",
    "Mien phi thiet ke kien truc 2D/3D": "Miễn phí thiết kế kiến trúc 2D/3D",
    "Bao hanh hoan thien 12-36 thang": "Bảo hành hoàn thiện 12-36 tháng",
    "Khach hang la tren het - luon lang nghe va thau hieu": "Khách hàng là trên hết - luôn lắng nghe và thấu hiểu",
    "Sang tao khong ngung - mang den thiet ke doc ban": "Sáng tạo không ngừng - mang đến thiết kế độc bản",
    "Doi ngu giau kinh nghiem, tan tam voi tung du an": "Đội ngũ giàu kinh nghiệm, tận tâm với từng dự án",
    "Cam ket hanh dong, thi cong dung tien do va chat luong": "Cam kết hành động, thi công đúng tiến độ và chất lượng",
    "Cong thuc tham khao theo don gia xay dung nha pho/biet thu pho bien tren thi truong.": "Công thức tham khảo theo đơn giá xây dựng nhà phố/biệt thự phổ biến trên thị trường.",
    "Xem video": "Xem video",
  };

  const mapped = replacements[value] ?? value;
  return mapped.replace(/, Quan Bình Thạnh,/g, ", Quận Bình Thạnh,");
}

export function restoreHeroSlides(slides: HeroSlide[] | null | undefined) {
  return (slides ?? []).map((slide) => ({
    ...slide,
    title: restoreKnownVietnameseText(slide.title),
    subtitle: restoreKnownVietnameseText(slide.subtitle),
    description: restoreKnownVietnameseText(slide.description),
  }));
}

export function restoreCommitments(items: CommitmentItem[] | null | undefined) {
  return (items ?? []).map((item) => ({
    ...item,
    title: restoreKnownVietnameseText(item.title),
    desc: restoreKnownVietnameseText(item.desc),
  }));
}

export function restorePricing(items: PricingItem[] | null | undefined) {
  return (items ?? []).map((item) => ({
    ...item,
    name: restoreKnownVietnameseText(item.name),
    unit: item.unit === "d/m2" ? "đ/m²" : item.unit,
    note: restoreKnownVietnameseText(item.note),
    ctaLabel: restoreKnownVietnameseText(item.ctaLabel),
    features: (item.features ?? []).map((feature) => restoreKnownVietnameseText(feature)),
  }));
}

export interface SiteSettingsFull extends SiteSettings {
  loadingLogoUrl?: string;
  homeVideoUrl?: string;
  homeVideoLabel?: string;
  homeAboutEyebrow?: string;
  homeAboutTitle?: string;
  homeAboutIntro?: string;
  homeAboutBody?: string;
  homeAboutPointsJson?: string;
  homeAboutImageUrl?: string;
  homeAboutExperienceLabel?: string;
  homeAboutExperienceYears?: string;
  homeCalculatorConfigJson?: string;
  homeStatsJson?: string;
  homeTestimonialsJson?: string;
  homeFaqJson?: string;
  homeProcessJson?: string;
  categoryPagesJson?: string;
  homeSectionMetaJson?: string;
  homeCtaJson?: string;
  homeQuoteServicesJson?: string;
  homeContactJson?: string;
  topBarSlogan?: string;
  gaTrackingId?: string;
  gscVerification?: string;
  googleMapsUrl?: string;
  googleMapEmbed?: string;
  facebookUrl2?: string;
  facebookLabel1?: string;
  facebookLabel2?: string;
  messengerUrl2?: string;
  messengerLabel1?: string;
  messengerLabel2?: string;
  navMenuJson?: string;
  pageBannersJson?: string;
  homeFeaturedPostsJson?: string;
  opengraphImageUrl?: string;
}

function normalizeOfficeAddress(value: string, branch: "hcm" | "daklak"): string {
  const raw = value.replace(/\s+/g, " ").trim();
  if (branch === "hcm") {
    if (
      !raw ||
      /245\/[58]\s*Bình Lợi|245\/[58]\s*Binh Loi|Vạn Phúc|Van Phuc/i.test(raw)
    ) {
      return defaultSiteSettings.address1 as string;
    }
    return raw;
  }
  if (
    !raw ||
    (/Đắk Lắk|Dak Lak/i.test(raw) === false &&
      /TP\.?\s*HCM|Hồ Chí Minh|Ho Chi Minh|Phước Long|Phuoc Long|Gia Hoà|Gia Hoa|Đường 9B|Duong 9B|Bình Lợi|Binh Loi|Vạn Phúc|Van Phuc/i.test(
        raw,
      ))
  ) {
    return defaultSiteSettings.address2 as string;
  }
  return raw;
}

function normalizeContactEmail(value: string): string {
  const raw = value.trim().toLowerCase();
  if (!raw || raw === "kientrucsaokhue@gmail.com" || raw === "ctxaydungsaokhue@gmail.com") {
    return defaultSiteSettings.email as string;
  }
  return value.trim();
}

function normalizeMapsUrl(value: string): string {
  const raw = value.trim();
  if (!raw || raw.includes("XcU4ACAs2tM159TGA")) {
    return DEFAULT_GOOGLE_MAPS_LINK;
  }
  return raw;
}

function normalizeMapEmbed(value: string): string {
  const raw = value.trim();
  if (!raw || /Vạn Phúc|Van Phuc|XcU4ACAs2tM159TGA/i.test(raw)) {
    return DEFAULT_GOOGLE_MAP_EMBED;
  }
  return raw;
}

export function useSiteSettings(): SiteSettingsFull {
  const { data, error } = useGetSiteSettings({
    // Removed the invalid 'query' wrapper!
    ...({ staleTime: 60000, retry: 1 } as any),
  });
  
  if (error) {
    console.warn("[useSiteSettings] Using defaults due to error:", error);
  }
  
  const merged = { ...defaultSiteSettings, ...(data as Record<string, unknown> | undefined) } as SiteSettingsFull;
  const address1Raw = restoreKnownVietnameseText(merged.address1 as string);
  const address2Raw = restoreKnownVietnameseText(merged.address2 as string);
  return {
    ...merged,
    gscVerification: (merged.gscVerification as string)?.trim() || GSC_VERIFICATION_TOKEN,
    logoUrl: resolveLogoUrl(merged.logoUrl as string),
    loadingLogoUrl: resolveLogoUrl((merged.loadingLogoUrl as string) || (merged.logoUrl as string)),
    companyName: restoreKnownVietnameseText(merged.companyName as string),
    footerDescription: restoreKnownVietnameseText(merged.footerDescription as string),
    taxCode: (merged.taxCode as string)?.trim() || (defaultSiteSettings.taxCode as string),
    email: normalizeContactEmail(String(merged.email ?? "")),
    address1: normalizeOfficeAddress(address1Raw, "hcm"),
    address2: normalizeOfficeAddress(address2Raw, "daklak"),
    googleMapsUrl: normalizeMapsUrl(String(merged.googleMapsUrl ?? "")),
    googleMapEmbed: normalizeMapEmbed(String(merged.googleMapEmbed ?? "")),
    hotline1: (merged.hotline1 as string)?.trim() || (merged.hotline2 as string)?.trim() || PRIMARY_PHONE,
    hotline2: "",
    homeAboutEyebrow: restoreKnownVietnameseText(merged.homeAboutEyebrow as string),
    homeAboutTitle: restoreKnownVietnameseText(merged.homeAboutTitle as string),
    homeAboutIntro: restoreKnownVietnameseText(merged.homeAboutIntro as string),
    homeAboutBody: restoreKnownVietnameseText(merged.homeAboutBody as string),
    homeAboutExperienceLabel: restoreKnownVietnameseText(merged.homeAboutExperienceLabel as string),
  };
}

export function useHeroSlides(): HeroSlide[] {
  const settings = useSiteSettings();
  const parsed = parseJsonArray<HeroSlide>(settings.heroSlidesJson, defaultHeroSlides);
  // Dùng bộ 3 slide mặc định khi DB chưa cấu hình đủ (ví dụ chỉ còn 1 slide cũ)
  const slides = parsed.filter((s) => s.image?.trim()).length >= 3 ? parsed : defaultHeroSlides;
  return restoreHeroSlides(slides);
}

export function useCommitments(): CommitmentItem[] {
  const settings = useSiteSettings();
  return restoreCommitments(parseJsonArray(settings.homeCommitmentsJson, defaultCommitments));
}

export function usePricingItems(): PricingItem[] {
  const settings = useSiteSettings();
  return restorePricing(parseJsonArray(settings.homePricingJson, defaultPricingItems));
}

export function useHomeVideo(): HomeVideoSettings {
  const settings = useSiteSettings();
  return {
    url: settings.homeVideoUrl || "",
    label: settings.homeVideoLabel || "Xem video",
  };
}

export function useCalculatorConfig(): CostCalculatorConfig {
  const settings = useSiteSettings();
  return parseJsonObject(settings.homeCalculatorConfigJson, {
    phanThoRates: { "trung-binh": 3550000, "tb-kha": 3700000, "kha": 3800000 },
    tronGoiRates: { "trung-binh": 4850000, "tb-kha": 5500000, "kha": 6700000 },
    note: "Công thức tham khảo theo đơn giá xây dựng nhà phố/biệt thự phổ biến trên thị trường.",
  });
}

const STOCK_ABOUT_IMAGE = /unsplash\.com|images\.unsplash|\/images\/project_|\/images\/interior_/i;

function resolveAboutImageUrl(url?: string): string {
  const val = (url ?? "").trim();
  if (!val || STOCK_ABOUT_IMAGE.test(val)) {
    return defaultSiteSettings.homeAboutImageUrl;
  }
  if (val.startsWith("/images/about.")) {
    return `${val.split("?")[0]}?v=2`;
  }
  return val;
}

export function useAboutContent() {
  const settings = useSiteSettings();

  return {
    eyebrow: settings.homeAboutEyebrow || defaultSiteSettings.homeAboutEyebrow,
    title: settings.homeAboutTitle || defaultSiteSettings.homeAboutTitle,
    intro: settings.homeAboutIntro || defaultSiteSettings.homeAboutIntro,
    body: settings.homeAboutBody || defaultSiteSettings.homeAboutBody,
    imageUrl: resolveAboutImageUrl(settings.homeAboutImageUrl),
    experienceLabel:
      restoreKnownVietnameseText(
        settings.homeAboutExperienceLabel || defaultSiteSettings.homeAboutExperienceLabel,
      ),
    experienceYears:
      settings.homeAboutExperienceYears || defaultSiteSettings.homeAboutExperienceYears,
    points: parseJsonArray(settings.homeAboutPointsJson, defaultAboutPoints).map((point) =>
      restoreKnownVietnameseText(point),
    ),
  };
}

export function useHomeStats(): StatItem[] {
  const settings = useSiteSettings();
  return parseJsonArray(settings.homeStatsJson, defaultStats);
}

export function useTestimonials(): TestimonialItem[] {
  const settings = useSiteSettings();
  return parseJsonArray(settings.homeTestimonialsJson, defaultTestimonials);
}

export function useFaqs(): FaqItem[] {
  const settings = useSiteSettings();
  const faqs = parseJsonArray(settings.homeFaqJson, defaultFaqs);
  const lead = defaultFaqs[0];
  if (!lead || faqs.some((item) => /xây nhà trọn gói tphcm/i.test(item.q))) return faqs;
  return [lead, ...faqs];
}

export function useProcessSteps(): ProcessStep[] {
  const settings = useSiteSettings();
  return parseJsonArray(settings.homeProcessJson, defaultProcessSteps);
}

export function useCategoryPages(): CategoryPagesMap {
  const settings = useSiteSettings();
  const parsed = parseJsonObject<CategoryPagesMap>(settings.categoryPagesJson, defaultCategoryPages);
  return Object.keys(parsed).length > 0 ? parsed : defaultCategoryPages;
}

export function useSectionMeta(): HomeSectionMeta {
  const settings = useSiteSettings();
  return parseJsonObject(settings.homeSectionMetaJson, defaultSectionMeta);
}

export function useCtaBanner(): CtaBannerContent {
  const settings = useSiteSettings();
  return parseJsonObject(settings.homeCtaJson, defaultCtaBanner);
}

const QUOTE_SERVICE_LINKS: Record<string, string> = {
  "xây nhà trọn gói": "/dich-vu/xay-nha-tron-goi-tphcm",
  "sửa chữa nhà": "/dich-vu/sua-nha-tron-goi-tphcm",
  "xây dựng phần thô": "/dich-vu/xay-dung-phan-tho",
  "thiết kế nhà": "/dich-vu/thiet-ke-nha",
};

/** CMS cũ trỏ cả 4 vòng tròn về /bao-gia — đưa link về đúng trang dịch vụ. */
function withMoneyQuoteLinks(items: QuoteServiceItem[]): QuoteServiceItem[] {
  return items.map((item) => {
    const key = item.title.replace(/\s+/g, " ").trim().toLowerCase();
    const href = QUOTE_SERVICE_LINKS[key];
    if (!href) return item;
    if (item.link === "/bao-gia" || item.link === "/dich-vu") return { ...item, link: href };
    return item;
  });
}

export function useQuoteServices(): QuoteServiceItem[] {
  const settings = useSiteSettings();
  return withMoneyQuoteLinks(parseJsonArray(settings.homeQuoteServicesJson, defaultQuoteServices));
}

export function useContactSection(): ContactSectionContent {
  const settings = useSiteSettings();
  return parseJsonObject(settings.homeContactJson, defaultContactSection);
}

export function useTopBarSlogan(): string {
  const settings = useSiteSettings();
  return settings.topBarSlogan || defaultSiteSettings.topBarSlogan;
}

function withTurnkeyNavLabel(item: MenuItem): MenuItem {
  const title =
    item.title === "BÁO GIÁ THIẾT KẾ" && item.href === "/bao-gia"
      ? "BÁO GIÁ XÂY NHÀ"
      : item.title === "XÂY MỚI" &&
          (item.href === "/dich-vu/xay-nha-tron-goi-tphcm" ||
            item.href === "/dich-vu/xay-nha-tron-goi-tphcm-2026" ||
            item.href === "/dich-vu/xay-nha-tron-goi" ||
            item.href === "/xay-moi")
        ? "XÂY TRỌN GÓI"
        : item.title === "XÂY TRỌN GÓI TP.HCM"
          ? "XÂY NHÀ TRỌN GÓI TPHCM"
          : item.title;
  const keepExperiencePage = item.title === "KINH NGHIỆM XÂY MỚI";
  const href = keepExperiencePage
    ? "/xay-moi"
    : item.title === "CẢI TẠO NHÀ CŨ" && item.href === "/cai-tao-nha"
      ? "/dich-vu/cai-tao-nha-cu"
      : item.href === "/xay-moi" ||
          item.href === "/dich-vu/xay-nha-tron-goi" ||
          item.href === "/dich-vu/xay-nha-tron-goi-tphcm-2026"
        ? "/dich-vu/xay-nha-tron-goi-tphcm"
        : item.href;
  return {
    ...item,
    title,
    href,
    children: item.children?.map(withTurnkeyNavLabel),
  };
}

export function useNavMenu(): MenuItem[] {
  const settings = useSiteSettings();
  const menu = parseJsonArray(settings.navMenuJson, defaultNavMenu).map(withTurnkeyNavLabel);
  if (menu.some((item) => item.href === "/mau-nha")) return menu;
  const mauNha = defaultNavMenu.find((item) => item.href === "/mau-nha");
  if (!mauNha) return menu;
  const insertAt = menu.findIndex((item) => item.title === "CẢI TẠO");
  const next = [...menu];
  next.splice(insertAt >= 0 ? insertAt : Math.max(next.length - 1, 0), 0, mauNha);
  return next;
}

export function usePageBanners(): PageBannersMap {
  const settings = useSiteSettings();
  return parseJsonObject(settings.pageBannersJson, defaultPageBanners);
}

export function usePageBanner(key: keyof PageBannersMap): PageBannerContent {
  return usePageBanners()[key];
}

export function useFeaturedPostsConfig(): FeaturedPostsConfig {
  const settings = useSiteSettings();
  return parseJsonObject(settings.homeFeaturedPostsJson, defaultFeaturedPosts);
}

export function useGoogleMapEmbed(): string {
  const settings = useSiteSettings();
  return String((settings as SiteSettings & { googleMapEmbed?: string }).googleMapEmbed ?? "");
}

export function useOpenGraphImage(): string {
  const settings = useSiteSettings();
  const custom = settings.opengraphImageUrl?.trim();
  if (custom) return resolveLogoUrl(custom);
  return BUNDLED_OPENGRAPH_URL;
}

export function usePrimaryPhone(): string {
  const s = useSiteSettings();
  return s.hotline1?.trim() || PRIMARY_PHONE;
}

export function telHref(phone?: string | null): string {
  return `tel:${(phone ?? "").replace(/\s+/g, "")}`;
}
