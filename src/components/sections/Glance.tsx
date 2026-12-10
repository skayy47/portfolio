"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLang } from "@/components/providers/LangProvider";
import { scrollToId } from "@/components/providers/SmoothScroll";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollTrigger } from "@/lib/gsap";
import type { GlanceCat, GlanceTile } from "@/lib/content";

type Filter = "all" | GlanceCat;
const FILTERS: Filter[] = ["all", "ai", "ml", "bi"];

/**
 * The project index: the one place every project is listed, for the recruiter
 * who scanned the CV and will scroll for 20 seconds at most. One true number
 * per tile (the same numbers as the printed CV), a badge that says what kind
 * of work it is, and the whole tile is the tap target.
 *
 * Filters narrow the list to the kind of role being hired for. The tiles that
 * stay re-enter with a short stagger, as the visible answer to the tap; it is
 * opacity + transform only, so nothing reflows under the finger.
 * Motion: entrance once on screen, pointer spotlight + lift on desktop only,
 * press scale on touch, none of it under prefers-reduced-motion.
 */
export function Glance() {
  const { c } = useLang();
  const g = c.glance;
  const [filter, setFilter] = useState<Filter>("all");
  const [inView, setInView] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const tiles = filter === "all" ? g.tiles : g.tiles.filter((t) => t.cat === filter);
  const count = (f: Filter) => (f === "all" ? g.tiles.length : g.tiles.filter((t) => t.cat === f).length);

  // Spotlight follows the mouse only; touch has no hover, so no stale glow.
  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const inPage = (href: string) => href.startsWith("#");

  const body = (t: GlanceTile) => (
    <>
      <span className="glance-top">
        <span className={`glance-badge b-${t.badge}`}>
          <i aria-hidden />
          {g.badges[t.badge]}
        </span>
        <span className="glance-go" aria-hidden>
          {inPage(t.href) ? (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 3V13M8 13L4 9M8 13L12 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M4 12L12 4M12 4H6M12 4V10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </span>
      </span>
      <h3 className="glance-name font-display">{t.name}</h3>
      <p className="glance-outcome">{t.outcome}</p>
      <span className="glance-metric">
        <strong className="font-display grad-text">{t.metric}</strong>
        <em>{t.metricLabel}</em>
      </span>
    </>
  );

  const tile = (t: GlanceTile) => {
    if (t.href.startsWith("/")) {
      return (
        <Link href={t.href} transitionTypes={["nav-forward"]} className="glance-tile" onPointerMove={onMove} data-cursor data-cursor-label={c.ui.cursorCase}>
          {body(t)}
        </Link>
      );
    }
    if (inPage(t.href)) {
      return (
        <a
          href={t.href}
          className="glance-tile"
          onPointerMove={onMove}
          onClick={(e) => {
            e.preventDefault();
            scrollToId(t.href);
          }}
          data-cursor
        >
          {body(t)}
        </a>
      );
    }
    return (
      <a href={t.href} target="_blank" rel="noopener noreferrer" className="glance-tile" onPointerMove={onMove} data-cursor data-cursor-label={c.ui.source}>
        {body(t)}
      </a>
    );
  };

  return (
    <section id="glance" className="section glance-section">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">{g.eyebrow}</p>
          <h2 className="display section-title">
            {g.title.pre}
            <span className="grad-text">{g.title.grad}</span>
          </h2>
          <p className="section-lead">{g.lead}</p>
        </Reveal>

        <div className="glance-filters" role="group" aria-label={g.filterLabel}>
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              className={`glance-filter${filter === f ? " is-on" : ""}`}
              aria-pressed={filter === f}
              onClick={() => {
                setFilter(f);
                // The list height changed: re-measure every trigger below it.
                requestAnimationFrame(() => ScrollTrigger.refresh());
              }}
            >
              {g.filters[f]}
              <span className="glance-count">{count(f)}</span>
            </button>
          ))}
        </div>

        <div ref={stageRef} className={`glance-stage${inView ? " is-in" : ""}`}>
          {/* Keyed by filter: the new list mounts, so the stagger replays as the
              answer to the tap. aria-live tells a screen reader it changed. */}
          <ul key={filter} className="glance-grid" aria-live="polite">
            {tiles.map((t, k) => (
              <li
                key={t.id}
                className={t.wide && filter === "all" ? "glance-li is-wide" : "glance-li"}
                style={{ "--k": k } as React.CSSProperties}
              >
                {tile(t)}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
