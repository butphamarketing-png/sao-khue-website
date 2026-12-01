import {
  buildCtrExcerpt,
  buildCtrMetaDescription,
  buildCtrMetaTitle,
  faqSection,
  homeLinkParagraph,
  imageFigure,
  seoCtaBlock,
} from "../article-seo-blocks";
import { slugImage } from "../site-images";

const SLUG = "cong-ty-xay-dung-tphcm";
const KEYWORD = "công ty xây dựng tphcm";
const FOCUS = KEYWORD;
const IMG_1 = slugImage(SLUG, 0);
const IMG_2 = slugImage(SLUG, 1);
const IMG_3 = slugImage(SLUG, 2);

/** Trang support brand — intent “công ty xây dựng TP.HCM”; money keyword giữ tại hub xây nhà trọn gói. */
export const congTyXayDungTphcm = {
  title: "Công Ty Xây Dựng Uy Tín Tại TP.HCM 2026 | Sao Khuê",
  excerpt: buildCtrExcerpt(KEYWORD, {
    slug: SLUG,
    batchTopic: "contractor",
    location: "TP.HCM",
  }),
  metaTitle: buildCtrMetaTitle(KEYWORD, { slug: SLUG, batchTopic: "contractor" }),
  metaDescription: buildCtrMetaDescription(KEYWORD, {
    slug: SLUG,
    batchTopic: "contractor",
    location: "TP.HCM",
  }),
  metaKeywords:
    "công ty xây dựng tphcm, công ty xây dựng tp.hcm, công ty xây dựng uy tín tphcm, nhà thầu xây dựng tphcm, xây dựng tphcm, kiến trúc sao khuê",
  imageAlt: "công ty xây dựng tphcm — Kiến Trúc Sao Khuê thiết kế thi công nhà ở",
  imageCaption: "Công ty xây dựng TP.HCM — thi công nhà phố trọn gói Kiến Trúc Sao Khuê",
  content: `
<h2>Công ty xây dựng TP.HCM uy tín — chọn đơn vị nào cho an toàn?</h2>
<p>Khi gõ <strong>công ty xây dựng TP.HCM</strong> trên Google, bạn sẽ thấy hàng loạt quảng cáo, trang báo giá mẫu và profile mỏng. Trong khi đó, một căn nhà là tài sản lớn, thi công kéo dài 4–12 tháng — sai đối tác có thể kéo theo chậm tiến độ, phát sinh, kết cấu không đảm bảo hoặc tranh chấp thanh toán.</p>
<p><strong>Công ty TNHH Kiến Trúc Sao Khuê</strong> là <strong>công ty xây dựng tại TP.HCM</strong> chuyên nhà ở dân dụng: thiết kế, xây mới trọn gói, sửa chữa – cải tạo – nâng tầng. Bài viết giúp bạn đối chiếu tiêu chí chọn <strong>công ty xây dựng uy tín</strong> và hiểu cách Sao Khuê làm việc — chi tiết báo giá &amp; gói thi công nằm ở <a href="/dich-vu/xay-nha-tron-goi-tphcm">xây nhà trọn gói TP.HCM</a>.</p>
${homeLinkParagraph()}

${imageFigure(IMG_1, FOCUS, 1)}

<h2>Công ty xây dựng TP.HCM khác gì nhà thầu, thợ xưởng hay môi giới?</h2>
<table>
  <thead>
    <tr><th>Tiêu chí</th><th>Công ty xây dựng (pháp nhân)</th><th>Đội thợ / môi giới</th></tr>
  </thead>
  <tbody>
    <tr><td>Hợp đồng &amp; MST</td><td>Công ty TNHH, hợp đồng đầy đủ, bảo hành văn bản</td><td>Thường chỉ biên nhận, khó khiếu nại</td></tr>
    <tr><td>Thiết kế – thi công</td><td>Một đầu mối, hồ sơ kỹ thuật</td><td>Thường thi công không bản vẽ</td></tr>
    <tr><td>Giám sát</td><td>Kỹ sư nghiệm thu móng, cốt thép</td><td>Chủ nhà tự giám sát</td></tr>
    <tr><td>Bảo hành kết cấu</td><td>Sao Khuê: 10 năm theo HĐ</td><td>Ít cam kết dài hạn</td></tr>
  </tbody>
</table>
<p>So sánh thêm: <a href="/tin-tuc/nha-thau-xay-nha-tron-goi-tphcm">nhà thầu xây nhà trọn gói TP.HCM</a> (góc nhìn chọn nhà thầu) và <a href="/tin-tuc/cong-ty-xay-dung-nha-pho-uy-tin-tphcm">công ty xây dựng nhà phố uy tín</a> (chuyên sâu nhà phố).</p>

<h2>Phân luồng nội dung — tránh nhầm với trang báo giá</h2>
<p>Từ khóa <em>công ty xây dựng tphcm</em> thường mang intent <strong>thương hiệu / tìm đối tác</strong>. Trên site Sao Khuê:</p>
<ul>
  <li><strong>Trang này</strong> — năng lực công ty, phạm vi, quy trình, cam kết.</li>
  <li><a href="/dich-vu/xay-nha-tron-goi-tphcm">Xây nhà trọn gói TP.HCM</a> — đơn giá, quy trình, case khi sẵn sàng ký HĐ xây mới.</li>
  <li><a href="/dich-vu/sua-nha-tron-goi-tphcm">Sửa nhà trọn gói</a> — cải tạo, chống thấm, nâng tầng.</li>
  <li><a href="/bai-viet/ve-chung-toi">Về chúng tôi</a> — pháp nhân, trụ sở, con số.</li>
</ul>

<h2>Checklist chọn công ty xây dựng TP.HCM uy tín</h2>
<ol>
  <li><strong>Pháp nhân:</strong> Công ty TNHH, MST, địa chỉ văn phòng cố định — xem tại <a href="/bai-viet/ve-chung-toi">giới thiệu Sao Khuê</a>.</li>
  <li><strong>Portfolio thật:</strong> Công trình cùng loại, cho xem site đang thi công — <a href="/cong-trinh">/cong-trinh</a>.</li>
  <li><strong>Báo giá chi tiết:</strong> Dự toán hạng mục, vật tư; hạn chế phát sinh khi không đổi thiết kế — <a href="/bao-gia">báo giá</a>.</li>
  <li><strong>Giám sát kỹ thuật:</strong> Nghiệm thu từng mốc trước thanh toán.</li>
  <li><strong>Bảo hành:</strong> Kết cấu bằng văn bản (Sao Khuê: 10 năm).</li>
</ol>
<p>Dấu hiệu rủi ro: giá thấp bất thường, ứng &gt;50% không gắn tiến độ, không cho xem HĐ mẫu hoặc công trình.</p>

${imageFigure(IMG_2, FOCUS, 2)}

<h2>Dịch vụ xây dựng Sao Khuê tại TP.HCM</h2>
<ul>
  <li><a href="/dich-vu/thiet-ke-nha">Thiết kế nhà</a> — nhà phố, biệt thự, 2D/3D.</li>
  <li><a href="/dich-vu/xay-nha-tron-goi-tphcm">Xây nhà trọn gói</a>, <a href="/dich-vu/xay-dung-phan-tho">phần thô</a>, <a href="/dich-vu/hoan-thien-nha">hoàn thiện</a>.</li>
  <li><a href="/dich-vu/sua-nha-tron-goi-tphcm">Sửa nhà trọn gói</a>, <a href="/dich-vu/nang-tang-nha-pho">nâng tầng nhà phố</a>, <a href="/cai-tao-nha">cải tạo nhà</a>.</li>
  <li><a href="/cong-trinh/xay-nha-pho-binh-thanh">Case nhà phố Bình Thạnh</a> và khu vực lân cận.</li>
</ul>
<p>Phục vụ nội thành (Bình Thạnh, Thủ Đức, Gò Vấp, Tân Bình, Q.7…) và <a href="/dich-vu/xay-nha-tron-goi-binh-duong">Bình Dương</a>, <a href="/dich-vu/xay-nha-tron-goi-dong-nai">Đồng Nai</a>.</p>

<h2>Quy trình làm việc — 5 bước</h2>
<ol>
  <li>Tiếp nhận: <strong>0909 075 668</strong> hoặc <a href="/lien-he">liên hệ</a>.</li>
  <li>Khảo sát hiện trường (miễn phí khi trong phạm vi phục vụ).</li>
  <li>Thiết kế / dự toán, chốt phương án.</li>
  <li>Ký HĐ — thi công — nghiệm thu từng giai đoạn.</li>
  <li>Bàn giao, biên bản bảo hành.</li>
</ol>

<h2>Thông tin pháp lý &amp; tin cậy</h2>
<ul>
  <li><strong>Trụ sở:</strong> 245/8 Bình Lợi, Phường 13, Quận Bình Thạnh, TP.HCM (xem <a href="/bai-viet/ve-chung-toi">chi tiết</a>).</li>
  <li><strong>Kinh nghiệm:</strong> 10+ năm · 500+ công trình · trực tiếp quản lý thi công.</li>
  <li><strong>Cam kết:</strong> Vật tư đúng HĐ; cập nhật ảnh tiến độ; BH kết cấu 10 năm.</li>
</ul>

${imageFigure(IMG_3, FOCUS, 3)}

${faqSection(
  [
    {
      q: "Công ty xây dựng TP.HCM uy tín cần giấy tờ gì?",
      a: "MST, đăng ký kinh doanh, hợp đồng mẫu có list vật tư và mốc thanh toán, cam kết bảo hành kết cấu. Sao Khuê cung cấp khi làm việc trực tiếp tại văn phòng hoặc trên công trình.",
    },
    {
      q: "Sao Khuê có phải công ty xây dựng giá rẻ không?",
      a: "Chúng tôi cạnh tranh bằng minh bạch dự toán và chất lượng bàn giao, không hứa giá thấp bất hợp lý. Xem đơn giá tham khảo trên <a href=\"/dich-vu/xay-nha-tron-goi-tphcm\">xây nhà trọn gói TP.HCM</a> sau khảo sát.",
    },
    {
      q: "Khác gì trang xây nhà trọn gói TP.HCM?",
      a: "Trang hiện tại trả lời “công ty xây dựng nào tại TP.HCM”; <a href=\"/dich-vu/xay-nha-tron-goi-tphcm\">hub xây nhà</a> đi sâu báo giá, quy trình và cam kết gói xây mới.",
    },
    {
      q: "Có khảo sát miễn phí không?",
      a: "Có, cho công trình TP.HCM và lân cận trong phạm vi đội khảo sát. Gọi 0909 075 668 đặt lịch.",
    },
    {
      q: "Công ty có nhận chỉ phần thô hoặc hoàn thiện không?",
      a: "Có — xem <a href=\"/dich-vu/xay-dung-phan-tho\">xây phần thô</a> và <a href=\"/dich-vu/hoan-thien-nha\">hoàn thiện nhà</a> khi bạn đã có thiết kế hoặc khung sẵn.",
    },
    {
      q: "Làm việc với công ty xây dựng Sao Khuê mất bao lâu để có báo giá?",
      a: "Sau khảo sát và nắm quy mô, thường vài ngày làm việc cho dự toán sơ bộ; báo giá chuẩn hơn khi đã có mặt bằng / thiết kế.",
    },
  ],
  "FAQ — Câu hỏi về công ty xây dựng TP.HCM",
)}

${seoCtaBlock("công ty xây dựng TP.HCM")}

<h2>Kết luận</h2>
<p>Chọn đúng <strong>công ty xây dựng TP.HCM</strong> là bước đầu để kiểm soát chi phí, tiến độ và an toàn kết cấu. Ưu tiên đơn vị có pháp nhân rõ, công trình thực tế, dự toán minh bạch và bảo hành bằng văn bản — sau đó mới so giá.</p>
<p>Cần báo giá cụ thể: <a href="/dich-vu/xay-nha-tron-goi-tphcm">xây nhà trọn gói</a> hoặc <a href="/dich-vu/sua-nha-tron-goi-tphcm">sửa nhà trọn gói</a>. Muốn xem hồ sơ công ty: <a href="/bai-viet/ve-chung-toi">Về chúng tôi</a> · <a href="/lien-he">đặt lịch khảo sát</a>.</p>
`.trim(),
};