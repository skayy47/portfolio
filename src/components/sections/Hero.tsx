"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { withMotion } from "@/lib/motion";
import { useLang } from "@/components/providers/LangProvider";
import { useLens } from "@/components/providers/LensProvider";
import { scrollToId } from "@/components/providers/SmoothScroll";
import { Magnetic } from "@/components/ui/Magnetic";
import { LensToggle } from "@/components/ui/LensToggle";
import { CountUp } from "@/components/ui/CountUp";
import { IDENTITY } from "@/lib/identity";
import { CV_URL } from "@/lib/content";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), { ssr: false });

/**
 * WebGL only where it pays for itself: a wide screen with a mouse, and no
 * Save-Data. On a phone scanned from the printed CV (slow hall 4G, mid-range
 * CPU) the three.js chunk was the single biggest cost, so phones get the CSS
 * aurora instead and never download it. Server snapshot is false, so the
 * first paint is always the cheap aurora.
 */
const GL_QUERY = "(min-width: 901px) and (pointer: fine)";
function subscribeGL(cb: () => void) {
  const mq = window.matchMedia(GL_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
function getGL() {
  const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
  return window.matchMedia(GL_QUERY).matches && !nav.connection?.saveData;
}

export function Hero() {
  const { c } = useLang();
  const { lens } = useLens();
  const h = c.hero[lens];
  const [line, setLine] = useState(0);
  const rootRef = useRef<HTMLElement>(null);
  const gl = useSyncExternalStore(subscribeGL, getGL, () => false);

  /**
   * The copy's entrance is CSS (.hero-in, staggered by --i), not GSAP: it runs
   * from the first paint instead of after hydration, so the headline is no
   * longer the slowest thing on the page (LCP was the GSAP-faded h1). GSAP
   * keeps only the WebGL canvas, which arrives late by nature.
   */
  useGSAP(
    () => {
      if (!gl) return;
      withMotion(() => {
        gsap.from(".hero-canvas canvas", { opacity: 0, duration: 1.2, ease: "siteOut", clearProps: "opacity" });
      });
    },
    { scope: rootRef, dependencies: [gl] }
  );

  useEffect(() => {
    const id = setInterval(() => setLine((l) => (l + 1) % h.lines.length), 3400);
    return () => clearInterval(id);
  }, [h.lines.length]);

  const i = (n: number) => ({ "--i": n }) as React.CSSProperties;

  return (
    <header id="top" className="hero" ref={rootRef}>
      <div className="hero-canvas" aria-hidden>
        {gl ? (
          <HeroScene />
        ) : (
          <div className="hero-aurora">
            <i />
            <i />
            <i />
          </div>
        )}
      </div>

      <div className="shell hero-grid">
        <div className="hero-copy">
          <p className="hero-avail hero-in" style={i(0)}>
            <span className="live-dot" style={{ position: "static" }} aria-hidden />
            {c.intro.availability}
          </p>

          <div className="hero-id hero-in" style={i(1)}>
            <span className="hero-avatar">
              <picture>
                <source type="image/webp" srcSet="/img/oussama-192.webp 1x, /img/oussama-384.webp 2x" />
                <img
                  src="/img/oussama-192.jpg"
                  srcSet="/img/oussama-192.jpg 1x, /img/oussama-384.jpg 2x"
                  width={64}
                  height={64}
                  alt={IDENTITY.name}
                  fetchPriority="high"
                  decoding="async"
                />
              </picture>
            </span>
            <span className="hero-id-text">
              <span className="hero-name font-display">{IDENTITY.name}</span>
              <span className="hero-school">{c.intro.school}</span>
            </span>
          </div>

          <div className="hero-lens hero-in" style={i(2)}>
            <LensToggle />
          </div>

          <h1 className="display hero-title">
            <span className="hero-line hero-in" style={i(3)}>
              <span className="hero-line-in">
                {h.title.pre1}
                <span className="grad-text">{h.title.grad1}</span>
              </span>
            </span>
            <span className="hero-line hero-in" style={i(4)}>
              <span className="hero-line-in">
                {h.title.pre2}
                <span className="grad-text">{h.title.grad2}</span>
              </span>
            </span>
          </h1>

          <div className="hero-rotator font-mono hero-in" style={i(5)} aria-live="polite">
            {h.lines.map((l, k) => (
              <span key={l} className={`rot-line ${k === line % h.lines.length ? "on" : ""}`}>
                {l}
              </span>
            ))}
          </div>

          <div className="hero-cta hero-in" style={i(6)}>
            <Magnetic strength={0.3}>
              <a
                href="#glance"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId("#glance");
                }}
                className="btn btn-primary"
                data-cursor
              >
                {c.hero.cta1}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                  <path d="M8 3v10M8 13l-4-4M8 13l4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </Magnetic>
            <a href={CV_URL} download className="btn btn-ghost" data-cursor>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                <path d="M4 2.5h5l3 3v8H4z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
                <path d="M6.2 9.6h3.6M6.2 11.6h3.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
              {c.intro.cv}
            </a>
          </div>

          <ul className="hero-proofs hero-in" style={i(7)}>
            {c.intro.proofs.map((p) => (
              <li key={p.label}>
                <strong className="font-display">
                  <CountUp value={p.value} duration={1.4} />
                </strong>
                <span className="proof-label">{p.label}</span>
              </li>
            ))}
          </ul>

          <p className="hero-loc font-mono hero-in" style={i(8)}>
            {c.hero.location}
          </p>
        </div>
      </div>

      <button className="hero-scroll" onClick={() => scrollToId("#glance")} aria-label="Scroll down">
        <span className="scroll-cue">
          <span />
        </span>
      </button>
    </header>
  );
}
