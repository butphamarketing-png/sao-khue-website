import type { MenuItem } from "@/lib/menu";
import { ABOUT_CAPACITY_PATH, ABOUT_COMPANY_PATH, ABOUT_VISION_PATH } from "@/lib/about-pages";

export const aboutNavChildren: MenuItem[] = [
  { title: "Giới thiệu công ty", href: ABOUT_COMPANY_PATH },
  { title: "Tầm nhìn – Sứ mệnh – Giá trị cốt lõi", href: ABOUT_VISION_PATH },
  { title: "Năng lực và đội ngũ nhân sự", href: ABOUT_CAPACITY_PATH },
];

export const thietKeNavChildren: MenuItem[] = [
  { title: "Tổng quan thiết kế", href: "/thiet-ke" },
  { title: "Thiết kế nhà phố", href: "/dich-vu/thiet-ke-nha-pho" },
  { title: "Thiết kế biệt thự", href: "/dich-vu/thiet-ke-biet-thu" },
  { title: "Thiết kế nhà tân cổ điển", href: "/dich-vu/thiet-ke-nha-tan-co-dien" },
  { title: "Thiết kế nhà cấp 4", href: "/dich-vu/thiet-ke-nha-cap-4" },
  { title: "Thiết kế nhà 2 tầng", href: "/dich-vu/thiet-ke-nha-2-tang" },
  { title: "Mẫu nhà đẹp", href: "/mau-nha" },
  { title: "Quy trình thiết kế", href: "/tin-tuc/thue-thiet-ke-nha-truoc-khi-xay" },
];

export const xayMoiNavChildren: MenuItem[] = [
  { title: "Tổng quan xây mới", href: "/xay-moi" },
  { title: "Xây nhà trọn gói TP.HCM", href: "/dich-vu/xay-nha-tron-goi-tphcm" },
  { title: "Xây phần thô", href: "/dich-vu/xay-dung-phan-tho" },
  { title: "Xây biệt thự", href: "/dich-vu/xay-dung-biet-thu" },
  { title: "Xây nhà 2 tầng", href: "/dich-vu/xay-dung-nha-2-tang" },
  { title: "Xây nhà 3 tầng", href: "/dich-vu/xay-dung-nha-3-tang" },
];

export const caiTaoNavChildren: MenuItem[] = [
  { title: "Cải tạo nhà phố", href: "/cai-tao-nha" },
  { title: "Sửa nhà trọn gói", href: "/dich-vu/sua-nha-tron-goi-tphcm" },
  { title: "Cải tạo nhà cũ", href: "/dich-vu/cai-tao-nha-cu" },
  { title: "Nâng tầng nhà phố", href: "/dich-vu/nang-tang-nha-pho" },
  { title: "Hoàn thiện nhà", href: "/dich-vu/hoan-thien-nha" },
];

export const baoGiaNavChildren: MenuItem[] = [
  { title: "Bảng báo giá", href: "/bao-gia" },
  { title: "Dự toán chi phí xây nhà", href: "/tin-tuc/du-toan-chi-phi-xay-nha" },
  { title: "Báo giá nhà 2 tầng", href: "/tin-tuc/bao-gia-xay-dung-nha-2-tang" },
  { title: "Báo giá nhà 3 tầng", href: "/tin-tuc/bao-gia-xay-dung-nha-3-tang" },
  { title: "Báo giá biệt thự", href: "/tin-tuc/bao-gia-xay-dung-biet-thu" },
  { title: "Báo giá cải tạo nhà cũ", href: "/tin-tuc/bao-gia-cai-tao-nha-cu" },
];

export const congTrinhNavChildren: MenuItem[] = [
  { title: "Tất cả công trình", href: "/cong-trinh" },
  { title: "Nhà phố Bình Thạnh", href: "/cong-trinh/xay-nha-pho-binh-thanh" },
  { title: "Nhà phố Thuận An", href: "/cong-trinh/xay-nha-pho-thuan-an" },
  { title: "Biệt thự Thủ Đức", href: "/cong-trinh/thiet-ke-nha-biet-thu-thu-duc" },
  { title: "Nhà phố hiện đại", href: "/cong-trinh/thiet-ke-nha-phong-cach-hien-dai" },
];

export const headerNavMenu: MenuItem[] = [
  { title: "Trang chủ", href: "/" },
  { title: "Giới thiệu", href: ABOUT_COMPANY_PATH, children: aboutNavChildren },
  { title: "Thiết kế", href: "/thiet-ke", children: thietKeNavChildren },
  { title: "Xây mới", href: "/xay-moi", children: xayMoiNavChildren },
  { title: "Cải tạo", href: "/cai-tao-nha", children: caiTaoNavChildren },
  { title: "Nhà xưởng", href: "/nha-xuong" },
  { title: "Báo giá", href: "/bao-gia", children: baoGiaNavChildren },
  { title: "Công trình", href: "/cong-trinh", children: congTrinhNavChildren },
  { title: "Tin tức", href: "/tin-tuc" },
  { title: "Liên hệ", href: "/lien-he" },
];
