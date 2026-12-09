"use client";

import Link from "next/link";
import { useLang } from "@/components/providers/LangProvider";
import { Reveal } from "@/components/ui/Reveal";
import type { GlanceTile } from "@/lib/content";

/**
 * Every project on one screen, for the recruiter who scanned the CV and will
 * scroll for 20 seconds at most. One true number per tile (the same numbers
 * as the printed CV), a status badge that says what kind of work it is, and
 * the whole tile is the tap target for the case study.
 *
 * Motion is feedback, not decoration: a staggered entrance, a pointer
 * spotlight + lift on desktop only (hover: hover), a press scale on touch.
 */
export function Glance() {
  const { c } = useLang();
  const g = c.glance;

  // Spotlight follows the mouse only; touch has no hover, so no stale glow.
  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const body = (t: GlanceTile) => (
    <>
      <span className="glance-top">
        <span className={`glance-badge b-${t.badge}`}>
          <i aria-hidden />
          {g.badges[t.badge]}
        </span>
        <span className="glance-go" aria-hidden>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M4 12L12 4M12 4H6M12 4V10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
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

        <ul className="glance-grid">
          {g.tiles.map((t, k) => (
            <li key={t.id} className={t.wide ? "glance-li is-wide" : "glance-li"}>
              <Reveal delay={k * 55} className="glance-reveal">
                {t.href.startsWith("/") ? (
                  <Link
                    href={t.href}
                    transitionTypes={["nav-forward"]}
                    className="glance-tile"
                    onPointerMove={onMove}
                    data-cursor
                    data-cursor-label={c.ui.cursorCase}
                  >
                    {body(t)}
                  </Link>
                ) : (
                  <a
                    href={t.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glance-tile"
                    onPointerMove={onMove}
                    data-cursor
                    data-cursor-label={c.ui.source}
                  >
                    {body(t)}
                  </a>
                )}
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
