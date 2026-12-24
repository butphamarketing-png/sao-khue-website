const TICKER_TEXT =
  "Kiến Trúc Sao Khuê – Chuyên thiết kế kiến trúc, xây nhà trọn gói, sửa chữa và cải tạo nhà ở, thi công nhà xưởng chuyên nghiệp.";

export function TopBar() {
  return (
    <div className="sk-ticker" role="marquee" aria-label={TICKER_TEXT}>
      <div className="sk-ticker__track">
        <div className="sk-ticker__group">
          <span>{TICKER_TEXT}</span>
          <span aria-hidden="true">{TICKER_TEXT}</span>
        </div>
        <div className="sk-ticker__group" aria-hidden="true">
          <span>{TICKER_TEXT}</span>
          <span>{TICKER_TEXT}</span>
        </div>
      </div>
    </div>
  );
}
