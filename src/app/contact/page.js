"use client";
import { useRef, useEffect, useState, useCallback } from "react";
import gsap, { useGSAP } from "@/libs/gsap";
import TextReveal from "@/components/TextReveal";
import Link from "next/link";

/* ──────────────────────────────────── contact links ── */
const contacts = [
  { num: "01", type: "Gmail",    value: "santraniladri57@gmail.com",                          href: "mailto:santraniladri57@gmail.com" },
  { num: "02", type: "GitHub",   value: "github.com/Niladri035",                               href: "https://github.com/Niladri035" },
  { num: "03", type: "LinkedIn", value: "niladri-santra-aa025a236",                            href: "https://www.linkedin.com/in/niladri-santra-aa025a236/" },
  { num: "04", type: "LeetCode", value: "leetcode.com/u/Niladri_Santra_03",                    href: "https://leetcode.com/u/Niladri_Santra_03/" },
];

/* ──────────────────────────────────── component ── */
export default function ContactPage() {
  const pageRef    = useRef(null);
  const magnetRef  = useRef(null);
  const cursorRef  = useRef(null);
  const heroRef    = useRef(null);
  const imgRef     = useRef(null);
  const [istTime, setIstTime] = useState("");

  /* live IST clock */
  useEffect(() => {
    const tick = () =>
      setIstTime(
        new Date().toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        })
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  /* custom cursor dot */
  useEffect(() => {
    const dot = cursorRef.current;
    if (!dot) return;
    const move = (e) => {
      gsap.to(dot, { x: e.clientX, y: e.clientY, duration: 0.15, ease: "none" });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  /* magnetic button */
  const handleMagnetMove = useCallback((e) => {
    const el = magnetRef.current;
    if (!el) return;
    const parent = e.currentTarget.getBoundingClientRect();
    const cx = parent.left + parent.width / 2;
    const cy = parent.top  + parent.height / 2;
    gsap.to(el, {
      x: (e.clientX - cx) * 0.45,
      y: (e.clientY - cy) * 0.45,
      duration: 0.35,
      ease: "power2.out",
    });
  }, []);

  const handleMagnetLeave = useCallback(() => {
    gsap.to(magnetRef.current, {
      x: 0, y: 0,
      duration: 0.7,
      ease: "elastic.out(1, 0.45)",
    });
  }, []);

  /* scroll entrance for contact rows */
  useGSAP(() => {
    const rows = gsap.utils.toArray(".contact-row");
    rows.forEach((row, i) => {
      gsap.fromTo(
        row,
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          delay: i * 0.08,
          scrollTrigger: {
            trigger: row,
            start: "top 85%",
            once: true,
          },
        }
      );
    });
  }, { scope: pageRef });

  /* ── hero image parallax stretch on scroll ── */
  useGSAP(() => {
    const hero = heroRef.current;
    const img  = imgRef.current;
    if (!hero || !img) return;

    // Entry animation — image scales from 1.15 → 1.0
    gsap.fromTo(img,
      { scale: 1.18, filter: "blur(8px)" },
      { scale: 1.0,  filter: "blur(0px)", duration: 1.6, ease: "power3.out", delay: 0.1 }
    );

    // Parallax scroll stretch — as you scroll down, image grows
    gsap.to(img, {
      scale: 1.25,
      yPercent: 15,
      ease: "none",
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: 1.2,
      },
    });

    // Headline chars reveal
    gsap.fromTo(".contact-hero-char",
      { y: 100, opacity: 0 },
      {
        y: 0, opacity: 1,
        stagger: 0.04,
        duration: 1.1,
        ease: "power4.out",
        delay: 0.5,
      }
    );

    // Top-bar fade in
    gsap.fromTo(".contact-hero-topbar",
      { y: -20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.3 }
    );

    // Bottom-bar fade in
    gsap.fromTo(".contact-hero-bottombar",
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.7 }
    );
  }, { scope: pageRef });

  return (
    <>
      {/* ── global styles scoped to this page ── */}
      <style>{`
        /* custom cursor */
        .contact-cursor {
          position: fixed;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: var(--color-accent);
          pointer-events: none;
          z-index: 9999;
          transform: translate(-50%, -50%);
          mix-blend-mode: multiply;
          transition: width 0.2s ease, height 0.2s ease;
        }
        body:has(.contact-page) .contact-cursor { display: block; }

        /* ── contact hero ── */
        .contact-hero {
          position: relative;
          height: 100vh;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .contact-hero-bg {
          position: absolute;
          inset: 0;
          z-index: 0;
        }
        .contact-hero-bg img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          transform-origin: center center;
          will-change: transform, filter;
          display: block;
        }
        /* Dark gradient overlay for text readability */
        .contact-hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(0,0,0,0.52) 0%,
            rgba(0,0,0,0.18) 40%,
            rgba(0,0,0,0.25) 65%,
            rgba(0,0,0,0.72) 100%
          );
          z-index: 1;
        }
        .contact-hero-content {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: 100%;
          padding: calc(var(--nav-h) + 2rem) 3rem 3rem;
        }

        /* overflow clip for headline char animation */
        .contact-headline-wrap {
          overflow: hidden;
          display: inline-block;
        }
        .contact-hero-char {
          display: inline-block;
          will-change: transform, opacity;
        }

        /* contact rows */
        .contact-row {
          display: flex;
          align-items: center;
          gap: 0;
          padding: 1.8rem 3rem;
          border-bottom: 1px solid var(--color-border);
          text-decoration: none;
          color: var(--color-ink);
          transition: background 0.35s ease, color 0.35s ease, padding-left 0.35s ease;
          position: relative;
          overflow: hidden;
        }
        .contact-row::before {
          content: "";
          position: absolute;
          inset: 0;
          background: var(--color-ink);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.4s cubic-bezier(0.76, 0, 0.24, 1);
          z-index: 0;
        }
        .contact-row:hover::before { transform: scaleX(1); }
        .contact-row:hover { color: var(--color-bg); padding-left: 3.8rem; }
        .contact-row > * { position: relative; z-index: 1; }

        .cr-num {
          font-size: 0.65rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          font-family: var(--font-mono);
          opacity: 0.45;
          width: 3rem;
          flex-shrink: 0;
        }
        .cr-type {
          font-size: 0.72rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          font-family: var(--font-mono);
          width: 7rem;
          flex-shrink: 0;
        }
        .cr-value {
          font-size: clamp(1.1rem, 2.5vw, 1.8rem);
          font-family: var(--font-mono);
          letter-spacing: -0.02em;
          flex: 1;
        }
        .cr-arrow {
          font-size: 1.4rem;
          opacity: 0;
          transform: translateX(-10px);
          transition: opacity 0.3s ease, transform 0.3s ease;
          flex-shrink: 0;
        }
        .contact-row:hover .cr-arrow {
          opacity: 1;
          transform: translateX(0);
        }

        /* magnetic zone */
        .magnet-zone {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 70px 80px;
          cursor: none;
        }
        .magnet-btn {
          width: 180px;
          height: 180px;
          border-radius: 50%;
          background: var(--color-ink);
          color: var(--color-bg);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          gap: 0.3rem;
          text-decoration: none;
          font-family: var(--font-mono);
          font-size: 0.72rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          border: none;
          cursor: none;
          will-change: transform;
          transition: background 0.3s ease;
        }
        .magnet-btn:hover { background: var(--color-accent); }
        .magnet-btn-arrow {
          font-size: 1.5rem;
          font-family: var(--font-sans);
          letter-spacing: 0;
          transition: transform 0.3s ease;
        }
        .magnet-btn:hover .magnet-btn-arrow { transform: translate(4px, -4px); }

        /* scroll indicator bounce */
        @keyframes bounce-y {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(8px); }
        }
        .scroll-indicator { animation: bounce-y 1.8s ease-in-out infinite; }

        /* status dot pulse */
        @keyframes pulse-ring {
          0%   { box-shadow: 0 0 0 0 rgba(92,184,92,0.5); }
          70%  { box-shadow: 0 0 0 8px rgba(92,184,92,0); }
          100% { box-shadow: 0 0 0 0 rgba(92,184,92,0); }
        }
        .status-dot { animation: pulse-ring 2s ease-out infinite; }
      `}</style>

      {/* Custom cursor dot */}
      <div ref={cursorRef} className="contact-cursor" />

      <main ref={pageRef} className="contact-page" style={{ background: "var(--color-bg)", minHeight: "100vh" }}>

        {/* ══════════════════════════════════════════════ */}
        {/*  HERO — full viewport with Contact.png bg     */}
        {/* ══════════════════════════════════════════════ */}
        <section ref={heroRef} className="contact-hero">

          {/* Background image (stretches on scroll) */}
          <div className="contact-hero-bg">
            <img ref={imgRef} src="/Contact.png" alt="Contact background" />
          </div>

          {/* Gradient overlay */}
          <div className="contact-hero-overlay" />

          {/* Content layer */}
          <div className="contact-hero-content">

            {/* Top row */}
            <div className="contact-hero-topbar" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <span style={{ fontSize: "0.68rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(255,255,255,0.65)", fontFamily: "var(--font-mono)" }}>
                04 / Contact
              </span>

              {/* Live IST clock */}
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: "0.62rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-mono)", marginBottom: "0.25rem" }}>
                  Kolkata, India / IST
                </div>
                <div style={{ fontSize: "1.1rem", fontFamily: "var(--font-mono)", letterSpacing: "-0.02em", color: "rgba(255,255,255,0.9)", minWidth: "7ch" }}>
                  {istTime || "--:--:--"}
                </div>
              </div>
            </div>

            {/* Giant headline — char-by-char reveal */}
            <div style={{ textAlign: "center" }}>
              {["LET'S", "TALK."].map((word, wi) => (
                <div key={wi} className="contact-headline-wrap" style={{ display: "block" }}>
                  {word.split("").map((ch, ci) => (
                    <span
                      key={ci}
                      className="contact-hero-char"
                      style={{
                        fontSize: "clamp(5rem, 17vw, 16rem)",
                        lineHeight: 0.88,
                        letterSpacing: "-0.05em",
                        color: wi === 0 ? "rgba(255,255,255,0.95)" : "transparent",
                        fontFamily: "var(--font-mono)",
                        fontWeight: 400,
                        WebkitTextStroke: wi === 1 ? "2px rgba(255,255,255,0.85)" : undefined,
                      }}
                    >
                      {ch === " " ? "\u00A0" : ch}
                    </span>
                  ))}
                </div>
              ))}
            </div>

            {/* Bottom row */}
            <div className="contact-hero-bottombar" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
              {/* Availability pill */}
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.5rem 1rem", border: "1px solid rgba(255,255,255,0.25)", borderRadius: "9999px", background: "rgba(255,255,255,0.12)", backdropFilter: "blur(8px)" }}>
                <span className="status-dot" style={{ width: 8, height: 8, borderRadius: "50%", background: "#5cb85c", display: "inline-block", flexShrink: 0 }} />
                <span style={{ fontSize: "0.7rem", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.85)" }}>
                  Available for new projects
                </span>
              </div>

              {/* Scroll indicator */}
              <div className="scroll-indicator" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.4rem" }}>
                <span style={{ fontSize: "0.62rem", letterSpacing: "0.12em", textTransform: "uppercase", fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.6)" }}>
                  Scroll
                </span>
                <span style={{ fontSize: "1rem", color: "rgba(255,255,255,0.6)" }}>↓</span>
              </div>
            </div>

          </div>
        </section>

        {/* ══════════════════════════════════════════════ */}
        {/*  CONTACT ROWS                                  */}
        {/* ══════════════════════════════════════════════ */}
        <section style={{ borderTop: "1px solid var(--color-border)" }}>
          {contacts.map(({ num, type, value, href }) => (
            <a
              key={num}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="contact-row"
            >
              <span className="cr-num">{num}</span>
              <span className="cr-type">{type}</span>
              <span className="cr-value">{value}</span>
              <span className="cr-arrow">→</span>
            </a>
          ))}
        </section>

        {/* ══════════════════════════════════════════════ */}
        {/*  MAGNETIC BUTTON + INFO                        */}
        {/* ══════════════════════════════════════════════ */}
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            borderTop: "1px solid var(--color-border)",
          }}
        >
          {/* Magnetic button column */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRight: "1px solid var(--color-border)",
              minHeight: "420px",
            }}
          >
            <div
              className="magnet-zone"
              onMouseMove={handleMagnetMove}
              onMouseLeave={handleMagnetLeave}
            >
              <a
                ref={magnetRef}
                href="mailto:santraniladri57@gmail.com"
                className="magnet-btn"
              >
                <span>Say Hello</span>
                <span className="magnet-btn-arrow">↗</span>
              </a>
            </div>
          </div>

          {/* Info column */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "4rem 3.5rem",
              gap: "3rem",
            }}
          >
            {[
              { label: "Location",   value: "Saidpur, Hooghly, 712415, West Bengal, India" },
              { label: "Timezone",   value: `IST (UTC+5:30) ${istTime || ""}` },
              { label: "Response",   value: "Within 24 hours" },
              { label: "Open to",    value: "Freelance, Full-time, Collabs" },
              { label: "Currently",  value: "Building with GSAP & Next.js" },
            ].map(({ label, value }) => (
              <div key={label} style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                <span style={{ fontSize: "0.62rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--color-ink-muted)", fontFamily: "var(--font-mono)" }}>
                  {label}
                </span>
                <span style={{ fontSize: "0.95rem", color: "var(--color-ink-2)", fontFamily: "var(--font-mono)", letterSpacing: "-0.01em" }}>
                  {value}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════════════════ */}
        {/*  FOOTER STRIP                                  */}
        {/* ══════════════════════════════════════════════ */}
        <footer
          style={{
            padding: "1.5rem 3rem",
            borderTop: "1px solid var(--color-border)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontSize: "0.7rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--color-ink-muted)", fontFamily: "var(--font-mono)" }}>
            © 2024 Niladri Santra
          </span>
          <Link
            href="/"
            style={{ fontSize: "0.7rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--color-ink-muted)", fontFamily: "var(--font-mono)", textDecoration: "none", transition: "color 0.2s ease" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-accent)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-ink-muted)")}
          >
            ← Back to Work
          </Link>
        </footer>
      </main>
    </>
  );
}
