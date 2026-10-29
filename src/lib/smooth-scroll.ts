import type Lenis from "lenis";

let lenisInstance: Lenis | null = null;

/** Fixed header offset when scrolling to sections */
const HEADER_OFFSET = -88;

export function registerLenis(lenis: Lenis | null) {
  lenisInstance = lenis;
}

export function smoothScrollToTop() {
  if (lenisInstance) {
    lenisInstance.scrollTo(0, { duration: 1.2 });
    return;
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

export function markPendingScrollToTop() {
  if (typeof window !== "undefined") {
    sessionStorage.setItem("pendingScrollTop", "1");
  }
}

export const smoothScroll = (targetId: string) => {
  const id = targetId.replace(/^#\/?/, "").replace(/^\//, "");

  if (!id) {
    smoothScrollToTop();
    return;
  }

  const attemptScroll = (retries = 0) => {
    const element = document.getElementById(id);
    if (element) {
      if (lenisInstance) {
        lenisInstance.scrollTo(element, { offset: HEADER_OFFSET, duration: 1.2 });
      } else {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
          inline: "nearest",
        });
      }
    } else if (retries < 15) {
      setTimeout(() => attemptScroll(retries + 1), 200);
    }
  };

  setTimeout(() => attemptScroll(), 100);
};

export const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
  if (href.startsWith("/#") || href.startsWith("#")) {
    const targetId = href.replace("/", "");
    e.preventDefault();

    if (window.location.pathname === "/") {
      smoothScroll(targetId);
      window.history.pushState(null, "", href);
    } else {
      window.location.href = href;
    }
  }
};

export const handleSmoothScrollWithRouter = (
  e: React.MouseEvent<HTMLAnchorElement>,
  href: string,
  router: { push: (href: string) => void },
) => {
  if (href.startsWith("/#") || href.startsWith("#")) {
    const targetId = href.replace("/", "");
    e.preventDefault();

    if (window.location.pathname === "/") {
      smoothScroll(targetId);
      window.history.pushState(null, "", href);
    } else {
      // Mark that we need to scroll to this hash after navigation
      sessionStorage.setItem("pendingScrollHash", targetId);
      router.push(href);
    }
  }
};
