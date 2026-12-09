"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/components/providers/LangProvider";
import { IDENTITY } from "@/lib/identity";
import { CV_URL } from "@/lib/content";

/**
 * Phone-only contact dock (CSS shows it under 900px). The page is ~16 screens
 * tall on a phone and Contact is the last one, so the four things a recruiter
 * actually wants stay one thumb-tap away.
 *
 * It appears once the hero's own buttons have scrolled off (no duplicate
 * CTAs on screen) and steps aside over the Contact section, which carries the
 * same links. While hidden it is `inert`: no focus, no taps, not announced.
 */
export function ActionDock() {
  const { c } = useLang();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const cta = document.querySelector(".hero-cta");
    const contact = document.getElementById("contact");
    if (!cta) return;
    let pastHero = false;
    let atContact = false;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === cta) pastHero = !e.isIntersecting && e.boundingClientRect.top < 0;
        if (e.target === contact) atContact = e.isIntersecting;
      }
      setShow(pastHero && !atContact);
    });
    io.observe(cta);
    if (contact) io.observe(contact);
    return () => io.disconnect();
  }, []);

  return (
    <nav className="action-dock" data-show={show} aria-label={c.dock.label} inert={!show}>
      <a href={CV_URL} download className="dock-cv">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
          <path d="M8 2.5v8M8 10.5l-3.2-3.2M8 10.5l3.2-3.2M3 13.5h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {c.dock.cv}
      </a>
      <a href={IDENTITY.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
        </svg>
      </a>
      <a href={IDENTITY.socials.email} aria-label={c.dock.email}>
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden>
          <rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
      <a href={IDENTITY.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.1.9 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3" />
        </svg>
      </a>
    </nav>
  );
}
