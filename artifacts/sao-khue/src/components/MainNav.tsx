import { FormEvent, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { ChevronDown, Search } from "lucide-react";
import type { MenuItem } from "@/lib/menu";
import { ABOUT_CAPACITY_PATH, ABOUT_COMPANY_PATH, ABOUT_VISION_PATH } from "@/lib/about-pages";

type Props = {
  menu: MenuItem[];
  className?: string;
};

const ABOUT_PATHS = new Set([
  ABOUT_COMPANY_PATH,
  ABOUT_VISION_PATH,
  ABOUT_CAPACITY_PATH,
  "/bai-viet/so-do-to-chuc",
  "/bai-viet/hoat-dong-sao-khue",
  "/bai-viet/tuyen-dung",
]);

function isItemActive(location: string, item: MenuItem): boolean {
  if (item.href === "/") return location === "/";
  if (item.children?.some((child) => location === child.href || location.startsWith(`${child.href}/`))) return true;
  if (location === item.href) return true;
  if (item.href !== "/" && location.startsWith(`${item.href}/`)) return true;
  if (item.title === "Giới thiệu" && ABOUT_PATHS.has(location)) return true;
  if (item.title === "Xây mới" && (location.startsWith("/xay-moi") || location.startsWith("/xay-nha"))) return true;
  if (item.title === "Cải tạo" && location.startsWith("/cai-tao-nha")) return true;
  if (item.title === "Công trình" && location.startsWith("/cong-trinh")) return true;
  if (item.title === "Tin tức" && (location.startsWith("/tin-tuc") || location.startsWith("/kinh-nghiem"))) return true;
  return false;
}

export function MainNav({ menu, className = "" }: Props) {
  const [location, setLocation] = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [openTitle, setOpenTitle] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setOpenTitle(null);
  }, [location]);

  useEffect(() => {
    if (!openTitle) return;

    const onPointerDown = (event: MouseEvent) => {
      if (!navRef.current?.contains(event.target as Node)) {
        setOpenTitle(null);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenTitle(null);
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openTitle]);

  const onSearch = (event: FormEvent) => {
    event.preventDefault();
    const q = query.trim();
    if (!q) return;
    setSearchOpen(false);
    setLocation(`/tin-tuc?q=${encodeURIComponent(q)}`);
  };

  return (
    <nav ref={navRef} className={`qh-main-nav hidden lg:block ${className}`} aria-label="Menu chính">
      <div className="qh-main-nav__inner">
        {menu.map((item) => {
          const active = isItemActive(location, item);
          const hasChildren = Boolean(item.children?.length);
          const open = hasChildren && openTitle === item.title;
          return (
            <div key={item.title} className="qh-main-nav__item">
              {hasChildren ? (
                <button
                  type="button"
                  className={`qh-main-nav__link ${active ? "is-active" : ""} ${open ? "is-open" : ""}`}
                  aria-haspopup="menu"
                  aria-expanded={open}
                  onClick={() => setOpenTitle((current) => (current === item.title ? null : item.title))}
                >
                  <span>{item.title}</span>
                  <ChevronDown size={14} className={`qh-main-nav__chevron ${open ? "is-open" : ""}`} aria-hidden />
                </button>
              ) : (
                <Link
                  href={item.href}
                  className={`qh-main-nav__link ${active ? "is-active" : ""}`}
                >
                  <span>{item.title}</span>
                </Link>
              )}
              {hasChildren && (
                <div className={`qh-main-nav__dropdown ${open ? "is-visible" : ""}`} role="menu">
                  {item.children!.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      role="menuitem"
                      className={`qh-main-nav__dropdown-link ${location === child.href ? "is-active" : ""}`}
                      onClick={() => setOpenTitle(null)}
                    >
                      {child.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        <div className="qh-main-nav__search">
          <button
            type="button"
            className="qh-main-nav__search-btn"
            aria-label="Tìm kiếm"
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((open) => !open)}
          >
            <Search size={18} strokeWidth={2.4} />
          </button>
          {searchOpen && (
            <form className="qh-main-nav__search-form" onSubmit={onSearch}>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm bài viết..."
                aria-label="Từ khóa tìm kiếm"
                autoFocus
              />
              <button type="submit">Tìm</button>
            </form>
          )}
        </div>
      </div>
    </nav>
  );
}
