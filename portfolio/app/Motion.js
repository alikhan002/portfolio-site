"use client";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import Lenis from "lenis";

const clamp = (n) => Math.min(1, Math.max(0, n));

// All motion is driven from here: scroll progress goes into CSS variables, the stylesheet does the rest.
export default function Motion() {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const $ = (s) => document.querySelector(s);
    const $$ = (s) => [...document.querySelectorAll(s)];
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = reduce ? null : new Lenis({ autoRaf: true });
    const off = [];
    const on = (el, type, fn, opts) => { el.addEventListener(type, fn, opts); off.push(() => el.removeEventListener(type, fn, opts)); };

    $(".wipe").classList.remove("on");
    const menu = $(".menu"), bar = $(".menu-bar"), cursor = $(".cursor"), stage = $(".stage");
    const tracked = $$("[data-p]");

    const update = () => {
      const vh = innerHeight;
      if (stage) {
        // starts 20vh low, drifts up at 0.18x scroll, stops when its bottom edge meets the viewport
        stage.style.setProperty("--ty", Math.max(-0.2 * vh, 0.2 * vh - 0.18 * scrollY) + "px");
        stage.style.setProperty("--s", clamp((scrollY - 0.9 * vh) / (0.7 * vh)));
      }
      for (const el of tracked) {
        const r = el.getBoundingClientRect();
        const p = el.dataset.p === "pin" ? clamp(-r.top / (r.height - vh)) : clamp((vh - r.top) / vh);
        el.style.setProperty("--p", p.toFixed(4));
        if (el.id === "footer") menu.classList.toggle("away", p > 0.6 && !menu.classList.contains("open"));
        const steps = +el.dataset.steps;
        if (steps) {
          const active = Math.min(steps - 1, Math.floor(p * steps));
          if (el.dataset.active !== String(active)) {
            el.dataset.active = active;
            el.querySelectorAll(".svc-list li").forEach((li, i) => li.classList.toggle("on", i === active));
            el.querySelectorAll(".shot").forEach((s, i) => { s.classList.toggle("was", s.classList.contains("on") && i !== active); s.classList.toggle("on", i === active); });
          }
        }
      }
    };
    on(window, "scroll", update, { passive: true });
    on(window, "resize", update);
    update();

    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.15 });
    $$(".reveal").forEach((el) => io.observe(el));

    const setMenu = (open) => { menu.classList.toggle("open", open); bar.setAttribute("aria-expanded", open); };
    on(bar, "click", () => setMenu(!menu.classList.contains("open")));
    on(document, "keydown", (e) => e.key === "Escape" && setMenu(false));

    on(document, "click", (e) => {
      const a = e.target.closest("a[href]");
      const mail = e.target.closest(".mail");
      if (mail) {
        navigator.clipboard?.writeText(mail.dataset.mail);
        cursor.firstChild.textContent = "Copied";
      }
      if (!a) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.hash && url.pathname === location.pathname) {
        e.preventDefault();
        setMenu(false);
        const target = $(url.hash);
        if (lenis) lenis.scrollTo(target); else target?.scrollIntoView();
      } else if (a.dataset.wipe !== undefined || a.closest(".menu")) {
        // cover the page, then navigate; the panel is cleared when the new route mounts
        e.preventDefault();
        setMenu(false);
        $(".wipe").classList.add("on");
        setTimeout(() => router.push(url.pathname + url.hash), reduce ? 0 : 600);
      }
    });

    on(document, "mousemove", (e) => {
      cursor.style.setProperty("--x", e.clientX + 14 + "px");
      cursor.style.setProperty("--y", e.clientY + 14 + "px");
      const host = e.target.closest?.("[data-cursor]");
      if (host !== cursor.host) {
        cursor.host = host;
        if (host) cursor.firstChild.textContent = host.dataset.cursor;
        cursor.classList.toggle("on", !!host);
        cursor.classList.toggle("dark", host?.dataset.cursorDark !== undefined);
      }
    });

    if (location.hash) requestAnimationFrame(() => $(location.hash)?.scrollIntoView());

    return () => { off.forEach((f) => f()); io.disconnect(); lenis?.destroy(); };
  }, [pathname, router]);

  return null;
}
