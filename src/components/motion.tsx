"use client";

import { useEffect } from "react";

export default function Motion() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;
    const cancel = () => window.cancelAnimationFrame(frame);
    const onKey = (event: KeyboardEvent) => {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) cancel();
    };

    const followAnchor = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
      const hash = link?.hash;
      if (!hash || link?.target || link?.hasAttribute("download")) return;
      const target = document.getElementById(hash.slice(1));
      if (!target) return;

      event.preventDefault();
      cancel();
      const popover = link?.dataset.closePopover;
      if (popover) document.getElementById(popover)?.hidePopover();
      if (location.hash !== hash) history.pushState(null, "", hash);
      if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
      target.focus({ preventScroll: true });
      const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const start = window.scrollY;
      const limit = document.documentElement.scrollHeight - window.innerHeight;
      const destination = Math.max(0, Math.min(limit, start + target.getBoundingClientRect().top - offset));
      const distance = destination - start;
      if (!preference.matches || Math.abs(distance) < 2) {
        window.scrollTo({ top: destination, behavior: "instant" });
        return;
      }
      const duration = Math.min(650, Math.max(280, Math.sqrt(Math.abs(distance)) * 13));
      const initiated = performance.now();
      const move = (time: number) => {
        const progress = Math.min(1, (time - initiated) / duration);
        const eased = progress * progress * (3 - 2 * progress);
        window.scrollTo({ top: start + distance * eased, behavior: "instant" });
        if (progress < 1) frame = requestAnimationFrame(move);
      };
      frame = requestAnimationFrame(move);
    };

    document.addEventListener("click", followAnchor);
    window.addEventListener("wheel", cancel, { passive: true });
    window.addEventListener("touchstart", cancel, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("popstate", cancel);
    preference.addEventListener("change", cancel);
    return () => {
      document.removeEventListener("click", followAnchor);
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("popstate", cancel);
      preference.removeEventListener("change", cancel);
      cancel();
    };
  }, []);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const animations = new Set<Animation>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (!preference.matches) continue;
        const animation = entry.target.animate(
          [{ opacity: 0.86, transform: "translateY(9px)" }, { opacity: 1, transform: "none" }],
          { easing: "cubic-bezier(.22,.61,.36,1)", duration: 400 },
        );
        animations.add(animation);
        const release = () => animations.delete(animation);
        animation.addEventListener("finish", release, { once: true });
        animation.addEventListener("cancel", release, { once: true });
      }
    }, { threshold: 0.12 });
    const cancelMotion = () => { if (!preference.matches) animations.forEach((animation) => animation.cancel()); };
    document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
    preference.addEventListener("change", cancelMotion);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", cancelMotion);
      animations.forEach((animation) => animation.cancel());
    };
  }, []);
  return null;
}
