"use client";

import InfiniteCarousel from "@/components/InfiniteCarousel";
import TextReveal from "@/components/TextReveal";
import WaterBackground from "@/components/WaterBackground";
import { projects } from "@/data/project";

export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "transparent",
      }}
    >
      <WaterBackground src="/imageof home.png" position="fixed" zIndex={0} />

      {/* ── Hero ── */}
      <section
        style={{
          position: "relative",
          zIndex: 1,
          overflow: "hidden",
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          paddingLeft: "3rem",
          paddingRight: "3rem",
          paddingTop: "calc(var(--nav-h) + 3.5rem)",
        }}
      >
        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            flexDirection: "column",
            gap: "1.5rem",
            pointerEvents: "none",
          }}
        >
          {/* Eyebrow */}
          <TextReveal>
            <span
              style={{
                fontSize: "0.75rem",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "var(--color-ink-muted)",
                fontFamily: "var(--font-mono)",
              }}
            >
              Frontend Developer / Selected Works
            </span>
          </TextReveal>

          {/* Headline */}
          <TextReveal delay="0.05" splitBy="chars">
            <h1
              style={{
                fontSize: "clamp(3.5rem, 8vw, 7.5rem)",
                lineHeight: 0.95,
                letterSpacing: "-0.04em",
                color: "var(--color-ink)",
                fontFamily: "var(--font-mono)",
                fontWeight: 400,
              }}
            >
              Niladri Santra
            </h1>
          </TextReveal>

          {/* Sub-line */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "2.5rem",
              flexWrap: "wrap",
            }}
          >
            <TextReveal delay="0.2" splitBy="words">
              <p
                style={{
                  fontSize: "1rem",
                  color: "var(--color-ink-2)",
                  maxWidth: "40ch",
                  lineHeight: 1.6,
                  fontFamily: "var(--font-sans)",
                }}
              >
                I build fast, beautiful, and thoughtfully animated web experiences
                from design systems to creative experiments.
              </p>
            </TextReveal>

            {/* Divider rule */}
            <div
              style={{
                width: 1,
                height: "3rem",
                background: "var(--color-border)",
                flexShrink: 0,
              }}
            />

            <TextReveal delay="0.25">
              <span
                style={{
                  fontSize: "0.75rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--color-accent)",
                  fontFamily: "var(--font-mono)",
                }}
              >
                {projects.length} Projects
              </span>
            </TextReveal>
          </div>
        </div>
      </section>

      {/* ── Carousel ── */}
      <section style={{ position: "relative", zIndex: 1, overflow: "hidden" }}>
        <InfiniteCarousel projects={projects} />
      </section>

      {/* ── Footer strip ── */}
      <footer
        style={{
          position: "relative",
          zIndex: 1,
          marginTop: "auto",
          padding: "1.5rem 3rem",
          borderTop: "1px solid var(--color-border)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span
          style={{
            fontSize: "0.72rem",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "var(--color-ink-muted)",
            fontFamily: "var(--font-mono)",
          }}
        >
          © 2024 Niladri Santra
        </span>
        <span
          style={{
            fontSize: "0.72rem",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "var(--color-ink-muted)",
            fontFamily: "var(--font-mono)",
          }}
        >
          Built with Next.js & GSAP
        </span>
      </footer>
    </main>
  );
}