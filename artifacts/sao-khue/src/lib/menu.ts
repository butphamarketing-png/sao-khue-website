import { ABOUT_POST_SLUG } from "./categories";

export type MenuItem = {
  title: string;
  /** Nhãn ngắn trên header desktop — tránh xuống dòng */
  shortTitle?: string;
  href: string;
  category?: string;
  children?: MenuItem[];
};

/** Menu kiểu Quang Hào — thanh ngang + dropdown hover */
export const defaultNavMenu: MenuItem[] = [
  {
    title: "GIỚI THIỆU",
    href: `/bai-viet/${ABOUT_POST_SLUG}`,
    category: "gioi-thieu",
    children: [
      { title: "Giới thiệu công ty", href: `/bai-viet/${ABOUT_POST_SLUG}`, category: "gioi-thieu" },
      { title: "Tầm nhìn – Sứ mệnh – Giá trị cốt lõi", href: "/bai-viet/tam-nhin-su-menh-gia-tri-cot-loi", category: "gioi-thieu" },
      { title: "Năng lực và đội ngũ nhân sự", href: "/bai-viet/nang-luc-va-doi-ngu-nhan-su", category: "gioi-thieu" },
    ],
  },
  {
    title: "BÁO GIÁ",
    href: "/bao-gia",
    children: [
      { title: "BÁO GIÁ TRỌN GÓI", href: "/dich-vu/xay-nha-tron-goi-tphcm" },
      { title: "ĐƠN GIÁ XÂY NHÀ", href: "/dich-vu/xay-nha-tron-goi-tphcm" },
      { title: "CHI PHÍ XÂY NHÀ", href: "/dich-vu/xay-nha-tron-goi-tphcm" },
      { title: "XÂY NHÀ GIÁ RẺ", href: "/dich-vu/xay-nha-tron-goi-tphcm" },
      { title: "BÁO GIÁ PHẦN THÔ", href: "/dich-vu/xay-dung-phan-tho" },
      { title: "BÁO GIÁ CẢI TẠO", href: "/dich-vu/sua-nha-tron-goi-tphcm" },
      { title: "BÁO GIÁ XÂY NHÀ", href: "/bao-gia" },
      { title: "BÁO GIÁ HOÀN THIỆN", href: "/dich-vu/hoan-thien-nha", category: "dich-vu" },
      { title: "QUY TRÌNH", href: "/tin-tuc/quy-trinh-xay-nha-tron-goi-a-z" },
    ],
  },
  {
    title: "THIẾT KẾ",
    href: "/thiet-ke",
    category: "dich-vu",
    children: [
      { title: "THIẾT KẾ NHÀ PHỐ", href: "/dich-vu/thiet-ke-nha-pho", category: "dich-vu" },
      { title: "DỊCH VỤ THIẾT KẾ", href: "/dich-vu/thiet-ke-nha", category: "dich-vu" },
      { title: "THIẾT KẾ NHÀ ĐẸP TP.HCM", href: "/thiet-ke", category: "dich-vu" },
      { title: "THIẾT KẾ NHÀ ĐẸP ĐẮK LẮK", href: "/tin-tuc/thiet-ke-nha-dep-dak-lak", category: "tin-tuc" },
      { title: "THIẾT KẾ BIỆT THỰ", href: "/dich-vu/thiet-ke-biet-thu", category: "dich-vu" },
      { title: "THIẾT KẾ NHÀ TÂN CỔ ĐIỂN", href: "/dich-vu/thiet-ke-nha-tan-co-dien", category: "dich-vu" },
      { title: "THIẾT KẾ NHÀ CẤP 4", href: "/dich-vu/thiet-ke-nha-cap-4", category: "dich-vu" },
      { title: "THIẾT KẾ NHÀ 2 TẦNG", href: "/dich-vu/thiet-ke-nha-2-tang", category: "dich-vu" },
      { title: "THIẾT KẾ NỘI THẤT", href: "/cong-trinh/thiet-ke-nha-phong-cach-hien-dai", category: "cong-trinh" },
      { title: "BÁO GIÁ XÂY NHÀ", href: "/bao-gia" },
      { title: "QUY TRÌNH THIẾT KẾ", href: "/dich-vu/thiet-ke-nha", category: "dich-vu" },
    ],
  },
  {
    title: "XÂY TRỌN GÓI",
    href: "/dich-vu/xay-nha-tron-goi-tphcm",
    category: "dich-vu",
    children: [
      { title: "NHÀ PHỐ", href: "/dich-vu/xay-nha-tron-goi-tphcm", category: "dich-vu" },
      { title: "BIỆT THỰ", href: "/dich-vu/xay-dung-biet-thu", category: "dich-vu" },
      { title: "NHÀ CẤP 4", href: "/mau-nha/cap-4" },
      { title: "XÂY NHÀ TRỌN GÓI TPHCM", href: "/dich-vu/xay-nha-tron-goi-tphcm", category: "dich-vu" },
      { title: "KINH NGHIỆM XÂY MỚI", href: "/xay-moi", category: "dich-vu" },
      { title: "NHÀ 2 TẦNG", href: "/mau-nha/2-tang" },
      { title: "NHÀ 3 TẦNG", href: "/mau-nha/3-tang" },
      { title: "XÂY TRỌN GÓI BÌNH DƯƠNG", href: "/dich-vu/xay-nha-tron-goi-binh-duong", category: "dich-vu" },
      { title: "XÂY TRỌN GÓI ĐỒNG NAI", href: "/dich-vu/xay-nha-tron-goi-dong-nai", category: "dich-vu" },
      { title: "BÁO GIÁ XÂY MỚI", href: "/dich-vu/xay-nha-tron-goi-tphcm", category: "dich-vu" },
      { title: "QUY TRÌNH XÂY NHÀ", href: "/tin-tuc/quy-trinh-xay-nha-tron-goi-a-z", category: "tin-tuc" },
    ],
  },
  {
    title: "MẪU NHÀ",
    href: "/mau-nha",
    children: [
      { title: "NHÀ CẤP 4", href: "/mau-nha/cap-4" },
      { title: "NHÀ 2 TẦNG", href: "/mau-nha/2-tang" },
      { title: "NHÀ 3 TẦNG", href: "/mau-nha/3-tang" },
      { title: "NHÀ 4 TẦNG", href: "/mau-nha/4-tang" },
      { title: "BIỆT THỰ", href: "/mau-nha/biet-thu" },
      { title: "NHÀ ỐNG", href: "/mau-nha/nha-ong" },
    ],
  },
  {
    title: "CẢI TẠO",
    href: "/dich-vu/sua-nha-tron-goi-tphcm",
    category: "dich-vu",
    children: [
      { title: "CẢI TẠO NHÀ CŨ", href: "/dich-vu/cai-tao-nha-cu", category: "dich-vu" },
      { title: "CẢI TẠO NHÀ TRỌN GÓI", href: "/dich-vu/sua-nha-tron-goi-tphcm", category: "dich-vu" },
      { title: "CẢI TẠO NHÀ PHỐ", href: "/cai-tao-nha", category: "dich-vu" },
      { title: "NÂNG TẦNG NHÀ PHỐ", href: "/dich-vu/nang-tang-nha-pho", category: "dich-vu" },
      { title: "CHỐNG THẤM NHÀ", href: "/dich-vu/sua-nha-tron-goi-tphcm", category: "dich-vu" },
      { title: "CẢI TẠO MẶT TIỀN", href: "/cai-tao-nha", category: "dich-vu" },
    ],
  },
  {
    title: "CẨM NANG",
    href: "/tin-tuc",
    category: "tin-tuc",
    children: [
      { title: "Cẩm nang nhà phố", href: "/tin-tuc/cam-nang-xay-nha-2026", category: "tin-tuc" },
      { title: "Cẩm nang biệt thự", href: "/dich-vu/thiet-ke-biet-thu", category: "dich-vu" },
      { title: "Cẩm nang cải tạo nhà", href: "/cai-tao-nha" },
      { title: "Cẩm nang thiết kế", href: "/dich-vu/thiet-ke-nha", category: "dich-vu" },
      { title: "Cẩm nang xây nhà A–Z", href: "/tin-tuc/cam-nang-xay-nha-2026", category: "tin-tuc" },
      { title: "Công ty xây dựng TP.HCM", href: "/tin-tuc/cong-ty-xay-dung-tphcm", category: "tin-tuc" },
      { title: "Xây nhà phố uy tín", href: "/tin-tuc/cong-ty-xay-dung-nha-pho-uy-tin-tphcm", category: "tin-tuc" },
    ],
  },
  {
    title: "TIN TỨC",
    href: "/tin-tuc",
    category: "tin-tuc",
  },
  { title: "LIÊN HỆ", href: "/lien-he" },
];

/** @deprecated use defaultNavMenu or useNavMenu() */
export const navMenu = defaultNavMenu;

export const allCategorySlugs = ["dich-vu", "cong-trinh", "tin-tuc", "gioi-thieu"] as const;

export { findMenuByPath } from "./menu-posts";
