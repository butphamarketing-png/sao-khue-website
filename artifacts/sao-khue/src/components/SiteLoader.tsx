import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LoaderSketch } from "@/components/LoaderSketch";
import { markSiteLoaderDone } from "@/lib/site-loader-state";

const MIN_VISIBLE_MS = 4000;
const MAX_VISIBLE_MS = 7200;
const BAR_START_MS = 2500;
const LOADER_LOGO = "/images/loader/loader-logo.png";

function waitForPageReady(): Promise<void> {
  if (typeof document === "undefined") return Promise.resolve();
  if (document.readyState === "complete") return Promise.resolve();
  return new Promise((resolve) => {
    window.addEventListener("load", () => resolve(), { once: true });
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
  const [progress, setProgress] = useState(0);
  const reducedMotion = prefersReducedMotion();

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

    const tick = () => {
      if (disposed) return;
      const elapsed = Date.now() - startedAt;
      if (elapsed < BAR_START_MS && !reducedMotion) {
        setProgress(0);
      } else {
        const barElapsed = reducedMotion ? elapsed : elapsed - BAR_START_MS;
        const barWindow = reducedMotion ? minVisible : MIN_VISIBLE_MS - BAR_START_MS;
        const target = Math.min(92, (barElapsed / barWindow) * 92);
        setProgress((prev) => Math.max(prev, target));
      }
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);

    const hide = () => {
      if (disposed) return;
      disposed = true;
      window.cancelAnimationFrame(frame);
      setProgress(100);
      window.setTimeout(() => setVisible(false), reducedMotion ? 120 : 420);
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

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Đang tải website"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: reducedMotion ? 0.16 : 0.55, ease: "easeInOut" } }}
          className={`site-loader${reducedMotion ? " site-loader--reduced" : ""}`}
        >
          <picture className="site-loader__bg">
            <source srcSet="/images/loader/loader-bg.webp" type="image/webp" />
            <img src="/images/loader/loader-bg.jpg" alt="" />
          </picture>

          <div className="site-loader__blueprint" aria-hidden>
            <LoaderSketch />
            <img
              className="site-loader__blueprint-art"
              src="/images/loader/loader-blueprint.png"
              alt=""
            />
          </div>

          <div className="site-loader__house" aria-hidden>
            <picture>
              <source srcSet="/images/loader/loader-house.webp" type="image/webp" />
              <img src="/images/loader/loader-house.jpg" alt="" />
            </picture>
            <span className="site-loader__sweep" />
          </div>

          <div className="site-loader__veil" aria-hidden />

          <div className="site-loader__brand">
            <img
              className="site-loader__logo"
              src={LOADER_LOGO}
              alt="Kiến Trúc Sao Khuê"
            />
            <div className="site-loader__progress-track" aria-hidden>
              <div className="site-loader__progress-bar" style={{ width: `${progress}%` }} />
            </div>
            <p className="site-loader__hint">{progress >= 100 ? "Sẵn sàng" : "Đang tải..."}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
