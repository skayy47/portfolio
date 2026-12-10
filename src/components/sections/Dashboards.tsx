"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useLang } from "@/components/providers/LangProvider";
import { Reveal } from "@/components/ui/Reveal";

const REPO = "https://github.com/skayy47/loterie-de-la-pluie";
const STEP_MS = 6500;
const img = (id: string, w: 800 | 1600, ext: "webp" | "jpg" = "webp") => `/img/tableau/${id}-${w}.${ext}`;
const RM = "(prefers-reduced-motion: reduce)";
const subRM = (cb: () => void) => {
  const m = window.matchMedia(RM);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

/**
 * The Tableau project, shown as what it is: five real dashboards (exported at
 * 1600×900 from the workbook) in a viewer that plays them in story order.
 *
 * Motion has a job here: the crossfade + progress bar say "this is a sequence,
 * and it is moving"; it only runs while the section is on screen, stops for
 * good the moment the visitor picks a tab or swipes, and never runs under
 * prefers-reduced-motion. Images are 22–34 KB on phones, lazy-loaded.
 */
export function Dashboards() {
  const { c } = useLang();
  const d = c.dashboards;
  const n = d.items.length;
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const startX = useRef<number | null>(null);

  const reduced = useSyncExternalStore(subRM, () => window.matchMedia(RM).matches, () => false);

  // Auto-play only on screen, and never when the visitor asked for less motion.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || !inView || reduced) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % n), STEP_MS);
    return () => window.clearTimeout(t);
  }, [auto, inView, reduced, active, n]);

  const pick = useCallback((k: number) => {
    setAuto(false);
    setActive(((k % n) + n) % n);
  }, [n]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const k = (active + (e.key === "ArrowRight" ? 1 : -1) + n) % n;
    pick(k);
    tabs.current[k]?.focus();
  };

  const it = d.items[active];
  const playing = auto && inView && !reduced;

  return (
    <section id="dashboards" ref={ref} className="section dash-section">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">{d.eyebrow}</p>
          <h2 className="display section-title">
            {d.title.pre}
            <span className="grad-text">{d.title.grad}</span>
          </h2>
          <p className="section-lead">{d.lead}</p>
        </Reveal>

        <Reveal delay={80}>
          <ol className="dash-pipe" aria-label="Pipeline">
            {d.pipeline.map((p, k) => (
              <li key={p}>
                <span>{p}</span>
                {k < d.pipeline.length - 1 && (
                  <svg aria-hidden width="22" height="10" viewBox="0 0 22 10" fill="none">
                    <path d="M0 5H20M20 5L16 1M20 5L16 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                  </svg>
                )}
              </li>
            ))}
          </ol>
        </Reveal>

        {/* Not a <Reveal>: the dashboards are the point of the section, so they
            must never depend on a scroll animation firing to become visible. */}
        <div className="dash-viewer">
          <div className="dash-tabs" role="tablist" aria-label={d.title.grad} onKeyDown={onKey}>
            {d.items.map((t, k) => (
              <button
                key={t.id}
                ref={(el) => { tabs.current[k] = el; }}
                role="tab"
                id={`dash-tab-${t.id}`}
                aria-selected={k === active}
                aria-controls="dash-panel"
                tabIndex={k === active ? 0 : -1}
                className={`dash-tab${k === active ? " is-on" : ""}`}
                onClick={() => pick(k)}
              >
                <span className="dash-tab-n">D{k + 1}</span>
                <span className="dash-tab-t">{t.tab}</span>
                {k === active && playing && <i key={`p-${active}`} className="dash-prog" style={{ animationDuration: `${STEP_MS}ms` }} aria-hidden />}
              </button>
            ))}
          </div>

          <div className="dash-body" id="dash-panel" role="tabpanel" aria-labelledby={`dash-tab-${it.id}`}>
            <figure
              className="dash-stage"
              onPointerDown={(e) => { startX.current = e.clientX; }}
              onPointerUp={(e) => {
                if (startX.current === null) return;
                const dx = e.clientX - startX.current;
                startX.current = null;
                if (Math.abs(dx) > 40) pick(active + (dx < 0 ? 1 : -1));
              }}
            >
              <div className="dash-chrome" aria-hidden>
                <i /><i /><i />
                <span>LoterieDeLaPluie.twb · D{active + 1}</span>
              </div>
              <div className="dash-frame">
                {d.items.map((t, k) => (
                  // <picture>: WebP where supported, JPEG everywhere else. Eager,
                  // not lazy: five small files, and lazy loading of stacked,
                  // transparent images is where some mobile browsers fail.
                  <picture key={t.id}>
                    <source type="image/webp" srcSet={`${img(t.id, 800)} 800w, ${img(t.id, 1600)} 1600w`} sizes="(max-width: 900px) 100vw, 760px" />
                    <img
                      src={img(t.id, 800, "jpg")}
                      srcSet={`${img(t.id, 800, "jpg")} 800w, ${img(t.id, 1600, "jpg")} 1600w`}
                      sizes="(max-width: 900px) 100vw, 760px"
                      width={1600}
                      height={900}
                      loading="eager"
                      decoding="async"
                      fetchPriority={k === 0 ? "high" : "low"}
                      alt={`${t.title}. ${t.caption}`}
                      className={k === active ? "is-on" : ""}
                      aria-hidden={k !== active}
                      draggable={false}
                    />
                  </picture>
                ))}
              </div>
            </figure>

            <div className="dash-info" aria-live="polite">
              <div key={it.id} className="dash-swap">
                <p className="dash-kicker">D{active + 1} · {it.tab}</p>
                <h3 className="dash-title font-display">{it.title}</h3>
                <p className="dash-caption">{it.caption}</p>
                <p className="dash-metric">
                  <strong className="font-display grad-text">{it.metric}</strong>
                  <span>{it.metricLabel}</span>
                </p>
              </div>
              <div className="dash-links">
                <a href={img(it.id, 1600, "jpg")} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">{d.open}</a>
                <a href={REPO} target="_blank" rel="noopener noreferrer" className="dash-repo">{d.repo} →</a>
              </div>
              {auto && !reduced && <p className="dash-auto">{d.auto}</p>}
            </div>
          </div>
        </div>

        <Reveal delay={60}>
          <ul className="dash-facts">
            <li className="dash-badge"><i aria-hidden />{d.badge}</li>
            {d.facts.map((f) => (
              <li key={f.label}>
                <strong className="font-display">{f.value}</strong>
                <span>{f.label}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
