import { Link, useLocation } from "wouter";
import { ArrowRight, Calculator, ChevronDown, Mail, MapPin, Menu, PhoneCall, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { MainNav } from "@/components/MainNav";
import { headerNavMenu } from "@/lib/header-menu";
import { useSiteSettings, telHref, usePrimaryPhone } from "@/lib/site-settings";
import { useQuoteRequest } from "@/lib/quote-request-context";
import { useEffect, useState } from "react";

const HEADER_LOGO = "/images/loader/loader-logo.webp";
const WEBSITE_LABEL = "www.kientrucsaokhue.com";
const WEBSITE_HREF = "https://www.kientrucsaokhue.com";

export function Header() {
  const s = useSiteSettings();
  const phone = usePrimaryPhone();
  const { openQuoteRequest } = useQuoteRequest();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<string | null>(null);
  const [location] = useLocation();

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setMobileSubmenu(null);
  }, [location]);

  const companyName = "Công ty TNHH Thiết kế và Xây dựng Sao Khuê";
  const taxCode = s.taxCode || "0317734955";
  const email = s.email || "ctyxaydungsaokhue@gmail.com";

  return (
    <header className="qh-site-header sticky top-0 z-50 w-full">
      <div className="qh-branding border-b border-slate-200/80 bg-white">
        <div className="site-container max-w-[1440px]">
          <div className="sk-brand-row">
            <Link href="/" className="sk-brand-row__logo" aria-label={companyName}>
              <BrandLogo src={HEADER_LOGO} alt={companyName} className="sk-brand-row__logo-img" />
            </Link>

            <div className="sk-brand-row__info">
              <div className="sk-brand-row__block">
                <p className="sk-brand-row__company">{companyName}</p>
                <p className="sk-brand-row__meta">Mã số thuế: {taxCode}</p>
              </div>

              <div className="sk-brand-row__block sk-brand-row__block--split">
                <MapPin size={16} className="sk-brand-row__icon" />
                <div className="sk-brand-row__text">
                  {s.address1 && <p>{s.address1}</p>}
                  {s.address2 && <p>{s.address2}</p>}
                </div>
              </div>

              <div className="sk-brand-row__block sk-brand-row__block--split">
                <Mail size={16} className="sk-brand-row__icon" />
                <div className="sk-brand-row__text">
                  <a href={`mailto:${email}`}>{email}</a>
                  <a href={WEBSITE_HREF} target="_blank" rel="noreferrer">
                    {WEBSITE_LABEL}
                  </a>
                </div>
              </div>
            </div>

            <div className="sk-brand-row__actions">
              {phone && (
                <a href={telHref(phone)} className="sk-btn sk-btn--hotline" aria-label={`Gọi hotline ${phone}`}>
                  <PhoneCall size={16} />
                  <span>{phone}</span>
                </a>
              )}
              <Link href="/bao-gia" className="sk-btn sk-btn--quote">
                <Calculator size={16} />
                <span>Báo giá</span>
                <ArrowRight size={16} />
              </Link>

              {phone && (
                <a
                  href={telHref(phone)}
                  className="mobile-call-shake inline-flex shrink-0 items-center rounded-full bg-gradient-to-r from-accent to-[#ff4757] text-white shadow-md ring-2 ring-accent/15 lg:hidden"
                  aria-label={`Gọi ngay ${phone}`}
                >
                  <span className="flex h-9 w-9 items-center justify-center">
                    <PhoneCall size={18} strokeWidth={2.5} />
                  </span>
                </a>
              )}

              <button
                type="button"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-800 transition hover:bg-slate-50 lg:hidden"
                onClick={() => {
                  setIsMobileMenuOpen((open) => !open);
                  setMobileSubmenu(null);
                }}
                aria-label="Menu"
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      <MainNav menu={headerNavMenu} />

      {isMobileMenuOpen && (
        <div className="qh-mobile-nav absolute left-0 top-full max-h-[80vh] w-full overflow-y-auto border-t border-slate-200 bg-white shadow-2xl lg:hidden">
          {headerNavMenu.map((item) => {
            const childActive =
              item.children?.some(
                (child) => location === child.href || (child.href !== "/" && location.startsWith(`${child.href}/`)),
              ) ?? false;
            const active =
              item.href === "/"
                ? location === "/"
                : location === item.href || location.startsWith(`${item.href}/`) || childActive;
            const submenuOpen = Boolean(item.children?.length) && mobileSubmenu === item.title;
            return (
              <div key={item.title} className="border-b border-slate-100">
                {item.children?.length ? (
                  <button
                    type="button"
                    className={`flex w-full items-center justify-between px-4 py-3.5 text-left text-sm font-bold ${
                      active ? "bg-primary/5 text-primary" : "text-slate-800"
                    }`}
                    aria-expanded={submenuOpen}
                    onClick={() => setMobileSubmenu((current) => (current === item.title ? null : item.title))}
                  >
                    <span>{item.title}</span>
                    <ChevronDown
                      size={16}
                      className={`shrink-0 transition-transform ${submenuOpen ? "rotate-180" : ""}`}
                      aria-hidden
                    />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block px-4 py-3.5 text-sm font-bold ${
                      active ? "bg-primary/5 text-primary" : "text-slate-800"
                    }`}
                  >
                    {item.title}
                  </Link>
                )}
                {submenuOpen &&
                  item.children?.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`block border-t border-slate-50 py-2.5 pl-8 pr-4 text-sm ${
                        location === child.href ? "font-bold text-primary" : "font-medium text-slate-600"
                      }`}
                    >
                      {child.title}
                    </Link>
                  ))}
              </div>
            );
          })}
          <div className="space-y-2 p-4">
            <Link
              href="/bao-gia"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex w-full items-center justify-center rounded-sm bg-accent px-4 py-2.5 text-sm font-bold uppercase text-white"
            >
              Báo giá
            </Link>
            <button
              type="button"
              className="flex w-full items-center justify-center rounded-sm bg-primary px-4 py-2.5 text-sm font-bold uppercase text-white"
              onClick={() => {
                setIsMobileMenuOpen(false);
                openQuoteRequest();
              }}
            >
              Đặt lịch tư vấn
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
