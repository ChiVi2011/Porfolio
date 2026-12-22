import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const scrollEase = (t) => 1 - Math.pow(1 - t, 4);

export default function SmoothScroll() {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) return;

    const lenis = new Lenis({
      lerp: 0.09,
      wheelMultiplier: 0.95,
      smoothWheel: true,
      syncTouch: false,
      autoRaf: false,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const update = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    // Cuộn mượt khi bấm các link neo (#home, #about, #skill, #project…)
    const onClick = (event) => {
      const link = event.target.closest?.('a[href^="#"]');
      if (!link) return;

      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;

      const target = document.querySelector(hash);
      if (!target) return;

      event.preventDefault();
      lenis.scrollTo(target, {
        offset: 0,
        duration: 1.2,
        easing: scrollEase,
        force: true,
      });

      if (window.location.hash !== hash) {
        window.history.replaceState(null, "", hash);
      }
    };

    document.addEventListener("click", onClick);

    // Tạm dừng khi lanyard gate / bubble menu khóa cuộn trang
    const syncScrollLock = () => {
      const locked =
        document.body.classList.contains("scroll-locked") ||
        document.body.style.overflow === "hidden";
      if (locked) lenis.stop();
      else lenis.start();
    };

    syncScrollLock();
    const observer = new MutationObserver(syncScrollLock);
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["class", "style"],
    });

    return () => {
      document.removeEventListener("click", onClick);
      observer.disconnect();
      gsap.ticker.remove(update);
      lenis.destroy();
    };
  }, []);

  return null;
}
