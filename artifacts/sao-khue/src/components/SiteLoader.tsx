import { useEffect, useRef, useState } from "react";
import { LoaderSketch } from "@/components/LoaderSketch";
import { markSiteLoaderDone } from "@/lib/site-loader-state";

const MIN_VISIBLE_MS = 4000;
const MAX_VISIBLE_MS = 7200;
const BAR_START_MS = 2500;
const LOADER_LOGO = "/images/loader/loader-logo.webp";
const LOADER_LOGO_FALLBACK = "/images/loader/loader-logo.png";

function waitForPageReady(): Promise<void> {
  if (typeof document === "undefined") return Promise.resolve();
  if (document.readyState !== "loading") return Promise.resolve();
  return new Promise((resolve) => {
    document.addEventListener("DOMContentLoaded", () => resolve(), { once: true });
  });
}

function isAdminPath(): boolean {
  if (typeof window === "undefined") return false;
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  return path === "/admin" || path.startsWith("/admin/");
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function dismissBootSplash() {
  document.getElementById("sk-boot")?.remove();
  document.documentElement.classList.remove("sk-booting");
}

export function SiteLoader() {
  const [visible, setVisible] = useState(() => !isAdminPath());
  const [leaving, setLeaving] = useState(false);
  const reducedMotion = prefersReducedMotion();
  const barRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    dismissBootSplash();
    if (isAdminPath()) {
      markSiteLoaderDone();
      return;
    }

    document.documentElement.classList.add("is-site-loading");
    const startedAt = Date.now();
    const minVisible = reducedMotion ? 1400 : MIN_VISIBLE_MS;
    let disposed = false;
    let frame = 0;
    let lastPaint = 0;

    const paintProgress = (value: number) => {
      if (barRef.current) barRef.current.style.width = `${value}%`;
    };

    const tick = (now: number) => {
      if (disposed) return;
      if (now - lastPaint >= 32) {
        lastPaint = now;
        const elapsed = Date.now() - startedAt;
        if (elapsed < BAR_START_MS && !reducedMotion) {
          paintProgress(0);
        } else {
          const barElapsed = reducedMotion ? elapsed : elapsed - BAR_START_MS;
          const barWindow = reducedMotion ? minVisible : MIN_VISIBLE_MS - BAR_START_MS;
          paintProgress(Math.min(92, (barElapsed / barWindow) * 92));
        }
      }
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);

    const hide = () => {
      if (disposed) return;
      disposed = true;
      window.cancelAnimationFrame(frame);
      paintProgress(100);
      if (hintRef.current) hintRef.current.textContent = "Sẵn sàng";
      setLeaving(true);
      window.setTimeout(() => setVisible(false), reducedMotion ? 160 : 550);
    };

    const minDelay = new Promise<void>((r) => window.setTimeout(r, minVisible));
    const maxDelay = new Promise<void>((r) => window.setTimeout(r, MAX_VISIBLE_MS));
    const ready = Promise.race([Promise.all([waitForPageReady(), minDelay]), maxDelay]);

    void ready.then(hide);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frame);
      document.documentElement.classList.remove("is-site-loading");
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!visible) {
      document.documentElement.classList.remove("is-site-loading");
      markSiteLoaderDone();
      window.dispatchEvent(new CustomEvent("saokhue:loader-done"));
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Đang tải website"
      className={`site-loader${reducedMotion ? " site-loader--reduced" : ""}${leaving ? " site-loader--leaving" : ""}`}
    >
      <picture className="site-loader__bg">
        <source srcSet="/images/loader/loader-bg.webp" type="image/webp" />
        <img src="/images/loader/loader-bg.jpg" alt="" decoding="async" />
      </picture>

      <div className="site-loader__blueprint" aria-hidden>
        <LoaderSketch />
        <picture>
          <source srcSet="/images/loader/loader-blueprint.webp" type="image/webp" />
          <img
            className="site-loader__blueprint-art"
            src="/images/loader/loader-blueprint.png"
            alt=""
            decoding="async"
          />
        </picture>
      </div>

      <div className="site-loader__house" aria-hidden>
        <picture>
          <source srcSet="/images/loader/loader-house.webp" type="image/webp" />
          <img src="/images/loader/loader-house.jpg" alt="" decoding="async" />
        </picture>
        <span className="site-loader__sweep" />
      </div>

      <div className="site-loader__veil" aria-hidden />

      <div className="site-loader__brand">
        <picture>
          <source srcSet={LOADER_LOGO} type="image/webp" />
          <img
            className="site-loader__logo"
            src={LOADER_LOGO_FALLBACK}
            alt="Kiến Trúc Sao Khuê"
            width={680}
            height={305}
            decoding="sync"
            fetchPriority="high"
          />
        </picture>
        <div className="site-loader__progress-track" aria-hidden>
          <div ref={barRef} className="site-loader__progress-bar" />
        </div>
        <p ref={hintRef} className="site-loader__hint">
          Đang tải...
        </p>
      </div>
    </div>
  );
}
