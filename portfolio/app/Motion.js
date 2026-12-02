"use client";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import Lenis from "lenis";
import { nameFx, dotGrid, assemble, follower } from "./fx";

const clamp = (n) => Math.min(1, Math.max(0, n));
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const rgb = (s) => s?.split(",").map(Number);

// All motion is driven from here: scroll progress goes into CSS variables, the stylesheet does the rest.
// Timings and ranges are the reference's own, so change them with care.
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
    const later = (fn, ms) => { const t = setTimeout(fn, ms); off.push(() => clearTimeout(t)); };

    // arriving through the page transition: play no intro (the flag outlives a dev double-mount)
    const skip = reduce || (pathname === "/" && sessionStorage.getItem("played") === "1");
    if (pathname === "/") later(() => sessionStorage.removeItem("played"), 1000);
    document.documentElement.classList.toggle("skip", skip);
    const T = (ms) => (skip ? 0 : ms);

    $(".wipe").classList.remove("on");
    const menu = $(".menu"), bar = $(".menu-bar"), stage = $(".stage"), veil = $(".veil"), stairs = $("main > .stairs"), footer = $("#footer");
    const tracked = $$("[data-p]");

    // about: the ribbon is 12 stacked strokes of growing width, drawn one after another
    const about = $(".about-wrap"), segs = $$(".curve path"), len = segs[0]?.getTotalLength() || 0;
    const ribbon = (p) => segs.forEach((seg, i) => {
      const c = len / segs.length, d = i * c, t = Math.min(((p - 0.45) / 0.55) * len, d + c);
      seg.style.strokeDasharray = p <= 0.45 || t <= d ? `0 ${len}` : `0 ${d} ${t - d} ${len}`;
    });

    // services: a yellow panel covers the card, the image swaps, the panel leaves upwards
    const cover = $(".svc-cover"), zoom = $(".svc-zoom"), shots = $$(".svc-zoom .shot");
    let want = 0, busy = false;
    const show = (i) => shots.forEach((s, k) => s.classList.toggle("on", k === i));
    const swap = () => {
      if (reduce) return show(want);
      if (busy) return;
      busy = true;
      const opts = { duration: 800, easing: EASE, fill: "forwards" };
      cover.animate([{ transform: "translateY(100%)" }, { transform: "none" }], opts).finished.then(() => {
        const now = want;
        show(now);
        zoom.animate([{ transform: "scale(1.15)" }, { transform: "none" }], { duration: 1000, easing: EASE });
        return cover.animate([{ transform: "none" }, { transform: "translateY(-100%)" }], opts).finished.then(() => { busy = false; if (want !== now) swap(); });
      });
    };

    const update = () => {
      const vh = innerHeight, vw = innerWidth, y = scrollY;
      if (stage) {
        stage.style.setProperty("--ty", (vw < 768 ? 80 : vw >= 1024 && vw < 1536 ? 180 : 250) - 0.25 * y + "px");
        if (y >= 0.855 * vh) stage.classList.add("drawn");
        veil.style.opacity = clamp(1 - y / (0.4 * vh));
        stairs.style.setProperty("--q", (y / (0.95 * vh)).toFixed(4));
      }
      for (const el of tracked) {
        const r = el.getBoundingClientRect(), mode = el.dataset.p;
        const p = clamp(mode === "pin" ? -r.top / (r.height - vh) : mode === "about" ? (0.7 * vh - r.top) / (r.height - 0.3 * vh) : (vh - r.top) / vh);
        el.style.setProperty("--p", p.toFixed(4));
        if (el === about) { ribbon(p); if (p >= 0.45) el.classList.add("launched"); }
        if (el === footer) {
          el.style.setProperty("--p2", clamp((vh - r.top) / Math.min(r.height, vh)).toFixed(4)); // a footer taller than the screen settles once it fills it, so the figure is never hidden
          menu.classList.toggle("away", vh - r.top >= 0.05 * r.height && !menu.classList.contains("open"));
        }
        const steps = +el.dataset.steps;
        if (steps) {
          const active = Math.min(steps - 1, Math.floor(p * steps));
          if (el.dataset.active !== String(active)) {
            const first = el.dataset.active === undefined;
            el.dataset.active = active;
            el.style.setProperty("--act", active);
            el.querySelectorAll(".svc-list li, .svc-note").forEach((n) => n.classList.toggle("on", [...n.parentNode.children].indexOf(n) === active));
            want = active;
            if (first) show(active); else swap();
          }
        }
      }
    };
    on(window, "scroll", update, { passive: true });
    on(window, "resize", update);
    update();

    // reveal once, at the share of the element the reference waits for
    const onIn = new Map(), observers = {};
    $$(".reveal").forEach((el) => {
      const share = +el.dataset.io || 0.15;
      (observers[share] ||= new IntersectionObserver((es, o) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in"); o.unobserve(e.target); onIn.get(e.target)?.();
      }), { threshold: share })).observe(el);
    });
    off.push(() => Object.values(observers).forEach((o) => o.disconnect()));

    $$("canvas[data-dots]").forEach((c) => off.push(dotGrid(c, { base: rgb(c.dataset.base), hover: rgb(c.dataset.hover), interactive: c.dataset.dots === "live" && innerWidth >= 768 && !reduce })));

    const hero = $(".hero"), heroName = $('[data-name="hero"]'), footName = $('[data-name="footer"]');
    if (heroName) {
      later(() => heroName.classList.add("in"), T(2800));
      if (!reduce) off.push(nameFx(heroName, { sweep: true, liveAfter: T(4200) }));
    }
    if (footer) onIn.set(footer, () => {
      const art = footer.querySelector("[data-assemble]"), n = footName.querySelectorAll("[data-idx]").length;
      if (reduce) return off.push(assemble(art, art.dataset.assemble, { scatter: 0 }));
      off.push(nameFx(footName, { liveAfter: (0.5 + 0.04 * n + 0.7) * 1000 + 100 }));
      off.push(assemble(art, art.dataset.assemble, { delay: 500 }));
    });

    // hero: a chip beside the pointer types two lines, then leaves
    const chip = $(".hchip");
    if (chip && !skip && innerWidth >= 1000) {
      const [a, b] = hero.dataset.chip.split("|"), out = chip.querySelector("b"), r = hero.getBoundingClientRect();
      const type = (s, t) => later(() => { out.textContent = s; }, t);
      off.push(follower(chip, hero, 0.15, { clamp: true, start: { x: innerWidth / 2 - r.left, y: 0.75 * innerHeight - r.top } }));
      chip.classList.add("on");
      let t = 800;
      for (let i = 1; i <= a.length; i++, t += 100) type(a.slice(0, i), t);
      t += 1200;
      for (let i = a.length - 1; i >= 0; i--, t += 60) type(a.slice(0, i), t);
      t += 300;
      for (let i = 1; i <= b.length; i++) { type(b.slice(0, i), t); t += i === 8 ? 700 : 100; }
      later(() => chip.classList.add("done"), t);
      later(() => chip.classList.remove("on"), t + 4000);
    }

    const card = $(".svc-card"), works = $("#works");
    if (card && !reduce) off.push(follower(card.querySelector(".svc-cur"), card, 0.15));
    if (works && !reduce) {
      off.push(follower(works.querySelector(".wchip"), works, 0.12));
      on(works, "mouseover", (e) => works.classList.toggle("hov", innerWidth >= 768 && !!e.target.closest(".cell")));
      on(works, "mouseleave", () => works.classList.remove("hov"));
    }

    const setMenu = (open) => { menu.classList.toggle("open", open); bar.setAttribute("aria-expanded", open); };
    on(bar, "click", () => setMenu(!menu.classList.contains("open")));
    on(document, "keydown", (e) => e.key === "Escape" && setMenu(false));
    on(document, "mousedown", (e) => !menu.contains(e.target) && setMenu(false));
    // menu letters roll once per hover and always finish the roll
    $$(".menu-items a").forEach((a) => {
      let lock = false, left = false;
      on(a, "mouseenter", () => {
        left = false;
        if (a.classList.contains("roll")) return;
        a.classList.add("roll"); lock = true;
        setTimeout(() => { lock = false; if (left) a.classList.remove("roll"); }, 30 * a.children.length + 300);
      });
      on(a, "mouseleave", () => { if (lock) left = true; else a.classList.remove("roll"); });
    });

    // footer email: hover opens the address, click copies it
    const mail = $(".mail"), zone = $(".mail-clip"), tip = $(".tip"), toast = $(".toast");
    if (mail) {
      const icons = $(".icons"), label = tip.lastElementChild;
      let closing = 0, reset = 0;
      on(zone, "mouseenter", () => { if (innerWidth < 768) return; clearTimeout(closing); icons.classList.add("mailing"); tip.classList.add("on"); });
      on(zone, "mouseleave", () => { closing = setTimeout(() => { icons.classList.remove("mailing"); tip.classList.remove("on"); label.textContent = "Copy ID"; }, 250); });
      on(zone, "mousemove", (e) => { tip.style.left = e.clientX + "px"; tip.style.top = e.clientY + "px"; });
      on(mail, "click", () => {
        navigator.clipboard?.writeText(mail.dataset.mail).catch(() => {});
        label.textContent = "Copied!";
        clearTimeout(reset); reset = setTimeout(() => { label.textContent = "Copy ID"; }, 1500);
        if (innerWidth >= 768) return;
        toast.textContent = "Email ID copied!"; toast.classList.add("on");
        setTimeout(() => toast.classList.remove("on"), 2000);
      });
    }

    on(document, "click", (e) => {
      const a = e.target.closest("a[href]");
      if (!a) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.hash && url.pathname === location.pathname) {
        e.preventDefault();
        setMenu(false);
        const target = $(url.hash);
        if (lenis) lenis.scrollTo(target, { duration: a.closest(".menu") ? 2 : 1.2 }); else target?.scrollIntoView();
      } else if (a.dataset.wipe !== undefined || a.closest(".menu")) {
        // cover the page, then navigate; the panel is cleared when the new route mounts
        e.preventDefault();
        setMenu(false);
        sessionStorage.setItem("played", "1");
        $(".wipe").classList.add("on");
        setTimeout(() => router.push(url.pathname + url.hash), reduce ? 0 : 900);
      }
    });

    if (location.hash) requestAnimationFrame(() => $(location.hash)?.scrollIntoView());

    return () => { off.forEach((f) => f()); lenis?.destroy(); };
  }, [pathname, router]);

  return null;
}
