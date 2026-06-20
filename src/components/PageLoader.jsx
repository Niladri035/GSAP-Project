"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/* ─────────────────────────────────────────────
   PageLoader — 4-phase intro sequence
   Phase 1 : नमस्ते  (Namaste in Hindi)
   Phase 2 : Niladri Santra / Creative Full-stack Developer
   Phase 3 : Progress bar  "Created with love & patience"
   Phase 4 : Welcome to My Portfolio  → loader exits
───────────────────────────────────────────── */
export default function PageLoader({ onDone }) {
  const rootRef   = useRef(null);
  const phase1Ref = useRef(null);
  const phase2Ref = useRef(null);
  const phase3Ref = useRef(null);
  const phase4Ref = useRef(null);
  const [progressWidth, setProgressWidth] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    /* ── PHASE 1 : नमस्ते ── */
    tl
      .fromTo(phase1Ref.current,
        { opacity: 0, y: 30, filter: "blur(12px)" },
        { opacity: 1, y: 0,  filter: "blur(0px)", duration: 1.0 }
      )
      // gentle pulse
      .to(phase1Ref.current, { scale: 1.04, duration: 0.6, ease: "sine.inOut", yoyo: true, repeat: 1 }, "+=0.5")
      // fade out phase 1
      .to(phase1Ref.current, { opacity: 0, y: -20, duration: 0.55, ease: "power2.in" }, "+=0.3")

    /* ── PHASE 2 : Niladri Santra ── */
      .fromTo(phase2Ref.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.15 }, "-=0.1"
      )
      .fromTo(".ld-name-char",
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.042, duration: 0.75, ease: "power4.out" }
      )
      .fromTo(".ld-role",
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 }, "-=0.2"
      )
      .to({}, { duration: 0.9 })
      .to(phase2Ref.current, { opacity: 0, y: -20, duration: 0.5, ease: "power2.in" })

    /* ── PHASE 3 : loader bar + "Created with love" ── */
      .fromTo(phase3Ref.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.4 }, "-=0.1"
      )
      .fromTo(".ld-caption",
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 }
      )
      .fromTo(".ld-bar-track",
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 0.5, ease: "power2.out", transformOrigin: "left center" }
      )
      // fill the progress bar
      .to({}, {
        duration: 2.0,
        ease: "power1.inOut",
        onUpdate: function () {
          setProgressWidth(Math.round(this.progress() * 100));
        },
      })
      .to({}, { duration: 0.3 })
      .to(phase3Ref.current, { opacity: 0, y: -20, duration: 0.5, ease: "power2.in" })

    /* ── PHASE 4 : Welcome to My Portfolio ── */
      .fromTo(phase4Ref.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3 }, "-=0.1"
      )
      .fromTo(".ld-welcome-line",
        { y: 45, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.14, duration: 0.85, ease: "power4.out" }
      )
      .to({}, { duration: 1.0 })

    /* ── EXIT — whole loader slides up ── */
      .to(rootRef.current, {
        yPercent: -100,
        duration: 0.85,
        ease: "power4.inOut",
        onComplete: () => {
          document.body.style.overflow = "";
          setDone(true);
          if (onDone) onDone();
        },
      });

    return () => {
      tl.kill();
      document.body.style.overflow = "";
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 99999,
        backgroundColor: "#111110",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* ══════════════════════════════════════════════
          PHASE 1 — नमस्ते
      ══════════════════════════════════════════════ */}
      <div
        ref={phase1Ref}
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "1rem",
          opacity: 0,
        }}
      >
        {/* Glow blob */}
        <div style={{
          position: "absolute",
          width: 360,
          height: 360,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(181,144,74,0.22) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        <span style={{
          fontSize: "clamp(4rem, 14vw, 11rem)",
          fontFamily: "var(--font-devanagari, 'Noto Sans Devanagari', serif)",
          color: "#f5f2ee",
          fontWeight: 700,
          letterSpacing: "-0.02em",
          lineHeight: 1,
          position: "relative",
        }}>
          नमस्ते
        </span>

        <span style={{
          fontSize: "clamp(0.7rem, 1.5vw, 1rem)",
          letterSpacing: "0.35em",
          textTransform: "uppercase",
          color: "#b5904a",
          fontFamily: "var(--font-mono, monospace)",
          fontWeight: 400,
          marginTop: "0.4rem",
        }}>
          Namaste
        </span>
      </div>

      {/* ══════════════════════════════════════════════
          PHASE 2 — Niladri Santra
      ══════════════════════════════════════════════ */}
      <div
        ref={phase2Ref}
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "1.5rem",
          opacity: 0,
          textAlign: "center",
          padding: "0 2rem",
        }}
      >
        {/* Name char by char */}
        <div style={{ overflow: "hidden", lineHeight: 1 }}>
          {"Niladri Santra".split("").map((ch, i) => (
            <span
              key={i}
              className="ld-name-char"
              style={{
                display: "inline-block",
                fontSize: "clamp(3rem, 10vw, 9rem)",
                fontFamily: "var(--font-mono, monospace)",
                color: "#f5f2ee",
                letterSpacing: "-0.04em",
                fontWeight: 400,
                width: ch === " " ? "0.35em" : undefined,
              }}
            >
              {ch}
            </span>
          ))}
        </div>

        {/* Role */}
        <div className="ld-role">
          <span style={{
            display: "block",
            fontSize: "clamp(0.75rem, 1.8vw, 1.1rem)",
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "#b5904a",
            fontFamily: "var(--font-mono, monospace)",
          }}>
            Creative Full-Stack Developer
          </span>
        </div>

        {/* Divider */}
        <div style={{
          width: "clamp(60px, 10vw, 120px)",
          height: "1px",
          background: "rgba(245,242,238,0.18)",
          marginTop: "0.4rem",
        }} />
      </div>

      {/* ══════════════════════════════════════════════
          PHASE 3 — Progress bar
      ══════════════════════════════════════════════ */}
      <div
        ref={phase3Ref}
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "2.5rem",
          opacity: 0,
          padding: "0 2rem",
        }}
      >
        {/* Caption */}
        <div className="ld-caption" style={{ textAlign: "center" }}>
          <span style={{
            display: "block",
            fontSize: "clamp(0.65rem, 1.4vw, 0.88rem)",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "rgba(245,242,238,0.4)",
            fontFamily: "var(--font-mono, monospace)",
            marginBottom: "0.6rem",
          }}>
            Created with
          </span>
          <span style={{
            display: "block",
            fontSize: "clamp(1.8rem, 5vw, 4rem)",
            fontFamily: "var(--font-mono, monospace)",
            color: "#f5f2ee",
            letterSpacing: "-0.04em",
            fontWeight: 400,
            lineHeight: 1,
          }}>
            Love &amp; Patience
          </span>
        </div>

        {/* Bar */}
        <div style={{ width: "min(480px, 80vw)", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <div
            className="ld-bar-track"
            style={{
              width: "100%",
              height: "2px",
              background: "rgba(245,242,238,0.1)",
              borderRadius: "99px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${progressWidth}%`,
                background: "linear-gradient(90deg, #b5904a, #e8d9b8)",
                borderRadius: "99px",
                transition: "width 0.08s linear",
                boxShadow: "0 0 10px rgba(181,144,74,0.55)",
              }}
            />
          </div>

          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{
              fontSize: "0.6rem",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "rgba(245,242,238,0.28)",
              fontFamily: "var(--font-mono, monospace)",
            }}>
              Loading
            </span>
            <span style={{
              fontSize: "0.75rem",
              letterSpacing: "0.08em",
              color: "#b5904a",
              fontFamily: "var(--font-mono, monospace)",
            }}>
              {progressWidth}%
            </span>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════
          PHASE 4 — Welcome to My Portfolio
      ══════════════════════════════════════════════ */}
      <div
        ref={phase4Ref}
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "1rem",
          opacity: 0,
          textAlign: "center",
          padding: "0 2rem",
        }}
      >
        {/* Glow */}
        <div style={{
          position: "absolute",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(181,144,74,0.15) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        <div className="ld-welcome-line" style={{ overflow: "hidden" }}>
          <span style={{
            display: "block",
            fontSize: "clamp(0.65rem, 1.4vw, 0.85rem)",
            letterSpacing: "0.35em",
            textTransform: "uppercase",
            color: "#b5904a",
            fontFamily: "var(--font-mono, monospace)",
          }}>
            Welcome to
          </span>
        </div>

        <div className="ld-welcome-line" style={{ overflow: "hidden" }}>
          <span style={{
            display: "block",
            fontSize: "clamp(2.5rem, 8vw, 7rem)",
            fontFamily: "var(--font-mono, monospace)",
            color: "#f5f2ee",
            letterSpacing: "-0.04em",
            fontWeight: 400,
            lineHeight: 1,
          }}>
            My Portfolio
          </span>
        </div>

        <div className="ld-welcome-line" style={{ overflow: "hidden", marginTop: "0.5rem" }}>
          <span style={{
            display: "block",
            fontSize: "clamp(0.65rem, 1.3vw, 0.8rem)",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "rgba(245,242,238,0.28)",
            fontFamily: "var(--font-mono, monospace)",
          }}>
            — Niladri Santra —
          </span>
        </div>
      </div>
    </div>
  );
}
