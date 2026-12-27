"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { naturalTop } from "./Chrome";

/*
 * Accordion of <details> rows (direct children) that opens and closes smoothly.
 * Native <details> snaps open, and closing the open row above makes the page jump.
 * Here the height animates, only one row is open at a time, and the row you tapped
 * stays where it is on screen while the row above folds away.
 */

type LenisLike = { scrollTo: (y: number, o?: { immediate?: boolean; force?: boolean; duration?: number }) => void };
const lenis = () => (window as unknown as { __lenis?: LenisLike }).__lenis;
const jumpTo = (y: number) => {
  const l = lenis();
  if (l) l.scrollTo(y, { immediate: true, force: true });
  else window.scrollTo(0, y);
};
const glideTo = (y: number) => {
  const l = lenis();
  if (l) l.scrollTo(y, { duration: 0.9, force: true });
  else window.scrollTo({ top: y, behavior: "smooth" });
};
const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
const OPEN_MS = 600;
const CLOSE_MS = 450;

export function Acc({ className = "", children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current!;
    const running = new Map<HTMLDetailsElement, Animation>();

    const animate = (d: HTMLDetailsElement, open: boolean) => {
      const s = d.querySelector(":scope > summary") as HTMLElement;
      const from = d.getBoundingClientRect().height; // current height, even mid-animation
      running.get(d)?.cancel();
      d.classList.toggle("is-open", open);
      if (open) d.open = true;
      const borders = d.offsetHeight - d.clientHeight;
      const to = open ? d.offsetHeight : s.offsetHeight + borders;
      d.style.overflow = "hidden";
      const a = d.animate({ height: [`${from}px`, `${to}px`] }, { duration: open ? OPEN_MS : CLOSE_MS, easing: EASE, fill: "forwards" });
      running.set(d, a);
      a.onfinish = () => {
        if (!open) d.open = false;
        a.cancel();
      };
      a.oncancel = () => {
        if (running.get(d) === a) running.delete(d);
        d.style.overflow = "";
      };
    };

    // after opening, bring the row's content into view if it runs off the bottom
    const reveal = (d: HTMLElement, s: HTMLElement) => {
      const navBottom = (document.querySelector("header")?.getBoundingClientRect().bottom ?? 80) + 12;
      const over = d.getBoundingClientRect().bottom - window.innerHeight + 16;
      if (over <= 0) return;
      const by = Math.min(over, s.getBoundingClientRect().top - navBottom);
      if (by > 8) glideTo(window.scrollY + by);
    };

    const onClick = (e: MouseEvent) => {
      const s = (e.target as HTMLElement).closest("summary");
      const d = s?.parentElement;
      if (!s || !(d instanceof HTMLDetailsElement) || d.parentElement !== root) return;
      e.preventDefault();
      const opening = !d.classList.contains("is-open");
      if (opening) {
        for (const o of Array.from(root.querySelectorAll<HTMLDetailsElement>(":scope > details.is-open"))) if (o !== d) animate(o, false);
      }
      animate(d, opening);

      // Keep the tapped header still on screen. The rows sit in a sticky panel, so the
      // scroll is worked out from the panel's natural (un-stuck) position: put the panel
      // where the header lands back at its starting point. This is an absolute target,
      // not a feedback loop, so a stuck panel cannot make it run away.
      const panel = (root.closest("section") as HTMLElement | null) ?? root;
      const h0 = s.getBoundingClientRect().top;
      const end = performance.now() + OPEN_MS + 60;
      const tick = () => {
        const inPanel = s.getBoundingClientRect().top - panel.getBoundingClientRect().top;
        const naturalOnScreen = naturalTop(panel) - window.scrollY;
        const delta = naturalOnScreen - (h0 - inPanel);
        if (Math.abs(delta) > 0.5) jumpTo(window.scrollY + delta);
        if (performance.now() < end) requestAnimationFrame(tick);
        else if (opening) reveal(d, s);
      };
      requestAnimationFrame(tick);
    };

    root.addEventListener("click", onClick);
    return () => {
      root.removeEventListener("click", onClick);
      running.forEach((a) => a.cancel());
    };
  }, []);

  return (
    <div ref={ref} className={`acc ${className}`}>
      {children}
    </div>
  );
}
