import type { MenuItem } from "@/lib/menu";
import { ABOUT_CAPACITY_PATH, ABOUT_COMPANY_PATH, ABOUT_VISION_PATH } from "@/lib/about-pages";

export const aboutNavChildren: MenuItem[] = [
  { title: "Giới thiệu công ty", href: ABOUT_COMPANY_PATH },
  { title: "Tầm nhìn – Sứ mệnh – Giá trị cốt lõi", href: ABOUT_VISION_PATH },
  { title: "Năng lực và đội ngũ nhân sự", href: ABOUT_CAPACITY_PATH },
];

export const headerNavMenu: MenuItem[] = [
  { title: "Trang chủ", href: "/" },
  { title: "Giới thiệu", href: ABOUT_COMPANY_PATH, children: aboutNavChildren },
  { title: "Thiết kế", href: "/thiet-ke" },
  { title: "Xây mới", href: "/xay-moi" },
  { title: "Cải tạo", href: "/cai-tao-nha" },
  { title: "Nhà xưởng", href: "/nha-xuong" },
  { title: "Báo giá", href: "/bao-gia" },
  { title: "Công trình", href: "/cong-trinh" },
  { title: "Tin tức", href: "/tin-tuc" },
  { title: "Liên hệ", href: "/lien-he" },
];
