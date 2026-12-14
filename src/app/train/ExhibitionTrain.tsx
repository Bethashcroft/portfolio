"use client";

import { useEffect, useRef } from "react";
import { Carriage } from "./Carriage";
import { Conductor } from "./Conductor";
import { carriages } from "./data";
import { DiningCar } from "./DiningCar";
import { ExhibitDialog } from "./Exhibit";
import { JourneyBar, TopBar } from "./Hud";
import { Locomotive } from "./Locomotive";
import { Platform } from "./Platform";
import { exhibitStore, pausedStore, registerJump, sectionStore } from "./store";
import { DRIFT, PALETTE_COLOURS, palettes, World } from "./World";

type Rgb = [number, number, number];

const toRgb = (hex: string): Rgb => [
  parseInt(hex.slice(1, 3), 16),
  parseInt(hex.slice(3, 5), 16),
  parseInt(hex.slice(5, 7), 16),
];

const rgbPalettes = palettes.map((p) => PALETTE_COLOURS.map(([key]) => toRgb(p[key])));

const ARRIVAL_MS = 2600;
const WHEEL_PX_PER_S = 400;
const NEAR_PX_PER_S = DRIFT.near.tile / DRIFT.near.seconds;
const SIGN_DELAY_MS = 350;
const SPOTLIGHT_MS = 4200;
const LANDMARK_FADE_PX = 160;

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const forceReflow = (el: HTMLElement) => el.offsetWidth;

const animationsOf = (root: Element, selector: string) =>
  Array.from(root.querySelectorAll(selector)).flatMap((el) => el.getAnimations());

const readHash = () => {
  const raw = window.location.hash.slice(1);
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
};

function canScrollInside(el: Element | null, stop: Element) {
  for (let node = el; node && node !== stop; node = node.parentElement) {
    if (!(node instanceof HTMLElement)) continue;
    const overflow = getComputedStyle(node).overflowY;
    if ((overflow === "auto" || overflow === "scroll") && node.scrollHeight > node.clientHeight + 1) return true;
  }
  return false;
}

export default function ExhibitionTrain() {
  const scrollerRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroller = scrollerRef.current;
    const track = trackRef.current;
    const group = groupRef.current;
    const world = worldRef.current;
    if (!scroller || !track || !group || !world) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sectionEls = Array.from(track.querySelectorAll<HTMLElement>("[data-section]"));
    let scenery: Animation[] = [];
    let wheels: Animation[] = [];
    const collectAnimations = () => {
      scenery = animationsOf(world, ".drift");
      wheels = animationsOf(track, ".wheel");
    };
    collectAnimations();
    const signs = Array.from(world.querySelectorAll<HTMLElement>(".passing-sign"));
    const landmarks = Array.from(world.querySelectorAll<HTMLElement>(".landmark"));
    const landmarkOpacity = landmarks.map((_, k): number => (k === 0 ? 1 : 0));
    const sameAsNext = landmarks.map((el, k) => el.dataset.landmark === landmarks[k + 1]?.dataset.landmark);
    const passing = new Set<Animation>();
    let signSection = 0;
    let signTimer = 0;

    let lefts: number[] = [];
    let centres: number[] = [];
    let platformEnd = 0;
    let maxScroll = 0;
    let pos = scroller.scrollLeft;
    let target = pos;
    let lastSet = pos;
    let gliding = false;
    let tween: { from: number; to: number; start: number; duration: number } | null = null;
    let arrival: { start: number; from: number } | null = null;
    let arrivalWheel = 0;
    let baseSpeed = 0;
    let sceneryRate = -1;
    let wheelRate = -1;
    let painted = -1;
    let raf = 0;

    const offsetInTrack = (el: HTMLElement) => {
      let x = 0;
      let node: HTMLElement | null = el;
      while (node && node !== track) {
        x += node.offsetLeft;
        node = node.offsetParent as HTMLElement | null;
      }
      return x;
    };

    const setScroll = (x: number) => {
      scroller.scrollLeft = x;
      lastSet = scroller.scrollLeft;
    };

    const setRate = (anims: Animation[], rate: number) => {
      for (const anim of anims) {
        if (typeof anim.updatePlaybackRate === "function") anim.updatePlaybackRate(rate);
        else anim.playbackRate = rate;
      }
    };

    const applyRates = () => {
      const still = reduce.matches || pausedStore.get();
      const scenerySpeed = still ? 0 : baseSpeed;
      const wheelSpeed = still ? 0 : arrival ? arrivalWheel : baseSpeed;
      if (Math.abs(scenerySpeed - sceneryRate) > 0.004 || (scenerySpeed === 0 && sceneryRate !== 0)) {
        sceneryRate = scenerySpeed;
        setRate(scenery, scenerySpeed);
        setRate(Array.from(passing), scenerySpeed);
      }
      if (Math.abs(wheelSpeed - wheelRate) > 0.004 || (wheelSpeed === 0 && wheelRate !== 0)) {
        wheelRate = wheelSpeed;
        setRate(wheels, wheelSpeed);
      }
    };

    const stopSigns = () => {
      window.clearTimeout(signTimer);
      passing.forEach((anim) => anim.cancel());
    };

    const passSign = (section: number) => {
      const sign = signs[section - 1];
      if (!sign || reduce.matches) return;
      if (sign.getAnimations().some((anim) => passing.has(anim))) return;
      const width = sign.offsetWidth;
      const view = scroller.clientWidth;
      const anim = sign.animate(
        [
          { transform: `translate3d(${-width}px, 0, 0)` },
          { transform: `translate3d(${view}px, 0, 0)` },
        ],
        { duration: ((view + width) / NEAR_PX_PER_S) * 1000, easing: "linear" },
      );
      anim.playbackRate = Math.max(0, sceneryRate);
      passing.add(anim);
      const forget = () => passing.delete(anim);
      anim.addEventListener("finish", forget);
      anim.addEventListener("cancel", forget);
    };

    const queueSign = (section: number) => {
      if (section === signSection) return;
      signSection = section;
      window.clearTimeout(signTimer);
      if (section === 0) {
        stopSigns();
        return;
      }
      signTimer = window.setTimeout(() => passSign(section), SIGN_DELAY_MS);
    };

    const fadeLandmarks = (centre: number) => {
      landmarks.forEach((el, k) => {
        const arriving =
          k === 0
            ? 1
            : sameAsNext[k - 1]
              ? Number(centre >= lefts[k])
              : smooth(clamp((centre - lefts[k]) / LANDMARK_FADE_PX, 0, 1));
        const leaving =
          k === lefts.length - 1
            ? 1
            : sameAsNext[k]
              ? Number(centre < lefts[k + 1])
              : smooth(clamp((lefts[k + 1] - centre) / LANDMARK_FADE_PX, 0, 1));
        const opacity = Math.round(Math.min(arriving, leaving) * 100) / 100;
        if (opacity === landmarkOpacity[k]) return;
        landmarkOpacity[k] = opacity;
        el.style.opacity = String(opacity);
      });
    };

    const paint = (x: number) => {
      const centre = x + scroller.clientWidth / 2;
      const last = centres.length - 1;
      let i = 0;
      while (i < last && centre > centres[i + 1]) i++;
      const j = Math.min(i + 1, last);
      const t = i === j ? 0 : smooth(clamp((centre - centres[i]) / (centres[j] - centres[i]), 0, 1));

      const style = world.style;
      PALETTE_COLOURS.forEach(([, variable], k) => {
        const a = rgbPalettes[i][k];
        const b = rgbPalettes[j][k];
        style.setProperty(
          variable,
          `rgb(${Math.round(lerp(a[0], b[0], t))} ${Math.round(lerp(a[1], b[1], t))} ${Math.round(lerp(a[2], b[2], t))})`,
        );
      });
      const pa = palettes[i];
      const pb = palettes[j];
      style.setProperty("--night", lerp(pa.night, pb.night, t).toFixed(3));
      style.setProperty("--sun-y", `${lerp(pa.sunY, pb.sunY, t).toFixed(2)}%`);
      style.setProperty("--moon-y", `${lerp(pa.moonY, pb.moonY, t).toFixed(2)}%`);
      baseSpeed =
        i === 0
          ? smooth(clamp((centre - platformEnd) / Math.max(1, lefts[1] - platformEnd), 0, 1))
          : lerp(pa.speed, pb.speed, t);

      let current = 0;
      for (let k = 0; k < lefts.length; k++) if (lefts[k] <= centre) current = k;
      sectionStore.set(current);
      queueSign(current);
      fadeLandmarks(centre);
    };

    const endArrival = () => {
      if (!arrival) return;
      arrival = null;
      arrivalWheel = 0;
      group.style.transform = "";
    };

    const frame = (now: number) => {
      raf = 0;
      let again = false;

      if (tween) {
        if (tween.start < 0) tween.start = now;
        const p = clamp((now - tween.start) / tween.duration, 0, 1);
        pos = lerp(tween.from, tween.to, easeInOut(p));
        setScroll(pos);
        if (p < 1) again = true;
        else {
          tween = null;
          target = pos;
        }
      } else if (gliding) {
        pos += (target - pos) * (reduce.matches ? 1 : 0.14);
        if (Math.abs(target - pos) < 0.5) {
          pos = target;
          gliding = false;
        } else again = true;
        setScroll(pos);
      }

      if (arrival) {
        if (arrival.start < 0) arrival.start = now;
        const p = clamp((now - arrival.start) / ARRIVAL_MS, 0, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        group.style.transform = `translate3d(${(arrival.from * (1 - eased)).toFixed(1)}px, 0, 0)`;
        arrivalWheel = (3 * Math.pow(1 - p, 2) * arrival.from * 1000) / ARRIVAL_MS / WHEEL_PX_PER_S;
        if (p >= 1) endArrival();
        else again = true;
      }

      const x = scroller.scrollLeft;
      if (x !== painted) {
        paint(x);
        painted = x;
      }
      applyRates();
      if (again) kick();
    };

    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const measure = () => {
      const anchor = sectionStore.get();
      const before = lefts[anchor];
      lefts = sectionEls.map(offsetInTrack);
      centres = sectionEls.map((el, i) => lefts[i] + el.offsetWidth / 2);
      platformEnd = lefts[0] + sectionEls[0].offsetWidth;
      maxScroll = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
      const delta = before === undefined || anchor === 0 ? 0 : lefts[anchor] - before;
      if (Math.abs(delta) > 0.5) {
        setScroll(clamp(scroller.scrollLeft + delta, 0, maxScroll));
        pos = clamp(pos + delta, 0, maxScroll);
        target = clamp(target + delta, 0, maxScroll);
        if (tween) {
          tween.from += delta;
          tween.to = clamp(tween.to + delta, 0, maxScroll);
        }
      }
      painted = -1;
      kick();
    };

    const glideBy = (delta: number) => {
      endArrival();
      tween = null;
      if (!gliding) pos = target = scroller.scrollLeft;
      target = clamp(target + delta, 0, maxScroll);
      gliding = true;
      kick();
    };

    const tweenTo = (x: number) => {
      endArrival();
      gliding = false;
      const to = clamp(x, 0, maxScroll);
      const from = scroller.scrollLeft;
      if (reduce.matches) {
        setScroll(to);
        pos = target = to;
        kick();
        return;
      }
      tween = { from, to, start: -1, duration: clamp(Math.abs(to - from) * 0.3, 450, 1500) };
      kick();
    };

    const sectionX = (i: number) => (i === 0 ? 0 : lefts[i] - Math.min(scroller.clientWidth * 0.04, 40));

    const onScroll = () => {
      const x = scroller.scrollLeft;
      if (Math.abs(x - lastSet) > 2) {
        gliding = false;
        tween = null;
        pos = target = lastSet = x;
        if (x > 4) endArrival();
      }
      kick();
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || exhibitStore.get()) return;
      const el = e.target instanceof Element ? e.target : null;
      if (!el || el.closest("dialog, .conductor")) return;
      const vertical = Math.abs(e.deltaY) >= Math.abs(e.deltaX);
      if (vertical && scroller.contains(el) && canScrollInside(el, scroller)) return;
      let delta = vertical ? e.deltaY : e.deltaX;
      if (e.deltaMode === 1) delta *= 40;
      else if (e.deltaMode === 2) delta *= scroller.clientWidth;
      e.preventDefault();
      glideBy(delta);
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || exhibitStore.get()) return;
      const el = e.target instanceof HTMLElement ? e.target : null;
      if (el?.closest("input, textarea, select, [contenteditable], dialog, .conductor")) return;
      const vw = scroller.clientWidth;
      switch (e.key) {
        case "ArrowRight":
        case "ArrowDown":
          glideBy(vw * 0.5);
          break;
        case "ArrowLeft":
        case "ArrowUp":
          glideBy(-vw * 0.5);
          break;
        case "PageDown":
          glideBy(vw * 0.9);
          break;
        case "PageUp":
          glideBy(-vw * 0.9);
          break;
        case " ":
          if (el?.closest("button, a, summary, label")) return;
          glideBy((e.shiftKey ? -1 : 1) * vw * 0.9);
          break;
        case "Home":
          tweenTo(0);
          break;
        case "End":
          tweenTo(maxScroll);
          break;
        default:
          return;
      }
      e.preventDefault();
    };

    let touch: {
      x: number;
      y: number;
      lastY: number;
      lastT: number;
      velocity: number;
      axis: "" | "x" | "y";
      skip: boolean;
    } | null = null;

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) {
        touch = null;
        return;
      }
      const p = e.touches[0];
      touch = {
        x: p.clientX,
        y: p.clientY,
        lastY: p.clientY,
        lastT: e.timeStamp,
        velocity: 0,
        axis: "",
        skip: canScrollInside(e.target instanceof Element ? e.target : null, scroller),
      };
      gliding = false;
      tween = null;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!touch || touch.skip || e.touches.length !== 1) return;
      const p = e.touches[0];
      if (!touch.axis) {
        const dx = p.clientX - touch.x;
        const dy = p.clientY - touch.y;
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
        touch.axis = Math.abs(dy) > Math.abs(dx) ? "y" : "x";
        endArrival();
      }
      if (touch.axis !== "y") return;
      const dy = p.clientY - touch.lastY;
      const dt = Math.max(1, e.timeStamp - touch.lastT);
      touch.velocity = 0.8 * (-dy / dt) + 0.2 * touch.velocity;
      touch.lastY = p.clientY;
      touch.lastT = e.timeStamp;
      setScroll(clamp(scroller.scrollLeft - dy * 1.4, 0, maxScroll));
      pos = target = lastSet;
      kick();
    };

    const onTouchEnd = () => {
      if (touch?.axis === "y" && Math.abs(touch.velocity) > 0.1) glideBy(touch.velocity * 1.4 * 320);
      touch = null;
    };

    measure();

    const hash = readHash();
    const hashIndex = hash ? sectionEls.findIndex((el) => el.id === hash) : -1;
    group.classList.remove("arriving");
    if (hashIndex > 0) {
      setScroll(clamp(sectionX(hashIndex), 0, maxScroll));
      pos = target = lastSet;
    } else if (!reduce.matches && scroller.scrollLeft < 4) {
      arrival = { start: -1, from: scroller.clientWidth * 0.85 };
      group.style.transform = `translate3d(${arrival.from}px, 0, 0)`;
    }
    kick();

    let spotlit: HTMLElement | null = null;
    let spotlightTimer = 0;
    const spotlight = (el: HTMLElement) => {
      window.clearTimeout(spotlightTimer);
      spotlit?.classList.remove("exhibit--spotlight");
      forceReflow(el);
      el.classList.add("exhibit--spotlight");
      spotlit = el;
      spotlightTimer = window.setTimeout(() => {
        el.classList.remove("exhibit--spotlight");
        if (spotlit === el) spotlit = null;
      }, SPOTLIGHT_MS);
    };

    const unregister = registerJump((goal) => {
      if (typeof goal === "number") {
        const section = sectionEls[goal];
        if (!section) return null;
        tweenTo(sectionX(goal));
        const url = goal === 0 ? window.location.pathname + window.location.search : `#${section.id}`;
        window.history.replaceState(null, "", url);
        return section;
      }
      const article = track.querySelector<HTMLElement>(`[data-exhibit="${CSS.escape(goal.exhibit)}"]`);
      const bay = article?.closest<HTMLElement>(".bay");
      const section = bay?.closest<HTMLElement>("[data-section]");
      if (!article || !bay || !section) return null;
      tweenTo(offsetInTrack(bay) + bay.offsetWidth / 2 - scroller.clientWidth / 2);
      window.history.replaceState(null, "", `#${section.id}`);
      spotlight(article);
      return article;
    });

    const onHash = () => {
      const id = readHash();
      const i = id ? sectionEls.findIndex((el) => el.id === id) : 0;
      if (i < 0) return;
      lastSet = scroller.scrollLeft;
      tweenTo(sectionX(i));
    };

    const resize = new ResizeObserver(measure);
    resize.observe(scroller);
    resize.observe(track);
    const onReduce = () => {
      collectAnimations();
      sceneryRate = wheelRate = -1;
      if (reduce.matches) stopSigns();
      applyRates();
    };

    const unsubscribePause = pausedStore.subscribe(applyRates);
    reduce.addEventListener("change", onReduce);
    scroller.addEventListener("scroll", onScroll, { passive: true });
    scroller.addEventListener("touchstart", onTouchStart, { passive: true });
    scroller.addEventListener("touchmove", onTouchMove, { passive: true });
    scroller.addEventListener("touchend", onTouchEnd);
    scroller.addEventListener("touchcancel", onTouchEnd);
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    window.addEventListener("hashchange", onHash);

    return () => {
      cancelAnimationFrame(raf);
      stopSigns();
      window.clearTimeout(spotlightTimer);
      unregister();
      resize.disconnect();
      unsubscribePause();
      reduce.removeEventListener("change", onReduce);
      scroller.removeEventListener("scroll", onScroll);
      scroller.removeEventListener("touchstart", onTouchStart);
      scroller.removeEventListener("touchmove", onTouchMove);
      scroller.removeEventListener("touchend", onTouchEnd);
      scroller.removeEventListener("touchcancel", onTouchEnd);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

  return (
    <>
      <div className="stage">
        <World ref={worldRef} />
        <main ref={scrollerRef} className="scroller" tabIndex={-1}>
          <div ref={trackRef} className="track">
            <Platform />
            <div ref={groupRef} className="train-group arriving">
              <Locomotive />
              {carriages.map((carriage, i) => (
                <Carriage
                  key={carriage.id}
                  carriage={carriage}
                  index={i + 1}
                  last={i === carriages.length - 1}
                >
                  {carriage.kind === "dining" ? <DiningCar /> : undefined}
                </Carriage>
              ))}
            </div>
            <div className="track-end" aria-hidden="true" />
          </div>
        </main>
      </div>
      <TopBar />
      <JourneyBar />
      <Conductor />
      <ExhibitDialog />
    </>
  );
}
