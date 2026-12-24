export type AboutFaq = { q: string; a: string };
export type AboutFigure = { src: string; alt: string; caption: string };
export type AboutLink = { href: string; label: string };

export type AboutSection = {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  cards?: { title: string; text: string }[];
  figures?: AboutFigure[];
  links?: AboutLink[];
};

export type AboutPage = {
  slug: string;
  path: string;
  navTitle: string;
  title: string;
  seoTitle: string;
  description: string;
  keywords: string;
  lead: string;
  image: string;
  imageAlt: string;
  sections: AboutSection[];
  faqs: AboutFaq[];
};

export const ABOUT_COMPANY_PATH = "/bai-viet/ve-chung-toi";
export const ABOUT_VISION_PATH = "/bai-viet/tam-nhin-su-menh-gia-tri-cot-loi";
export const ABOUT_CAPACITY_PATH = "/bai-viet/nang-luc-va-doi-ngu-nhan-su";

const IMG = "/images/thuc-te";

export const aboutPages: AboutPage[] = [
  {
    slug: "ve-chung-toi",
    path: ABOUT_COMPANY_PATH,
    navTitle: "Giới thiệu công ty",
    title: "Giới thiệu công ty Kiến Trúc Sao Khuê",
    seoTitle: "Giới thiệu công ty Sao Khuê | Thiết kế xây dựng",
    description:
      "Giới thiệu Công ty TNHH Thiết kế và Xây dựng Sao Khuê: pháp lý, dịch vụ, quy trình và ảnh công trình thật. MST 0317734955. Hotline 0909 075 668.",
    keywords:
      "giới thiệu công ty sao khuê, kiến trúc sao khuê, công ty xây dựng tphcm, xây nhà trọn gói, thiết kế kiến trúc",
    lead:
      "Công ty TNHH Thiết kế và Xây dựng Sao Khuê thiết kế và thi công nhà ở, cải tạo công trình và nhà xưởng. Khách hàng làm việc với một đầu mối, từ khảo sát hiện trạng đến bàn giao và bảo hành.",
    image: `${IMG}/about-van-phong-doi-ngu.jpg`,
    imageAlt: "Đội ngũ Kiến Trúc Sao Khuê tại văn phòng, phía sau là bảng tầm nhìn, sứ mệnh và giá trị cốt lõi",
    sections: [
      {
        id: "sao-khue-la-ai",
        title: "Sao Khuê là đơn vị thiết kế và xây dựng",
        paragraphs: [
          "Kiến Trúc Sao Khuê là tên giao dịch của Công ty TNHH Thiết kế và Xây dựng Sao Khuê. Công ty nhận thiết kế kiến trúc, xây nhà trọn gói, sửa chữa cải tạo và thi công nhà xưởng. Trụ sở làm việc đặt tại 21 Đường 9B, KDC Gia Hoà, phường Phước Long, TP.HCM. Chi nhánh hỗ trợ khách hàng tại Xuân Thạnh 2, Tây Hòa, Đắk Lắk.",
          "Sao Khuê hoạt động từ năm 2014. Đến nay công ty công bố đã bàn giao hơn 500 công trình. Đội ngũ gồm kiến trúc sư, kỹ sư, giám sát và thợ thi công, khoảng 50 người tùy theo số dự án đang chạy. Con số này thay đổi theo từng giai đoạn, nên khi cần hồ sơ nhân sự chi tiết, khách hàng có thể yêu cầu bộ phận kinh doanh cung cấp trong buổi làm việc.",
          "Cách làm việc của Sao Khuê là giữ một đầu mối cho cả phần tư vấn và phần thi công. Người phụ trách dự án nhận thông tin từ lúc khảo sát, chuyển yêu cầu sang bản vẽ và dự toán, rồi theo dõi hiện trường đến khi bàn giao. Ảnh trên trang này chụp thật tại văn phòng và tại công trình, để khách hàng đối chiếu khi xem tiến độ.",
        ],
        figures: [
          {
            src: `${IMG}/about-nha-pho-hoan-thien.jpg`,
            alt: "Nhà phố hoàn thiện do Kiến Trúc Sao Khuê thi công, mặt tiền trắng và cổng sắt",
            caption: "Nhà phố đã hoàn thiện. Ảnh chụp công trình thật, không dùng phối cảnh thay cho ảnh bàn giao.",
          },
        ],
      },
      {
        id: "phap-ly",
        title: "Thông tin pháp lý và cách kiểm tra",
        bullets: [
          "Tên pháp lý: Công ty TNHH Thiết kế và Xây dựng Sao Khuê",
          "Mã số thuế: 0317734955",
          "Trụ sở: 21 Đường 9B, KDC Gia Hoà, P. Phước Long, TP.HCM",
          "Chi nhánh: Xuân Thạnh 2, Tây Hòa, Đắk Lắk",
          "Hotline: 0909 075 668",
          "Email: ctyxaydungsaokhue@gmail.com",
          "Website: www.kientrucsaokhue.com",
          "Năm bắt đầu hoạt động: 2014",
        ],
        paragraphs: [
          "Trước khi ký hợp đồng, chủ nhà nên đối chiếu tên công ty, mã số thuế và địa chỉ trên báo giá với thông tin trên trang này. Hợp đồng xây dựng cần ghi đúng pháp nhân, hạng mục, vật tư chính, tiến độ và mốc thanh toán. Sao Khuê khuyến khích khách hàng đọc kỹ các mục này trước khi đặt cọc.",
          "Quý khách có thể yêu cầu xem giấy phép kinh doanh và hồ sơ năng lực khi làm việc trực tiếp với bộ phận kinh doanh. Hồ sơ giấy giúp đối chiếu những gì website đang công bố. Nếu một hạng mục chưa có trong hồ sơ hoặc chưa khảo sát được, công ty sẽ nói rõ phần đó chưa đủ điều kiện để chốt giá.",
          "Văn phòng Phước Long dùng để tiếp khách, xem bản vẽ và đối chiếu báo giá. Khảo sát vẫn diễn ra tại đất hoặc tại nhà đang ở.",
        ],
      },
      {
        id: "linh-vuc",
        title: "Sao Khuê nhận những việc gì",
        paragraphs: [
          "Phạm vi việc của công ty xoay quanh nhà ở và công trình phục vụ sản xuất nhỏ. Mỗi nhóm việc có cách khảo sát khác nhau, nên báo giá chỉ lập sau khi đã xem mặt bằng hoặc hiện trạng nhà cũ.",
        ],
        cards: [
          {
            title: "Thiết kế kiến trúc",
            text: "Lập mặt bằng, phối cảnh và hồ sơ kỹ thuật cho nhà phố, biệt thự và công trình ở. Bản vẽ phải dùng được cho thi công và cho thủ tục xin phép khi chủ nhà cần.",
          },
          {
            title: "Xây nhà trọn gói",
            text: "Một hợp đồng từ phần thô đến hoàn thiện. Dự toán tách hạng mục để chủ nhà đối chiếu trước khi ký. Tiến độ có mốc nghiệm thu.",
          },
          {
            title: "Sửa chữa và cải tạo",
            text: "Cải tạo nhà đang ở, chống thấm, sửa công năng, nâng tầng khi kết cấu cho phép. Khảo sát hiện trạng trước, vì nhà cũ thường phát sinh khi mở tường hoặc mở sàn.",
          },
          {
            title: "Nhà xưởng",
            text: "Thiết kế và thi công nhà xưởng, nhà kho theo mặt bằng, lối xe và nhu cầu sản xuất. Hạng mục thường gồm nền, khung, mái và điện nước cơ bản.",
          },
        ],
        links: [
          { href: "/thiet-ke", label: "Thiết kế kiến trúc" },
          { href: "/dich-vu/xay-nha-tron-goi-tphcm", label: "Xây nhà trọn gói TP.HCM" },
          { href: "/cai-tao-nha", label: "Cải tạo nhà" },
          { href: "/nha-xuong", label: "Thi công nhà xưởng" },
        ],
      },
      {
        id: "cach-lam",
        title: "Quy trình làm việc từ khảo sát đến bảo hành",
        paragraphs: [
          "Bước đầu là tiếp nhận nhu cầu qua hotline 0909 075 668, email hoặc form liên hệ. Khách hàng nên gửi vị trí công trình, loại việc cần làm và ảnh hiện trạng nếu có. Thông tin này giúp xếp lịch khảo sát, chưa phải báo giá cuối.",
          "Khi khảo sát, kỹ thuật đo mặt bằng, chụp ảnh, ghi nhận lối vào, nhà liền kề và các điểm cần lưu ý như nền yếu, tường nứt hoặc mái dột. Với nhà xây mới, cần xem hướng đất, chỉ giới và điều kiện tập kết vật tư. Với nhà cải tạo, cần xem phần nào giữ lại và phần nào phải làm lại.",
          "Sau khảo sát, Sao Khuê gửi phương án và dự toán theo hạng mục. Chủ nhà đối chiếu khối lượng, chủng loại vật tư và phần chưa bao gồm. Nếu còn điểm chưa rõ, hai bên chỉnh trước khi ký. Công ty không chốt giá trọn gói khi chưa xem hiện trạng, vì cùng một diện tích nhưng điều kiện thi công có thể khác nhau.",
          "Khi ký hợp đồng, hồ sơ ghi hạng mục, vật tư chính, tiến độ, mốc nghiệm thu và cách xử lý phát sinh. Phát sinh chỉ làm khi chủ nhà xác nhận. Trong lúc thi công, giám sát theo dõi hiện trường và cập nhật theo mốc. Chủ nhà hỏi tiến độ qua người phụ trách dự án.",
          "Nghiệm thu theo từng mốc quan trọng như móng, cốt thép, bê tông, chống thấm và hoàn thiện. Bàn giao kèm hướng dẫn sử dụng các hạng mục đã làm và thông tin bảo hành. Bảo hành kết cấu 10 năm theo nội dung ghi trong hợp đồng. Phần hoàn thiện bảo hành theo thời hạn đã thỏa thuận, thường từ 12 đến 36 tháng tùy hạng mục.",
        ],
        bullets: [
          "Tiếp nhận nhu cầu và hẹn khảo sát.",
          "Đo đạc, chụp ảnh và ghi hiện trạng.",
          "Gửi phương án cùng dự toán tách hạng mục.",
          "Ký hợp đồng, thi công và nghiệm thu từng mốc.",
          "Bàn giao hồ sơ bảo hành và nhận yêu cầu sau bàn giao.",
        ],
        figures: [
          {
            src: `${IMG}/about-le-khoi-cong.jpg`,
            alt: "Lễ khởi công công trình nhà ở của Kiến Trúc Sao Khuê với mâm lễ và bảng thông tin công trình",
            caption: "Lễ khởi công tại nhà phố. Bảng công trình ghi các mốc thiết kế, thi công và hoàn thiện.",
          },
          {
            src: `${IMG}/about-ky-ket-tai-nha.jpg`,
            alt: "Nhân sự Kiến Trúc Sao Khuê cùng khách hàng xem và ký hồ sơ tại nhà",
            caption: "Đối chiếu hồ sơ trước khi ký. Hợp đồng được xem cùng chủ nhà, không chốt miệng.",
          },
        ],
      },
      {
        id: "bao-gia",
        title: "Báo giá, hợp đồng và những gì chủ nhà nên hỏi",
        paragraphs: [
          "Một báo giá dùng được phải tách được phần móng, khung, tường, mái, điện nước, hoàn thiện và các phần chưa bao gồm. Chủ nhà nên hỏi rõ đơn giá theo mét vuông đang tính trên diện tích nào, vì diện tích xây dựng và diện tích sàn không phải lúc nào cũng trùng nhau.",
          "Vật tư cần ghi chủng loại hoặc tiêu chuẩn tương đương. Nếu hợp đồng chỉ ghi chung chung, lúc thi công rất khó đối chiếu. Sao Khuê đưa vật tư chính vào hồ sơ để bộ phận vật tư kiểm tra trước khi đưa vào công trình.",
          "Tiến độ nên có mốc nghiệm thu cốt thép, đổ bê tông và bàn giao. Thanh toán đi theo các mốc đã ký, để hai bên cùng đối chiếu việc đã làm.",
        ],
        figures: [
          {
            src: `${IMG}/about-doi-chieu-ban-ve.jpg`,
            alt: "Kỹ sư Kiến Trúc Sao Khuê đối chiếu bản vẽ và bảng báo giá xây nhà trọn gói với khách hàng",
            caption: "Buổi đối chiếu bản vẽ và bảng báo giá xây nhà trọn gói. Hồ sơ được mở ra để khách hàng xem từng trang.",
          },
        ],
        links: [
          { href: "/bao-gia", label: "Bảng báo giá" },
          { href: "/lien-he", label: "Đặt lịch khảo sát" },
        ],
      },
      {
        id: "pham-vi",
        title: "Khu vực nhận việc và loại công trình thường gặp",
        paragraphs: [
          "Sao Khuê nhận thiết kế và thi công tại TP.HCM, các tỉnh lân cận như Bình Dương, Đồng Nai, Long An, và hỗ trợ khách hàng tại Đắk Lắk theo lịch hẹn khảo sát. Công trình ở xa cần tính thêm điều kiện đi lại của giám sát và cách tập kết vật tư. Những điểm này được nói trước khi ký, không để phát sinh sau.",
          "Tại TP.HCM, việc thường gặp là nhà phố mặt tiền hẹp, nhà trong hẻm, nhà cần cải tạo khi gia đình vẫn đang ở, và nhà xây mới trên đất đã có hạ tầng. Mỗi loại có ràng buộc riêng. Nhà hẻm khó đưa xe vật tư. Nhà đang ở cần chia đợt để sinh hoạt. Nhà mặt tiền cần khớp chỉ giới và mặt đứng với khu phố.",
          "Với khách ở Đắk Lắk, công ty hẹn khảo sát theo lịch, không nhận đo từ xa rồi chốt giá. Chi nhánh tại Xuân Thạnh 2, Tây Hòa là đầu mối để khách địa phương liên hệ. Hồ sơ hợp đồng vẫn ghi rõ pháp nhân và người phụ trách.",
          "Danh sách công trình đã làm nằm tại mục Công trình. Khách hàng muốn xem thêm hiện trường có thể hỏi lịch đi xem, tùy điều kiện an toàn của từng nơi.",
        ],
        figures: [
          {
            src: `${IMG}/about-nha-dang-thi-cong.jpg`,
            alt: "Nhà phố đang thi công phần hoàn thiện mặt tiền, có giàn giáo và thợ Kiến Trúc Sao Khuê",
            caption: "Nhà phố đang hoàn thiện mặt tiền. Giàn giáo và thợ thi công là hiện trường thật.",
          },
        ],
        links: [
          { href: "/cong-trinh", label: "Công trình đã làm" },
          { href: "/bai-viet/tam-nhin-su-menh-gia-tri-cot-loi", label: "Tầm nhìn, sứ mệnh, giá trị cốt lõi" },
          { href: "/bai-viet/nang-luc-va-doi-ngu-nhan-su", label: "Năng lực và đội ngũ nhân sự" },
        ],
      },
      {
        id: "lien-he",
        title: "Liên hệ Sao Khuê",
        paragraphs: [
          "Để được tư vấn, gọi hotline 0909 075 668 hoặc gửi email ctyxaydungsaokhue@gmail.com. Khi liên hệ, nên chuẩn bị vị trí đất hoặc nhà, loại việc cần làm, diện tích sơ bộ và thời điểm muốn khởi công. Nếu đã có bản vẽ, gửi kèm để kỹ thuật đọc trước buổi khảo sát.",
          "Giá mét vuông chỉ để tham khảo cho đến khi khảo sát xong. Sau khảo sát, nếu dự toán chưa khớp ngân sách, hai bên có thể giảm hạng mục hoàn thiện hoặc chia giai đoạn, và phần thay đổi phải được ghi lại.",
        ],
      },
    ],
    faqs: [
      {
        q: "Sao Khuê có trực tiếp thi công không?",
        a: "Có. Công ty trực tiếp tổ chức thi công và giám sát hiện trường. Hợp đồng ghi hạng mục, vật tư và mốc nghiệm thu. Sao Khuê không bán thầu phụ trá hình.",
      },
      {
        q: "Có cần đến văn phòng Phước Long không?",
        a: "Không bắt buộc. Khảo sát diễn ra tại công trình. Văn phòng dùng khi ký hợp đồng, xem bản vẽ hoặc đối chiếu mẫu vật tư.",
      },
      {
        q: "Làm sao để nhận báo giá?",
        a: "Gọi 0909 075 668 hoặc gửi ảnh hiện trạng và vị trí công trình. Dự toán chính thức được lập sau khảo sát, tách theo hạng mục.",
      },
      {
        q: "Thông tin pháp lý của công ty là gì?",
        a: "Công ty TNHH Thiết kế và Xây dựng Sao Khuê, mã số thuế 0317734955, trụ sở 21 Đường 9B, KDC Gia Hoà, P. Phước Long, TP.HCM.",
      },
    ],
  },
  {
    slug: "tam-nhin-su-menh-gia-tri-cot-loi",
    path: ABOUT_VISION_PATH,
    navTitle: "Tầm nhìn – Sứ mệnh – Giá trị cốt lõi",
    title: "Tầm nhìn – Sứ mệnh – Giá trị cốt lõi",
    seoTitle: "Tầm nhìn, sứ mệnh, giá trị cốt lõi | Sao Khuê",
    description:
      "Tầm nhìn, sứ mệnh và giá trị cốt lõi của Kiến Trúc Sao Khuê: tận tâm, uy tín, chất lượng. Cam kết kiểm tra được trên hợp đồng và công trình.",
    keywords:
      "tầm nhìn sứ mệnh sao khuê, giá trị cốt lõi, kiến trúc sao khuê, tận tâm uy tín chất lượng, công ty xây dựng uy tín",
    lead:
      "Sao Khuê lấy ba giá trị Tận tâm – Uy tín – Chất lượng làm chuẩn khi tư vấn, ký hợp đồng và thi công. Mỗi cam kết phải kiểm tra được trên hồ sơ và trên công trình thật.",
    image: `${IMG}/about-san-thuong-hoan-thien.jpg`,
    imageAlt: "Sân thượng nhà phố đã đổ bê tông và hoàn thiện mặt sàn, công trình Kiến Trúc Sao Khuê",
    sections: [
      {
        id: "vi-sao",
        title: "Vì sao tầm nhìn và giá trị phải đọc được trên công trình",
        paragraphs: [
          "Với một công ty xây dựng, tầm nhìn và sứ mệnh chỉ có nghĩa khi chủ nhà kiểm tra được. Một câu khẩu hiệu trên tường không thay cho bản vẽ, dự toán và biên bản nghiệm thu. Vì vậy trang này viết theo cách làm việc thật của Sao Khuê: nói rõ công ty hướng tới điều gì, làm việc đó bằng cách nào, và chủ nhà nhìn vào đâu để biết cam kết có được giữ hay không.",
          "Ba giá trị đang dùng là Tận tâm, Uy tín và Chất lượng, cũng là dòng chữ đi cùng logo Kiến Trúc Sao Khuê. Tại văn phòng, bảng quyền lợi khách hàng, tầm nhìn, sứ mệnh, giá trị cốt lõi và chính sách đạo đức được treo tại nơi tiếp khách. Phần dưới giải thích các giá trị này bằng quy trình chủ nhà kiểm tra được.",
          "Giá trị không đứng riêng với hợp đồng. Tận tâm thể hiện ở việc nghe nhu cầu ở thật và ngân sách thật. Uy tín thể hiện ở việc làm đúng hạng mục đã ký. Chất lượng thể hiện ở các mốc nghiệm thu cốt thép, bê tông, chống thấm và hoàn thiện. Nếu một việc không kiểm tra được, việc đó chưa được coi là cam kết.",
        ],
        figures: [
          {
            src: `${IMG}/about-van-phong-doi-ngu.jpg`,
            alt: "Văn phòng Kiến Trúc Sao Khuê với bảng bảo vệ quyền lợi khách hàng, tầm nhìn sứ mệnh và chính sách đạo đức",
            caption: "Văn phòng tiếp khách. Các bảng nội quy và giá trị được treo công khai tại nơi làm việc với hồ sơ.",
          },
        ],
      },
      {
        id: "tam-nhin",
        title: "Tầm nhìn",
        paragraphs: [
          "Sao Khuê hướng tới trở thành đơn vị thiết kế và xây dựng mà gia chủ tại TP.HCM và các tỉnh lân cận có thể giao nhà ở, nhà cải tạo hoặc nhà xưởng với quy trình rõ ràng. Rõ ràng ở đây nghĩa là chủ nhà biết ai phụ trách, việc nào đã bao gồm, việc nào chưa, và mốc nào thì nghiệm thu.",
          "Công trình hoàn thành phải dùng được lâu, đúng công năng đã thống nhất và có hồ sơ bảo hành để chủ nhà theo dõi sau bàn giao. Một ngôi nhà đẹp trên ảnh nhưng dột, nứt hoặc sai công năng thì chưa đạt tầm nhìn này. Vì vậy phần kết cấu và phần chống thấm được giữ là mốc bắt buộc, không phải phần làm sau nếu còn tiền.",
          "Công ty hoạt động từ năm 2014 và công bố hơn 500 công trình đã bàn giao. Mỗi nhà mới vẫn phải khảo sát, dự toán, thi công và bảo hành. Việc chưa xem được hiện trạng, hoặc mặt bằng chưa đủ an toàn, sẽ được nói trước khi nhận.",
        ],
      },
      {
        id: "su-menh",
        title: "Sứ mệnh",
        paragraphs: [
          "Sứ mệnh của Sao Khuê là giúp chủ nhà xây hoặc sửa nhà với thông tin đủ để quyết định. Thông tin đủ gồm mặt bằng phù hợp với cách ở, dự toán theo hạng mục, và tiến độ có mốc nghiệm thu. Chủ nhà không cần trở thành kỹ sư, nhưng cần đọc được mình đang mua những việc gì.",
          "Công ty đồng hành từ lúc xem đất, xem nhà cũ đến khi bàn giao. Phần việc nào chưa rõ thì khảo sát trước. Sao Khuê không chốt giá khi chưa xem hiện trạng. Với nhà cải tạo, sứ mệnh này càng rõ, vì tường cũ, sàn cũ và đường điện nước cũ thường khác với những gì nhìn thấy từ bên ngoài.",
          "Đồng hành không có nghĩa là làm thay mọi quyết định của chủ nhà. Kiến trúc sư đề xuất phương án. Kỹ sư dự toán nói chi phí của từng phương án. Chủ nhà chọn phương án phù hợp ngân sách và cách ở. Khi đã chọn, hợp đồng ghi lại lựa chọn đó để hiện trường làm đúng.",
          "Sau bàn giao, sứ mệnh tiếp tục ở phần bảo hành. Chủ nhà cần biết gọi ai khi có sự cố thuộc phạm vi bảo hành. Hotline 0909 075 668 tiếp nhận yêu cầu. Bộ phận chăm sóc khách hàng lập phiếu, kỹ thuật kiểm tra hạng mục đã ghi trong hợp đồng.",
        ],
        figures: [
          {
            src: `${IMG}/about-doi-chieu-ban-ve.jpg`,
            alt: "Buổi tư vấn của Kiến Trúc Sao Khuê, kỹ sư và khách hàng cùng xem bản vẽ mặt bằng",
            caption: "Sứ mệnh bắt đầu từ lúc chủ nhà hiểu bản vẽ và dự toán, trước khi công trình khởi công.",
          },
        ],
      },
      {
        id: "tan-tam",
        title: "Giá trị tận tâm",
        paragraphs: [
          "Tận tâm là lắng nghe nhu cầu ở thực tế của gia đình, rồi tư vấn phương án vừa công năng vừa ngân sách. Nhu cầu thật có thể là thêm phòng cho người lớn tuổi, giữ chỗ để xe, hoặc sửa nhà đang ở mà không phải chuyển đi toàn bộ. Phương án đẹp nhưng không khớp các nhu cầu này thì chưa phải phương án tận tâm.",
          "Tận tâm cũng là nói phần chưa làm được. Nếu ngân sách chỉ đủ phần thô, báo giá phải tách phần hoàn thiện ra. Nếu nhà cũ chưa khảo sát được móng, không được hứa nâng tầng. Chủ nhà có quyền nhận câu trả lời chưa đủ, thay vì một mức giá nghe dễ chịu nhưng không giữ được.",
          "Trong lúc thi công, tận tâm thể hiện ở việc báo tiến độ và báo việc phát sinh trước khi làm. Chủ nhà đang đi làm vẫn cần biết tuần này công trình đang ở mốc nào. Người phụ trách dự án là đầu mối cho các câu hỏi đó.",
          "Yêu cầu phát sinh được ghi lại, tính chi phí và chỉ làm khi chủ nhà đồng ý. Làm trước rồi mới báo giá sẽ gây tranh cãi lúc quyết toán.",
        ],
      },
      {
        id: "uy-tin",
        title: "Giá trị uy tín",
        paragraphs: [
          "Uy tín là làm đúng hạng mục đã ký. Báo giá, bản vẽ và hợp đồng phải nói cùng một việc. Nếu hiện trường làm khác, phải có xác nhận của chủ nhà. Sao Khuê trực tiếp tổ chức thi công và giám sát, không bán thầu phụ trá hình rồi để chủ nhà tự làm việc với đội thợ lạ.",
          "Uy tín bắt đầu từ thông tin pháp lý. Tên công ty, mã số thuế 0317734955 và địa chỉ trụ sở được công bố để khách hàng đối chiếu. Hợp đồng đứng tên đúng pháp nhân. Thanh toán theo mốc đã ghi. Hóa đơn và hồ sơ bảo hành được lưu để dùng khi cần.",
          "Khi có sai sót, uy tín là nhận phần việc của mình và sửa theo hợp đồng, không đẩy chủ nhà sang một bên khác. Phạm vi bảo hành kết cấu là 10 năm theo hợp đồng. Phần hoàn thiện theo thời hạn đã thỏa thuận. Hạng mục ngoài hợp đồng được báo giá riêng, không tự cộng vào lúc quyết toán.",
          "Chủ nhà có thể kiểm tra uy tín bằng cách hỏi ba việc trước khi ký: ai là người phụ trách, vật tư chính ghi ở đâu, và mốc nghiệm thu nào thì được thanh toán. Nếu ba việc này chưa rõ, chưa nên đặt cọc.",
        ],
        figures: [
          {
            src: `${IMG}/about-ky-ket-tai-nha.jpg`,
            alt: "Ký kết hồ sơ xây dựng giữa nhân sự Kiến Trúc Sao Khuê và chủ nhà",
            caption: "Uy tín được giữ bằng hồ sơ ký với chủ nhà, không chỉ bằng lời hứa lúc tư vấn.",
          },
        ],
      },
      {
        id: "chat-luong",
        title: "Giá trị chất lượng",
        paragraphs: [
          "Chất lượng là giám sát kỹ thuật tại hiện trường và nghiệm thu theo mốc. Các mốc chính gồm móng và cốt thép, cốp pha, đổ bê tông, xây tường, chống thấm và hoàn thiện. Mỗi mốc có ảnh và biên bản để chủ nhà đối chiếu. Bỏ một mốc để kịp tiến độ sẽ để lại lỗi khó sửa khi nhà đã hoàn thiện.",
          "Cốt thép phải được kiểm tra trước khi đổ bê tông. Ảnh công trình cho thấy sàn đã buộc thép, có đường điện đi trong sàn, trước lúc đổ. Đây là thời điểm chủ nhà hoặc người được ủy quyền nên xem, vì sau khi đổ thì không còn nhìn thấy lớp thép bên trong.",
          "Chống thấm là hạng mục hay bị xem nhẹ vì nằm khuất. Sân thượng, nhà vệ sinh, ban công và chân tường cần được xử lý trước khi lát hoặc sơn. Sao Khuê đưa chống thấm vào mốc nghiệm thu, không gộp chung vào phần sơn nước.",
          "Vật tư đưa vào công trình phải khớp chủng loại đã ghi. Bộ phận vật tư đối chiếu trước khi giao hàng. Nếu chủ nhà muốn đổi loại gạch, thiết bị hoặc sơn, phần chênh lệch được tính lại và ghi phụ lục.",
          "Khi bàn giao, chủ nhà dùng thử cửa, nền, ổ cắm và xem tường. Điểm còn lại được ghi vào biên bản, kèm thời hạn xử lý.",
        ],
        figures: [
          {
            src: `${IMG}/about-do-be-tong-san.jpg`,
            alt: "Sàn nhà phố đã buộc cốt thép và đi ống điện trước khi đổ bê tông",
            caption: "Mốc chất lượng trước khi đổ bê tông: cốt thép sàn và đường điện phải được kiểm tra khi còn nhìn thấy.",
          },
          {
            src: `${IMG}/about-san-thuong-hoan-thien.jpg`,
            alt: "Sân thượng sau khi đổ bê tông, mặt sàn phẳng, công trình nhà phố của Sao Khuê",
            caption: "Sân thượng sau khi đổ bê tông. Mặt sàn và cao độ là phần chủ nhà cần xem trước khi làm lớp hoàn thiện.",
          },
        ],
      },
      {
        id: "the-hien",
        title: "Chủ nhà kiểm tra ba giá trị bằng cách nào",
        paragraphs: [
          "Trước khi ký, chủ nhà đọc báo giá tách hạng mục và hỏi phần chưa bao gồm. Đây là lúc kiểm tra sự tận tâm và sự rõ ràng. Nếu báo giá chỉ có một con số tổng, nên yêu cầu tách ra.",
          "Khi ký, đối chiếu tên pháp nhân, hạng mục, vật tư, tiến độ và bảo hành. Đây là lúc kiểm tra uy tín trên giấy. Giữ một bộ hồ sơ giống bộ công ty giữ.",
          "Khi thi công, xem các mốc cốt thép, bê tông và chống thấm. Hỏi người phụ trách nếu ảnh tiến độ không khớp với việc đang làm. Đây là lúc kiểm tra chất lượng.",
          "Khi bàn giao, đi một vòng theo biên bản. Ghi lại điểm cần sửa. Hỏi cách yêu cầu bảo hành. Giữ hotline 0909 075 668 và tên người phụ trách.",
        ],
        bullets: [
          "Báo giá tách hạng mục để đối chiếu trước khi ký.",
          "Một người phụ trách dự án làm đầu mối khi đang thi công.",
          "Ảnh tiến độ và biên bản nghiệm thu theo các mốc trong hợp đồng.",
          "Phát sinh chỉ làm khi có xác nhận của chủ nhà.",
          "Bảo hành kết cấu 10 năm, hoàn thiện theo thời hạn đã thỏa thuận.",
        ],
        links: [
          { href: "/bai-viet/ve-chung-toi", label: "Giới thiệu công ty" },
          { href: "/bai-viet/nang-luc-va-doi-ngu-nhan-su", label: "Năng lực và đội ngũ nhân sự" },
          { href: "/cong-trinh", label: "Công trình" },
        ],
      },
    ],
    faqs: [
      {
        q: "Giá trị cốt lõi của Sao Khuê là gì?",
        a: "Tận tâm, uy tín và chất lượng. Ba giá trị này được đưa vào cách tư vấn, cách ghi hợp đồng và cách nghiệm thu công trình.",
      },
      {
        q: "Nếu phát sinh ngoài hợp đồng thì xử lý thế nào?",
        a: "Hạng mục phát sinh được báo trước, ghi phụ lục và chỉ làm khi chủ nhà đồng ý. Phần chưa xác nhận thì chưa thi công.",
      },
      {
        q: "Chủ nhà theo dõi tiến độ bằng cách nào?",
        a: "Giám sát cập nhật tiến độ theo mốc. Chủ nhà gọi hotline 0909 075 668 để hỏi người phụ trách dự án, hoặc xem ảnh các mốc đã nghiệm thu.",
      },
      {
        q: "Tầm nhìn của Sao Khuê được hiểu thế nào?",
        a: "Trở thành đơn vị mà gia chủ giao được nhà ở, nhà cải tạo hoặc nhà xưởng với quy trình rõ, công trình dùng được lâu và có hồ sơ bảo hành sau bàn giao.",
      },
    ],
  },
  {
    slug: "nang-luc-va-doi-ngu-nhan-su",
    path: ABOUT_CAPACITY_PATH,
    navTitle: "Năng lực và đội ngũ nhân sự",
    title: "Năng lực và đội ngũ nhân sự",
    seoTitle: "Năng lực và đội ngũ nhân sự | Kiến Trúc Sao Khuê",
    description:
      "Năng lực thiết kế, thi công và đội ngũ Kiến Trúc Sao Khuê: kiến trúc sư, kỹ sư, giám sát hiện trường. Hơn 500 công trình. Hotline 0909 075 668.",
    keywords:
      "năng lực nhà thầu sao khuê, đội ngũ nhân sự, kiến trúc sao khuê, hồ sơ năng lực xây dựng, giám sát thi công",
    lead:
      "Năng lực của Sao Khuê nằm ở việc giữ một đầu mối cho cả thiết kế và thi công. Mỗi dự án có người phụ trách từ khảo sát đến bàn giao, với đội ngũ văn phòng và đội thợ hiện trường.",
    image: `${IMG}/about-doi-tho-hien-truong.jpg`,
    imageAlt: "Đội thợ Kiến Trúc Sao Khuê tại hiện trường nhà đang xây, cạnh giàn giáo và vật tư gạch",
    sections: [
      {
        id: "nang-luc-la-gi",
        title: "Năng lực thi công được hiểu thế nào",
        paragraphs: [
          "Năng lực của nhà thầu không chỉ là số năm hoạt động. Chủ nhà cần biết công ty tự làm được những việc gì, ai chịu trách nhiệm từng phần, và hiện trường có được giám sát hay không. Sao Khuê công bố năng lực theo bốn nhóm việc: thiết kế, thi công nhà ở, cải tạo và nhà xưởng.",
          "Công ty hoạt động từ năm 2014, đã bàn giao hơn 500 công trình, và duy trì đội ngũ khoảng 50 người gồm kỹ sư, kiến trúc sư, giám sát, thợ và cộng tác viên theo từng công trình. Quy mô này đủ để chạy nhiều nhà ở cùng lúc, nhưng mỗi nhà vẫn phải có người phụ trách riêng. Không lấy số đông để thay cho trách nhiệm trên một công trình.",
          "Ảnh trong trang này chụp thật đội thợ, móng, cốp pha sàn, khung nhà và buổi làm hồ sơ tại văn phòng. Khi khách hàng yêu cầu, bộ phận kinh doanh cung cấp thêm hồ sơ năng lực để đối chiếu với hiện trường.",
        ],
        figures: [
          {
            src: `${IMG}/about-khung-nha-thi-cong.jpg`,
            alt: "Khung nhà phố đang thi công, tường gạch và bảng biển báo công trình Kiến Trúc Sao Khuê",
            caption: "Khung nhà phố đang xây. Biển công trình ghi các mốc thiết kế, thi công thô, hoàn thiện và bàn giao.",
          },
        ],
      },
      {
        id: "nang-luc",
        title: "Bốn nhóm năng lực triển khai",
        cards: [
          {
            title: "Thiết kế",
            text: "Kiến trúc sư lập mặt bằng, phối cảnh và hồ sơ phục vụ thi công, xin phép. Bản vẽ phải khớp hiện trạng đất và nhu cầu ở, không chỉ khớp phối cảnh.",
          },
          {
            title: "Thi công nhà ở",
            text: "Nhà phố, nhà trong hẻm và biệt thự, phần thô hoặc trọn gói. Có giám sát tại hiện trường và nghiệm thu theo mốc kết cấu.",
          },
          {
            title: "Cải tạo",
            text: "Khảo sát nhà đang ở, đề xuất hạng mục cần làm trước và báo giá theo hiện trạng. Phần giữ lại và phần làm mới được ghi rõ.",
          },
          {
            title: "Nhà xưởng",
            text: "Tư vấn kết cấu, nhịp xưởng, lối xe và các hạng mục nền, mái, điện nước theo nhu cầu sản xuất hoặc lưu kho.",
          },
        ],
        paragraphs: [
          "Thiết kế là bước quyết định phần lớn chi phí về sau. Nếu mặt bằng sai công năng, lúc thi công sẽ phải đục sửa. Vì vậy kiến trúc sư làm việc trên số đo khảo sát, không chỉ trên kích thước chủ nhà nhớ áng chừng. Hồ sơ thiết kế gồm mặt bằng các tầng, mặt đứng và các chi tiết cần cho thợ làm đúng.",
          "Thi công nhà ở là phần chiếm nhiều nhân lực nhất. Nhà phố tại TP.HCM thường hẹp ngang, sâu lòng và sát nhà bên. Năng lực ở đây là tổ chức mặt bằng thi công, giữ an toàn cho nhà liền kề, và đưa vật tư vào được trong điều kiện hẻm nhỏ. Giám sát phải có mặt ở các mốc cốt thép và đổ bê tông.",
          "Cải tạo đòi hỏi năng lực khảo sát hơn là năng lực làm mới hoàn toàn. Nhà đang ở có thể còn hệ điện cũ, sàn thấm hoặc tường chung với nhà bên. Đội ngũ phải đề xuất việc làm trước, việc làm sau, và phần gia đình cần tránh trong lúc sửa.",
          "Nhà xưởng cần hỏi trước về tải nền, chiều cao, nhịp cột và lối xe. Sao Khuê nhận việc này sau khi khảo sát mặt bằng và nhu cầu sử dụng.",
        ],
        links: [
          { href: "/dich-vu/thiet-ke-nha", label: "Thiết kế nhà" },
          { href: "/dich-vu/xay-dung-phan-tho", label: "Xây dựng phần thô" },
          { href: "/nha-xuong", label: "Nhà xưởng" },
        ],
      },
      {
        id: "hien-truong",
        title: "Năng lực hiện trường qua các mốc thi công",
        paragraphs: [
          "Mốc đầu tiên là móng. Ảnh công trình cho thấy đội thợ đang buộc cốt thép móng và xây tường móng trên nền đất đã đào. Đây là phần nằm dưới đất sau này, nên sai sót ở mốc này rất khó sửa. Giám sát kiểm tra thép, kích thước và vệ sinh hố móng trước khi đổ bê tông.",
          "Mốc tiếp theo là cốp pha và cốt thép sàn. Ảnh cho thấy sàn đang được ghép cốp pha, có cây chống bên dưới, và thợ đang chỉnh thép phía trên. Cốp pha phải kín và đủ cứng trước khi đổ. Cây chống phải được giữ đến khi bê tông đủ tuổi theo chỉ định kỹ thuật.",
          "Khi khung nhà đã lên, năng lực chuyển sang xây tường, lắp đặt điện nước âm và chuẩn bị hoàn thiện. Biển công trình tại hiện trường giúp người ngoài nhận biết đơn vị thi công và các mốc chính. Thợ làm việc theo hạng mục đã giao, không tự đổi vật tư.",
          "Với nhà trong hẻm, vật tư phải chuyển từng đợt và nhà bên vẫn đang ở. Đội thợ giữ lối đi và thu dọn cuối ngày, không để vật liệu chắn nhà hàng xóm.",
        ],
        figures: [
          {
            src: `${IMG}/about-mong-cot-thep.jpg`,
            alt: "Thi công móng nhà, công nhân buộc cốt thép và xây tường móng tại công trình Sao Khuê",
            caption: "Mốc móng: cốt thép và tường móng được làm khi hố móng còn mở, trước khi lấp đất.",
          },
          {
            src: `${IMG}/about-cop-pha-san.jpg`,
            alt: "Thi công cốp pha và cốt thép sàn nhà phố, có cây chống và thợ đang làm việc",
            caption: "Mốc sàn: cốp pha, cây chống và cốt thép phải xong trước khi đổ bê tông.",
          },
        ],
      },
      {
        id: "doi-ngu",
        title: "Đội ngũ nhân sự và việc của từng bộ phận",
        paragraphs: [
          "Đội ngũ gồm ban điều hành, kiến trúc sư, kỹ sư dự toán, giám sát thi công, bộ phận vật tư, kế toán và chăm sóc khách hàng. Quy mô nhân sự khoảng 50 người, gồm kỹ sư, kiến trúc sư và cộng tác viên theo từng công trình. Khi số công trình tăng, công ty bổ sung thợ theo hạng mục, nhưng đầu mối dự án không đổi giữa chừng nếu không báo chủ nhà.",
          "Ban điều hành định hướng cách nhận việc, duyệt các phương án lớn và giữ cam kết với khách hàng. Phòng thiết kế chốt mặt bằng và hồ sơ bản vẽ. Kỹ sư dự toán lập khối lượng. Giám sát theo dõi hiện trường. Vật tư đối chiếu hàng giao. Kế toán theo hợp đồng, thanh toán và hồ sơ bảo hành. Chăm sóc khách hàng nhận hotline, lịch khảo sát và yêu cầu sau bàn giao.",
          "Tại văn phòng, nhân sự làm việc trên hồ sơ giấy và bản vẽ, không chỉ trao đổi miệng. Ảnh buổi làm việc cho thấy hợp đồng, bảng tính và bản vẽ được mở ra trên bàn. Cách này giúp người sau tiếp nhận hồ sơ vẫn đọc được việc đã thống nhất.",
          "Đội thợ hiện trường là lực lượng trực tiếp làm ra phần móng, khung, tường và hoàn thiện. Ảnh đội thợ chụp tại nhà đang xây, cạnh giàn giáo và gạch. Họ làm theo bản vẽ và theo hướng dẫn của giám sát. Chủ nhà không phải tự điều thợ. Mọi yêu cầu đổi việc đi qua người phụ trách dự án.",
        ],
        bullets: [
          "Kiến trúc sư: chốt mặt bằng, công năng và hồ sơ bản vẽ.",
          "Kỹ sư dự toán: lập khối lượng và dự toán theo hạng mục.",
          "Giám sát: theo dõi hiện trường, nghiệm thu cốt thép, bê tông, chống thấm.",
          "Vật tư: đối chiếu chủng loại đã ghi trong hợp đồng trước khi đưa vào công trình.",
          "Kế toán: hợp đồng, thanh toán theo tiến độ và hồ sơ bảo hành.",
          "Chăm sóc khách hàng: tiếp nhận hotline, lịch khảo sát và yêu cầu bảo hành.",
        ],
        figures: [
          {
            src: `${IMG}/about-hop-van-phong.jpg`,
            alt: "Nhân sự văn phòng Kiến Trúc Sao Khuê làm việc với hồ sơ hợp đồng và bản vẽ",
            caption: "Bộ phận văn phòng làm việc trên hồ sơ. Hợp đồng và bản vẽ được lưu để đối chiếu khi thi công.",
          },
          {
            src: `${IMG}/about-doi-tho-hien-truong.jpg`,
            alt: "Đội thợ Sao Khuê chụp tại hiện trường công trình nhà phố đang xây",
            caption: "Đội thợ hiện trường. Ảnh chụp tại công trình đang xây, không phải ảnh dựng.",
          },
        ],
      },
      {
        id: "van-hanh",
        title: "Một đầu mối khi công trình đang xây",
        paragraphs: [
          "Mỗi dự án có người điều phối. Chủ nhà hỏi tiến độ, vật tư hoặc lịch nghiệm thu qua đầu mối này, không phải tự liên hệ từng tổ thợ. Nếu đầu mối vắng, hotline 0909 075 668 vẫn tiếp nhận việc khẩn như mất an toàn hoặc dột.",
          "Cơ cấu bộ phận và việc cần gặp ai được trình bày thêm tại trang sơ đồ tổ chức. Tư vấn và khảo sát đi qua chăm sóc khách hàng. Bản vẽ đi qua phòng thiết kế. Hiện trường đi qua giám sát. Phát sinh vật tư phải có người phụ trách và bộ phận vật tư cùng ghi phụ lục.",
          "Trong tuần thi công, giám sát cập nhật việc đã làm và việc sắp tới. Chủ nhà nên xem các mốc khuất trước khi bị che, nhất là cốt thép và chống thấm. Nếu không đến được công trình, có thể yêu cầu ảnh đúng mốc đó.",
          "Sau bàn giao, đầu mối chuyển sang chăm sóc khách hàng cho phần bảo hành. Kỹ thuật khảo sát hạng mục được báo. Việc bảo hành đi theo hợp đồng, không theo thỏa thuận miệng với thợ cũ.",
        ],
        links: [
          { href: "/bai-viet/so-do-to-chuc", label: "Sơ đồ tổ chức" },
          { href: "/cong-trinh", label: "Công trình" },
          { href: "/bai-viet/ve-chung-toi", label: "Giới thiệu công ty" },
        ],
      },
      {
        id: "so-lieu",
        title: "Số liệu đang công bố và cách dùng hồ sơ năng lực",
        bullets: [
          "Hơn 10 năm kinh nghiệm thiết kế và thi công, hoạt động từ năm 2014.",
          "Hơn 500 công trình đã bàn giao.",
          "Đội ngũ khoảng 50 người, gồm kỹ sư, kiến trúc sư, giám sát và thợ theo công trình.",
          "Bảo hành kết cấu 10 năm theo hợp đồng.",
          "Nhận việc tại TP.HCM, Bình Dương, Đồng Nai, Long An và Đắk Lắk theo lịch khảo sát.",
          "Trụ sở: 21 Đường 9B, KDC Gia Hoà, P. Phước Long, TP.HCM. Hotline 0909 075 668.",
        ],
        paragraphs: [
          "Các số liệu trên là số liệu công ty đang công bố trên website. Khi làm việc trực tiếp, khách hàng có thể yêu cầu xem thêm hồ sơ năng lực và danh sách công trình phù hợp với loại nhà mình sắp làm. Một nhà phố trong hẻm và một nhà xưởng không dùng chung một bộ kinh nghiệm để kết luận.",
          "Nếu chưa khảo sát được hoặc mặt bằng chưa bảo đảm an toàn, Sao Khuê hẹn lại thay vì nhận việc khi chưa đủ thông tin. Trước khi ký, chủ nhà nên hỏi công trình tương tự đã làm ở đâu, ai giám sát, và mốc nào được xem trước khi bị che khuất.",
        ],
        links: [
          { href: "/bai-viet/tam-nhin-su-menh-gia-tri-cot-loi", label: "Tầm nhìn, sứ mệnh, giá trị cốt lõi" },
          { href: "/lien-he", label: "Liên hệ khảo sát" },
        ],
      },
    ],
    faqs: [
      {
        q: "Ai là người liên hệ chính khi công trình đang thi công?",
        a: "Người điều phối hoặc giám sát ghi trong hợp đồng. Hotline 0909 075 668 vẫn tiếp nhận các việc khẩn như an toàn hoặc dột.",
      },
      {
        q: "Có xem được công trình Sao Khuê đã làm không?",
        a: "Có. Danh sách công trình nằm tại trang Công trình. Khi làm việc trực tiếp, khách hàng có thể yêu cầu xem thêm hồ sơ năng lực và hỏi lịch xem hiện trường.",
      },
      {
        q: "Đội ngũ có nhận nhà xưởng không?",
        a: "Có. Sao Khuê nhận thiết kế và thi công nhà xưởng, nhà kho sau khi khảo sát mặt bằng, lối xe và nhu cầu sử dụng.",
      },
      {
        q: "Đội ngũ Sao Khuê gồm những bộ phận nào?",
        a: "Ban điều hành, thiết kế, dự toán, giám sát thi công, vật tư, kế toán và chăm sóc khách hàng. Mỗi dự án có một người điều phối làm đầu mối.",
      },
    ],
  },
];

export function getAboutPage(slug: string): AboutPage | undefined {
  return aboutPages.find((page) => page.slug === slug);
}

export function aboutPagePlainText(page: AboutPage): string {
  return [
    page.title,
    page.lead,
    ...page.sections.flatMap((section) => [
      section.title,
      ...(section.paragraphs ?? []),
      ...(section.bullets ?? []),
      ...(section.cards?.flatMap((card) => [card.title, card.text]) ?? []),
      ...(section.figures?.map((figure) => figure.caption) ?? []),
    ]),
    ...page.faqs.flatMap((faq) => [faq.q, faq.a]),
  ].join(" ");
}
