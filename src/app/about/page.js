"use client";
import { useRef } from "react";
import gsap, { DrawSVGPlugin, Flip, ScrollTrigger, useGSAP } from "@/libs/gsap";
import TextReveal from "@/components/TextReveal";
import AboutWaterImage from "@/components/AboutWaterImage";

gsap.registerPlugin(DrawSVGPlugin, Flip, ScrollTrigger);

/* ─────────────────────────────────────────── data ── */
const galleryImages = [
  {
    id: "eng",
    src: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=900&q=85",
    label: "Engineering",
    year: "2024",
  },
  {
    id: "des",
    src: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?w=900&q=85",
    label: "Design",
    year: "2024",
  },
  {
    id: "cre",
    src: "https://images.unsplash.com/photo-1484417894907-623942c8ee29?w=900&q=85",
    label: "Creative",
    year: "2023",
  },
  {
    id: "mot",
    src: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=900&q=85",
    label: "Motion",
    year: "2022",
  },
];

const skills = [
  { group: "Core", items: ["React", "Next.js", "TypeScript", "JavaScript ES2024"] },
  { group: "Animation", items: ["GSAP", "Framer Motion", "Three.js", "CSS Animations"] },
  { group: "Styling", items: ["Tailwind CSS", "CSS Modules", "Vanilla CSS", "PostCSS"] },
  { group: "Tooling", items: ["Figma", "Storybook", "Vite", "Webpack", "Git"] },
  { group: "Backend", items: ["Node.js", "tRPC", "PostgreSQL", "Redis", "Prisma"] },
];

/* ─────────────────────────────────────────── SVG path ── */
/* Circuit-board trace spanning full page height (viewBox 0 0 50 1000) */
const CIRCUIT_PATH =
  "M25 0 L25 50 L5 50 L5 100 L45 100 L45 150 L25 150 " +
  "L25 250 L45 250 L45 300 L5 300 L5 350 L25 350 " +
  "L25 450 L5 450 L5 500 L45 500 L45 550 L25 550 " +
  "L25 650 L45 650 L45 700 L5 700 L5 750 L25 750 " +
  "L25 870 L45 870 L45 920 L5 920 L5 1000";

/* Junction dots along the path (at horizontal bends) */
const JUNCTION_PTS = [50, 100, 150, 250, 300, 350, 450, 500, 550, 650, 700, 750, 870, 920];
const JUNCTION_X = (y) => {
  // Matches the path: left=5 at even segments, right=45 at odd
  const bends = [50, 100, 150, 250, 300, 350, 450, 500, 550, 650, 700, 750, 870, 920];
  const idx = bends.indexOf(y);
  return idx % 2 === 0 ? 5 : 45;
};

/* ─────────────────────────────────────────── component ── */
export default function Page() {
  const pageRef = useRef(null);
  const svgPathRef = useRef(null);
  const galleryRef = useRef(null);
  const bgRef = useRef(null);
  const contactBgRef = useRef(null);
  const contactSectionRef = useRef(null);

  /* ── Scroll animations ── */
  useGSAP(
    () => {
      gsap.set(svgPathRef.current, { drawSVG: "0%" });

      gsap.to(svgPathRef.current, {
        drawSVG: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: pageRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.8,
        },
      });

      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { yPercent: -10 },
          {
            yPercent: 10,
            ease: "none",
            scrollTrigger: {
              trigger: pageRef.current,
              start: "top top",
              end: "bottom bottom",
              scrub: true,
            },
          }
        );
      }

      if (contactBgRef.current && contactSectionRef.current) {
        gsap.fromTo(
          contactBgRef.current,
          { yPercent: -15 },
          {
            yPercent: 15,
            ease: "none",
            scrollTrigger: {
              trigger: contactSectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    },
    { scope: pageRef },
  );

  /* ── GSAP Flip image gallery ── */
  const handleImageClick = (id) => {
    const grid = galleryRef.current;
    if (!grid) return;

    const items = Array.from(grid.querySelectorAll(".flip-item"));
    const clicked = grid.querySelector(`[data-img-id="${id}"]`);
    if (!clicked) return;

    const alreadyFeatured = clicked.getAttribute("data-featured") === "true";

    /* Capture state BEFORE DOM changes */
    const state = Flip.getState(items, { props: "height,width" });

    /* Toggle featured attribute */
    items.forEach((el) => el.removeAttribute("data-featured"));
    if (!alreadyFeatured) clicked.setAttribute("data-featured", "true");

    /* Animate from old → new layout */
    Flip.from(state, {
      duration: 0.8,
      ease: "power3.inOut",
      absolute: true,
      nested: true,
      onEnter: (els) =>
        gsap.fromTo(els, { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 0.4 }),
      onLeave: (els) =>
        gsap.to(els, { opacity: 0, scale: 0.95, duration: 0.3 }),
    });
  };

  return (
    <>
      {/* ── scoped styles for Flip grid ── */}
      <style>{`
        .flip-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
        }
        .flip-item {
          height: 240px;
          overflow: hidden;
          cursor: pointer;
          position: relative;
          border-radius: 6px;
          border: 1px solid var(--color-border);
          will-change: transform;
          transition: border-color 0.3s ease;
        }
        .flip-item:hover {
          border-color: var(--color-accent);
        }
        .flip-item[data-featured="true"] {
          grid-column: span 2;
          height: 400px;
        }
        .flip-item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s ease;
          filter: brightness(0.92) saturate(0.85);
        }
        .flip-item:hover img {
          transform: scale(1.06);
          filter: brightness(0.98) saturate(1);
        }
        .flip-item-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(17,17,16,0.65) 0%, transparent 60%);
          opacity: 0;
          transition: opacity 0.35s ease;
          pointer-events: none;
        }
        .flip-item:hover .flip-item-overlay,
        .flip-item[data-featured="true"] .flip-item-overlay {
          opacity: 1;
        }
        .flip-item-label {
          position: absolute;
          bottom: 0.9rem;
          left: 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
          pointer-events: none;
          transform: translateY(6px);
          opacity: 0;
          transition: opacity 0.35s ease, transform 0.35s ease;
        }
        .flip-item:hover .flip-item-label,
        .flip-item[data-featured="true"] .flip-item-label {
          opacity: 1;
          transform: translateY(0);
        }
        .flip-expand-hint {
          position: absolute;
          top: 0.75rem;
          right: 0.75rem;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: rgba(245,242,238,0.9);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.7rem;
          opacity: 0;
          transition: opacity 0.3s ease;
          pointer-events: none;
          font-family: var(--font-mono);
          color: var(--color-ink);
        }
        .flip-item:hover .flip-expand-hint {
          opacity: 1;
        }
        .flip-item[data-featured="true"] .flip-expand-hint {
          opacity: 1;
        }
      `}</style>

      <main
        ref={pageRef}
        style={{
          position: "relative",
          minHeight: "100vh",
          background: "transparent",
          paddingTop: "calc(var(--nav-h) + 5rem)",
          paddingBottom: "7rem",
          paddingLeft: "calc(60px + 2.5rem)",
          paddingRight: "3rem",
        }}
      >
        {/* Full screen parallax background */}
        <div
          ref={bgRef}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "120vh",
            zIndex: 0,
            backgroundImage: 'url("/About.png")',
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.6,
            filter: "blur(8px)",
            pointerEvents: "none",
          }}
        />
        {/* ── Circuit SVG — left spine ── */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 58,
            height: "100%",
            pointerEvents: "none",
            zIndex: 2,
          }}
        >
          <svg
            viewBox="0 0 50 1000"
            preserveAspectRatio="none"
            style={{ width: "100%", height: "100%" }}
          >
            {/* Background ghost path */}
            <path
              d={CIRCUIT_PATH}
              stroke="var(--color-border)"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.5"
            />

            {/* Animated drawing path */}
            <path
              ref={svgPathRef}
              d={CIRCUIT_PATH}
              stroke="var(--color-accent)"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Junction dots */}
            {JUNCTION_PTS.map((y) => (
              <circle
                key={y}
                cx={JUNCTION_X(y)}
                cy={y / 10}  
                r="2.5"
                fill="var(--color-accent-light)"
                stroke="var(--color-accent)"
                strokeWidth="1"
              />
            ))}
          </svg>
        </div>

        {/* ══════════════════════════════════════════ */}
        {/* 01 — Identity                              */}
        {/* ══════════════════════════════════════════ */}
        <section style={{ position: "relative", zIndex: 1, marginBottom: "7rem" }}>
          <TextReveal>
            <span
              style={{
                fontSize: "0.68rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--color-ink-muted)",
                fontFamily: "var(--font-mono)",
              }}
            >
              01 / Identity
            </span>
          </TextReveal>

          <div style={{ marginTop: "1.5rem" }}>
            <TextReveal delay="0.05" splitBy="chars">
              <h1
                style={{
                  fontSize: "clamp(3.5rem, 8vw, 7rem)",
                  lineHeight: 0.9,
                  letterSpacing: "-0.04em",
                  color: "var(--color-ink)",
                  fontFamily: "var(--font-mono)",
                  fontWeight: 400,
                }}
              >
                Niladri
                <br />
                Santra
              </h1>
            </TextReveal>
          </div>

          <div
            style={{
              marginTop: "3.5rem",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "4rem",
              alignItems: "start",
            }}
          >
            {/* Bio */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>
              <TextReveal trigger="scroll" splitBy="lines">
                <p
                  style={{
                    fontSize: "1.25rem",
                    lineHeight: 1.55,
                    color: "var(--color-ink)",
                    fontFamily: "var(--font-sans)",
                  }}
                >
                  Frontend developer with a deep obsession for motion, performance,
                  and the craft of building things that feel as good as they look.
                </p>
              </TextReveal>

              <TextReveal trigger="scroll" splitBy="lines">
                <p
                  style={{
                    fontSize: "0.95rem",
                    lineHeight: 1.8,
                    color: "var(--color-ink-2)",
                    fontFamily: "var(--font-sans)",
                  }}
                >
                  I explore the boundary between design and engineering, building
                  design systems, creative WebGL experiments, and high-performance
                  production apps. Every project begins with one question:{" "}
                  <em>what would make this feel truly excellent?</em>
                </p>
              </TextReveal>

              <TextReveal trigger="scroll" splitBy="lines">
                <p
                  style={{
                    fontSize: "0.95rem",
                    lineHeight: 1.8,
                    color: "var(--color-ink-2)",
                    fontFamily: "var(--font-sans)",
                  }}
                >
                  When I&apos;m not writing code, I&apos;m breaking something with GSAP,
                  reading type specimens, or wondering why some websites feel{" "}
                  <em>alive</em>{" and others don&apos;t."}
                </p>
              </TextReveal>

              <TextReveal trigger="scroll">
                <a
                  href="mailto:santraniladri57@gmail.com"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    padding: "0.65rem 1.4rem",
                    border: "1px solid var(--color-ink)",
                    borderRadius: "9999px",
                    fontSize: "0.75rem",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    textDecoration: "none",
                    color: "var(--color-ink)",
                    fontFamily: "var(--font-mono)",
                    transition: "background 0.25s ease, color 0.25s ease",
                    marginTop: "0.5rem",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "var(--color-ink)";
                    e.currentTarget.style.color = "var(--color-bg)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.color = "var(--color-ink)";
                  }}
                >
                  Get in touch →
                </a>
              </TextReveal>
            </div>

            {/* Right: Quick facts & Image */}
            <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
              <TextReveal trigger="scroll">
                <AboutWaterImage src="/fiveman.png" />
              </TextReveal>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0",
                  borderTop: "1px solid var(--color-border)",
                }}
              >
                {[
                  { label: "Based in", value: "India" },
                  { label: "Role", value: "Frontend Developer" },
                  { label: "Focus", value: "Creative Engineering" },
                  { label: "Experience", value: "3+ Years" },
                  { label: "Status", value: "Available for work ↗" },
                ].map(({ label, value }) => (
                  <TextReveal key={label} trigger="scroll">
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "1.1rem 0",
                        borderBottom: "1px solid var(--color-border)",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "0.7rem",
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                          color: "var(--color-ink-muted)",
                          fontFamily: "var(--font-mono)",
                        }}
                      >
                        {label}
                      </span>
                      <span
                        style={{
                          fontSize: "0.85rem",
                          color: "var(--color-ink-2)",
                          fontFamily: "var(--font-mono)",
                          letterSpacing: "-0.01em",
                        }}
                      >
                        {value}
                      </span>
                    </div>
                  </TextReveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════ */}
        {/* 02 — Visuals (GSAP Flip Gallery)           */}
        {/* ══════════════════════════════════════════ */}
        <section style={{ position: "relative", zIndex: 1, marginBottom: "7rem" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              marginBottom: "1.5rem",
            }}
          >
            <TextReveal trigger="scroll">
              <span
                style={{
                  fontSize: "0.68rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "var(--color-ink-muted)",
                  fontFamily: "var(--font-mono)",
                }}
              >
                02 / Visual
              </span>
            </TextReveal>
            <TextReveal trigger="scroll">
              <span
                style={{
                  fontSize: "0.68rem",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "var(--color-ink-muted)",
                  fontFamily: "var(--font-mono)",
                }}
              >
                Click to expand ↗
              </span>
            </TextReveal>
          </div>

          {/* Flip Grid */}
          <div ref={galleryRef} className="flip-grid">
            {galleryImages.map(({ id, src, label, year }) => (
              <div
                key={id}
                className="flip-item"
                data-img-id={id}
                onClick={() => handleImageClick(id)}
              >
                <img src={src} alt={label} />
                <div className="flip-item-overlay" />
                <div className="flip-item-label">
                  <span
                    style={{
                      fontSize: "0.65rem",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "rgba(245,242,238,0.7)",
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    {year}
                  </span>
                  <span
                    style={{
                      fontSize: "0.9rem",
                      color: "#f5f2ee",
                      fontFamily: "var(--font-mono)",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {label}
                  </span>
                </div>
                <div className="flip-expand-hint">+</div>
              </div>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════════════ */}
        {/* 03 — Stack                                  */}
        {/* ══════════════════════════════════════════ */}
        <section style={{ position: "relative", zIndex: 1, marginBottom: "7rem" }}>
          <TextReveal trigger="scroll">
            <span
              style={{
                fontSize: "0.68rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--color-ink-muted)",
                fontFamily: "var(--font-mono)",
              }}
            >
              03 / Stack
            </span>
          </TextReveal>

          <div
            style={{
              marginTop: "2.5rem",
              display: "flex",
              flexDirection: "column",
              gap: "2rem",
            }}
          >
            {skills.map(({ group, items }) => (
              <div
                key={group}
                style={{
                  display: "grid",
                  gridTemplateColumns: "120px 1fr",
                  gap: "1rem",
                  alignItems: "start",
                  paddingBottom: "2rem",
                  borderBottom: "1px solid var(--color-border)",
                }}
              >
                <TextReveal trigger="scroll">
                  <span
                    style={{
                      fontSize: "0.65rem",
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "var(--color-ink-muted)",
                      fontFamily: "var(--font-mono)",
                      paddingTop: "0.4rem",
                    }}
                  >
                    {group}
                  </span>
                </TextReveal>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                  {items.map((skill) => (
                    <span
                      key={skill}
                      style={{
                        padding: "0.3rem 0.85rem",
                        border: "1px solid var(--color-border)",
                        borderRadius: "9999px",
                        fontSize: "0.78rem",
                        letterSpacing: "0.03em",
                        fontFamily: "var(--font-mono)",
                        color: "var(--color-ink-2)",
                        background: "var(--color-surface)",
                        transition: "border-color 0.2s ease, color 0.2s ease, background 0.2s ease",
                        cursor: "default",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = "var(--color-accent)";
                        e.currentTarget.style.color = "var(--color-accent)";
                        e.currentTarget.style.background = "var(--color-accent-light)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = "var(--color-border)";
                        e.currentTarget.style.color = "var(--color-ink-2)";
                        e.currentTarget.style.background = "var(--color-surface)";
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════════════ */}
        {/* 04 — Contact                               */}
        {/* ══════════════════════════════════════════ */}
        <section
          ref={contactSectionRef}
          style={{
            position: "relative",
            zIndex: 1,
            marginBottom: "5rem",
            borderRadius: "8px",
            overflow: "hidden",
            padding: "5.5rem 4rem",
            display: "flex",
            flexDirection: "column",
            gap: "2rem",
            backgroundColor: "#0d1520",
          }}
        >
          {/* Parallax background image */}
          <div
            ref={contactBgRef}
            style={{
              position: "absolute",
              top: "-20%",
              left: 0,
              width: "100%",
              height: "140%",
              backgroundImage: 'url("/About.png")',
              backgroundSize: "cover",
              backgroundPosition: "center",
              zIndex: 0,
              opacity: 0.8,
            }}
          />

          {/* Contrast tint overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(9, 16, 26, 0.4)",
              zIndex: 1,
            }}
          />

          {/* Content layer */}
          <div style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", gap: "2rem" }}>
            <TextReveal trigger="scroll">
              <span
                style={{
                  fontSize: "0.68rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "rgba(245, 242, 238, 0.75)",
                  fontFamily: "var(--font-mono)",
                }}
              >
                04 / Contact
              </span>
            </TextReveal>

            <div>
              <TextReveal trigger="scroll" splitBy="chars">
                <h2
                  style={{
                    fontSize: "clamp(2rem, 5vw, 4rem)",
                    lineHeight: 1,
                    letterSpacing: "-0.03em",
                    color: "#f5f2ee",
                    fontFamily: "var(--font-mono)",
                    fontWeight: 400,
                    maxWidth: "18ch",
                  }}
                >
                  Let&apos;s build something excellent together.
                </h2>
              </TextReveal>

              <div
                style={{
                  marginTop: "2.5rem",
                  display: "flex",
                  gap: "1rem",
                  flexWrap: "wrap",
                }}
              >
                {[
                  { label: "Email",    href: "mailto:santraniladri57@gmail.com" },
                  { label: "GitHub",   href: "https://github.com/Niladri035" },
                  { label: "LinkedIn", href: "https://www.linkedin.com/in/niladri-santra-aa025a236/" },
                  { label: "LeetCode", href: "https://leetcode.com/u/Niladri_Santra_03/" },
                ].map(({ label, href }) => (
                  <TextReveal key={label} trigger="scroll">
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-block",
                        padding: "0.6rem 1.2rem",
                        border: "1px solid rgba(245, 242, 238, 0.35)",
                        borderRadius: "9999px",
                        fontSize: "0.75rem",
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        textDecoration: "none",
                        color: "#f5f2ee",
                        fontFamily: "var(--font-mono)",
                        transition: "border-color 0.25s ease, color 0.25s ease, background 0.25s ease",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = "#f5f2ee";
                        e.currentTarget.style.color = "#09101a";
                        e.currentTarget.style.background = "#f5f2ee";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = "rgba(245, 242, 238, 0.35)";
                        e.currentTarget.style.color = "#f5f2ee";
                        e.currentTarget.style.background = "transparent";
                      }}
                    >
                      {label} ↗
                    </a>
                  </TextReveal>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}