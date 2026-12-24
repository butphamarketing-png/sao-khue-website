import { Link } from "wouter";
import { PageShell } from "@/components/PageShell";
import { usePageSeo } from "@/hooks/use-page-seo";
import { useOpenGraphImage, usePrimaryPhone, telHref } from "@/lib/site-settings";

export default function NhaXuong() {
  const ogImage = useOpenGraphImage();
  const phone = usePrimaryPhone();

  usePageSeo({
    title: "Thi công nhà xưởng | Kiến Trúc Sao Khuê",
    description:
      "Kiến Trúc Sao Khuê thi công nhà xưởng, nhà kho và công trình công nghiệp. Khảo sát mặt bằng, báo giá rõ hạng mục. Hotline 0909 075 668.",
    path: "/nha-xuong",
    ogImage,
  });

  return (
    <PageShell>
      <section className="bg-[#0A2F68] px-4 py-14 text-white">
        <div className="site-container max-w-[960px]">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/70">Dịch vụ</p>
          <h1 className="mt-3 text-3xl font-extrabold md:text-4xl">Thi công nhà xưởng</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/85">
            Kiến Trúc Sao Khuê nhận thiết kế và thi công nhà xưởng, nhà kho, nhà văn phòng kết hợp sản xuất.
            Khảo sát mặt bằng, tư vấn kết cấu và báo giá theo hạng mục trước khi ký hợp đồng.
          </p>
        </div>
      </section>

      <section className="px-4 py-12">
        <div className="site-container grid max-w-[960px] gap-6 md:grid-cols-3">
          {[
            ["Khảo sát mặt bằng", "Đo hiện trạng, lối xe tải, nền đất và nhu cầu công năng trước khi lên phương án."],
            ["Kết cấu phù hợp", "Tư vấn khung thép, bê tông hoặc phương án kết hợp theo nhịp xưởng và tải trọng."],
            ["Báo giá rõ hạng mục", "Tách phần thô, mái, nền, điện nước và hoàn thiện để chủ đầu tư dễ đối chiếu."],
          ].map(([title, desc]) => (
            <article key={title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-[#0A2F68]">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p>
            </article>
          ))}
        </div>

        <div className="site-container mt-10 flex max-w-[960px] flex-wrap gap-3">
          <Link href="/bao-gia" className="rounded-full bg-[#0A2F68] px-5 py-2.5 text-sm font-bold text-white">
            Xem báo giá
          </Link>
          {phone && (
            <a href={telHref(phone)} className="rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-white">
              Gọi {phone}
            </a>
          )}
        </div>
      </section>
    </PageShell>
  );
}
