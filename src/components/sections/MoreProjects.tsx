"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { useLang } from "@/components/providers/LangProvider";
import { useLens } from "@/components/providers/LensProvider";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollTrigger } from "@/lib/gsap";
import { CASE_ORDER, type CaseSlug } from "./CaseNav";

const hasCaseStudy = (id: string): id is CaseSlug => (CASE_ORDER as readonly string[]).includes(id);

/**
 * On a phone these write-ups run 12+ lines each, which buried the buttons and
 * the next project. Below 700px they fold to five lines behind a toggle; the
 * full text stays in the DOM (screen readers and search get all of it).
 */
function Blurb({ text }: { text: string }) {
  const { c } = useLang();
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <>
      <p id={id} className={open ? "more-blurb" : "more-blurb is-folded"}>
        {text}
      </p>
      <button type="button" className="more-fold-btn font-mono" aria-expanded={open} aria-controls={id} onClick={() => {
          setOpen((o) => !o);
          // Height changed: every ScrollTrigger below is now stale.
          requestAnimationFrame(() => ScrollTrigger.refresh());
        }}>
        {open ? c.ui.readLess : c.ui.readMore}
        <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden style={{ transform: open ? "rotate(180deg)" : undefined, transition: "transform .25s" }}>
          <path d="M3 6l5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </>
  );
}

export function MoreProjects() {
  const { c } = useLang();
  const { lens } = useLens();
  return (
    <section id="more" className="section more-section">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">{c.moreWork.eyebrow}</p>
          <h2 className="display section-title">
            {c.moreWork.title.pre}
            <span className="grad-text">{c.moreWork.title.grad}</span>
          </h2>
          <p className="section-lead">{c.moreWork.lead}</p>
        </Reveal>

        <div className="more-grid">
          {c.more.map((m, i) => (
            <Reveal key={m.id} delay={i * 80}>
              {/* A minor act: the same numeral-and-name grammar as the three
                  flagships, at a smaller scale — not a glass card. */}
              <article className="more-card">
                <div className="more-card-head">
                  <span className="more-index font-display" aria-hidden>
                    {String(i + 4).padStart(2, "0")}
                  </span>
                  <div className="more-title">
                    <p className="eyebrow">{m.kicker}</p>
                    <h3 className="more-name font-display">{m.name}</h3>
                  </div>
                </div>

                <Blurb text={m.blurb[lens]} />

                <div className="more-meta">
                  <span className="metric-chip font-mono">{m.metric}</span>
                </div>

                <div className="more-tech">
                  {m.tech.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="more-actions">
                  <a href={m.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary more-btn" data-cursor data-cursor-label={c.ui.cursorOpen}>
                    {c.ui.openLive}
                    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden><path d="M4 12L12 4M12 4H6M12 4V10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </a>
                  {hasCaseStudy(m.id) && (
                    <Link
                      href={`/work/${m.id}`}
                      transitionTypes={["nav-forward"]}
                      className="btn btn-ghost more-btn"
                      data-cursor
                      data-cursor-label={c.ui.cursorCase}
                    >
                      {c.ui.caseStudy}
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden><path d="M5 3l5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </Link>
                  )}
                  {m.codeUrl && (
                    <a href={m.codeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost more-btn" data-cursor>
                      {c.ui.source}
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
