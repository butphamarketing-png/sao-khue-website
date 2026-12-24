import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLocation } from "wouter";
import { Home, User, X } from "lucide-react";
import { isSiteLoaderDone } from "@/lib/site-loader-state";

const INITIAL_DELAY_MS = 5000;
const INTERVAL_MS = 5000;
const VISIBLE_MS = 3000;
const EXIT_MS = 380;

type NotifyIcon = "user" | "home";

type NotifyItem = {
  text: string;
  icon: NotifyIcon;
};

const NOTIFY_NAMES = [
  "Nguyễn Thành Long",
  "Trần Minh Hoàng",
  "Lê Quốc Anh",
  "Phạm Thị Mai",
  "Hoàng Văn Tuấn",
  "Võ Thị Hồng",
  "Đặng Quốc Bảo",
  "Bùi Thanh Tâm",
  "Đỗ Minh Khang",
  "Hồ Thị Lan",
  "Ngô Văn Phúc",
  "Dương Thị Hạnh",
  "Lý Minh Đức",
  "Phan Thị Ngọc",
  "Vũ Hoàng Nam",
  "Đinh Thị Thu",
  "Trịnh Văn Hải",
  "Mai Thị Linh",
  "Tô Quốc Việt",
  "Lâm Thị Yến",
  "Châu Minh Quân",
  "Huỳnh Thị Nga",
  "Tăng Văn Sơn",
  "Cao Thị Diễm",
  "Lương Minh Trí",
  "Hà Thị Kim",
  "Thái Văn Hùng",
  "Kiều Thị Phương",
  "Ông Minh Nhật",
  "Quách Thị Hoa",
  "Tạ Văn Khoa",
  "La Thị Xuân",
  "Chung Minh Phát",
  "Tiêu Thị Vân",
  "Hứa Văn Cường",
  "Thạch Thị Mỹ",
  "Giang Minh Khôi",
  "Lưu Thị Trang",
  "Phó Văn Tài",
  "Kha Thị Nhung",
  "Từ Minh Thắng",
  "Âu Thị Bích",
  "Nghiêm Văn Đạt",
  "Mạc Thị Quyên",
  "Sầm Minh Hiếu",
  "Vi Thị Loan",
  "Lục Văn Thịnh",
  "Triệu Thị Ánh",
  "Tôn Minh Quý",
  "Đào Thị Hương",
] as const;

const NOTIFY_ACTIONS: { suffix: string; icon: NotifyIcon }[] = [
  { suffix: "vừa đăng ký tư vấn xây nhà trọn gói.", icon: "user" },
  { suffix: "vừa yêu cầu báo giá sửa chữa nhà.", icon: "user" },
  { suffix: "vừa quan tâm thiết kế biệt thự.", icon: "home" },
  { suffix: "vừa đăng ký tư vấn cải tạo nhà.", icon: "user" },
  { suffix: "vừa quan tâm thi công nhà xưởng.", icon: "home" },
];

const NOTIFICATIONS: NotifyItem[] = NOTIFY_NAMES.map((name, index) => {
  const action = NOTIFY_ACTIONS[index % NOTIFY_ACTIONS.length];
  return { text: `${name} ${action.suffix}`, icon: action.icon };
});

type Phase = "hidden" | "in" | "out";

function isAdminPath(path: string) {
  return path === "/admin" || path.startsWith("/admin/");
}

function isQuoteModalOpen() {
  return typeof document !== "undefined" && !!document.querySelector(".quote-request-modal");
}

export function PopupNotification() {
  const [location] = useLocation();
  const admin = isAdminPath(location);
  const [phase, setPhase] = useState<Phase>("hidden");
  const [item, setItem] = useState<NotifyItem | null>(null);
  const [mounted, setMounted] = useState(false);
  const phaseRef = useRef<Phase>("hidden");
  const tokenRef = useRef(0);
  const hideTimerRef = useRef<number | null>(null);
  const exitTimerRef = useRef<number | null>(null);

  const setPhaseSafe = (next: Phase) => {
    phaseRef.current = next;
    setPhase(next);
  };

  const clearAnimTimers = () => {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
  };

  const hideCurrent = (token: number) => {
    if (token !== tokenRef.current) return;
    if (phaseRef.current === "hidden") return;
    clearAnimTimers();
    setPhaseSafe("out");
    exitTimerRef.current = window.setTimeout(() => {
      if (token !== tokenRef.current) return;
      setPhaseSafe("hidden");
      setItem(null);
      exitTimerRef.current = null;
    }, EXIT_MS);
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (admin) {
      tokenRef.current += 1;
      clearAnimTimers();
      setPhaseSafe("hidden");
      setItem(null);
      return;
    }

    let cancelled = false;
    let cycleStarted = false;
    const timers: number[] = [];
    const startedAt = Date.now();
    let index = 0;

    const later = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        if (!cancelled) fn();
      }, ms);
      timers.push(id);
    };

    const showNext = () => {
      if (cancelled) return;

      if (isQuoteModalOpen()) {
        later(showNext, 400);
        return;
      }

      if (phaseRef.current !== "hidden") {
        tokenRef.current += 1;
        clearAnimTimers();
        setPhaseSafe("hidden");
        setItem(null);
      }

      const token = ++tokenRef.current;
      const next = NOTIFICATIONS[index % NOTIFICATIONS.length];
      index += 1;
      setItem(next);
      setPhaseSafe("in");

      hideTimerRef.current = window.setTimeout(() => {
        hideCurrent(token);
      }, VISIBLE_MS);

      later(showNext, INTERVAL_MS);
    };

    const startCycle = () => {
      if (cancelled || cycleStarted) return;
      cycleStarted = true;
      const wait = Math.max(0, INITIAL_DELAY_MS - (Date.now() - startedAt));
      later(showNext, wait);
    };

    const onLoaderDone = () => startCycle();

    if (isSiteLoaderDone()) {
      startCycle();
    } else {
      window.addEventListener("saokhue:loader-done", onLoaderDone, { once: true });
      later(startCycle, 8000);
    }

    return () => {
      cancelled = true;
      tokenRef.current += 1;
      window.removeEventListener("saokhue:loader-done", onLoaderDone);
      timers.forEach((id) => window.clearTimeout(id));
      clearAnimTimers();
    };
  }, [admin]);

  const dismiss = () => {
    if (phaseRef.current !== "in") return;
    hideCurrent(tokenRef.current);
  };

  if (!mounted || admin || !item || phase === "hidden") return null;

  const Icon = item.icon === "home" ? Home : User;

  return createPortal(
    <div className="sk-popup-notify" aria-live="polite" aria-atomic="true">
      <div
        className={`sk-popup-notify__card${phase === "in" ? " is-in" : " is-out"}`}
        role="status"
      >
        <span className="sk-popup-notify__icon" aria-hidden="true">
          <Icon size={20} strokeWidth={2.1} />
        </span>
        <p className="sk-popup-notify__text">{item.text}</p>
        <button
          type="button"
          className="sk-popup-notify__close"
          aria-label="Đóng thông báo"
          onClick={dismiss}
        >
          <X size={16} strokeWidth={2.4} />
        </button>
      </div>
    </div>,
    document.body,
  );
}
