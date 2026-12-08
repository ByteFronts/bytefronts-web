"use client";

import { useEffect } from "react";

// Hides .header-collapse nav links while scrolling down, shows them again on any small scroll up.
// Works by toggling data-nav-hidden on <html>; the styling lives in globals.css.
export default function NavHideOnScroll() {
  useEffect(() => {
    const root = document.documentElement;
    let lastY = window.scrollY;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const dy = y - lastY;
      if (y < 80) delete root.dataset.navHidden; // always show near the top
      else if (dy > 6) root.dataset.navHidden = "";
      else if (dy < -6) delete root.dataset.navHidden;
      else return; // ignore jitter; keep lastY so slow scrolls still add up
      lastY = y;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
      delete root.dataset.navHidden;
    };
  }, []);

  return null;
}
