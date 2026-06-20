"use client";
import { useRef } from "react";
import TextReveal from "./TextReveal";
import gsap, { ScrollTrigger, useGSAP } from "@/libs/gsap";
import useViewTransition from "@/hooks/useViewTransition";

const ProjectPage = ({ project, nextProject }) => {
  const containerRef = useRef(null);
  const imageRef = useRef(null);

  useGSAP(
    () => {
      const sections = gsap.utils.toArray("section");

      gsap.to(imageRef.current, {
        clipPath: "inset(0 0 0% 0)",
        scale: 1,
        duration: 1.6,
        ease: "expo.out",
        delay: 0.7,
      });

      sections.forEach((section, idx) => {
        const container = section.children[0];

        gsap.to(container, {
          rotate: 0,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "top 20%",
            scrub: true,
          },
        });

        if (idx === sections.length - 1) return;

        ScrollTrigger.create({
          trigger: section,
          start: "bottom bottom",
          end: "bottom top",
          pin: true,
          pinSpacing: false,
        });
      });
    },
    { scope: containerRef },
  );

  const { navigateTo } = useViewTransition();

  const handleNext = () => {
    navigateTo(`/project/${nextProject.slug}`);
  };

  const handleBack = () => {
    navigateTo("/");
  };

  return (
    <>
      <main ref={containerRef} style={{ background: "var(--color-bg)" }}>
        {/* ── Hero Section ── */}
        <section className="h-screen w-full">
          <div
            className="sectionContainer h-full w-full flex"
            style={{
              paddingTop: "calc(var(--nav-h) + 3rem)",
              paddingBottom: "3rem",
              paddingLeft: "3rem",
              paddingRight: "3rem",
            }}
          >
            {/* Left: Number */}
            <div
              style={{
                width: "8%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-start",
              }}
            >
              <TextReveal>
                <span
                  style={{
                    fontSize: "0.75rem",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "var(--color-ink-muted)",
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  {project.number}
                </span>
              </TextReveal>
            </div>

            {/* Centre: Image */}
            <div
              style={{
                width: "32%",
                height: "85%",
                overflow: "hidden",
                borderRadius: "6px",
                border: "1px solid var(--color-border)",
              }}
            >
              <img
                ref={imageRef}
                style={{ clipPath: "inset(0 0 100% 0)" }}
                className="h-full scale-[1.7] w-full object-cover"
                src={project.coverImage}
                alt={project.title}
              />
            </div>

            {/* Right: Info */}
            <div
              style={{
                paddingLeft: "5rem",
                width: "60%",
                height: "85%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                gap: "1.25rem",
              }}
            >
              {/* Category pill */}
              <TextReveal delay="0.75">
                <span
                  style={{
                    display: "inline-block",
                    padding: "0.25rem 0.7rem",
                    border: "1px solid var(--color-accent-light)",
                    borderRadius: "9999px",
                    fontSize: "0.7rem",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "var(--color-accent)",
                    fontFamily: "var(--font-mono)",
                    background: "var(--color-accent-light)",
                  }}
                >
                  {project.category}
                </span>
              </TextReveal>

              {/* Title */}
              <TextReveal delay="0.8" ease="power4.out" splitBy="chars">
                <h1
                  style={{
                    fontSize: "clamp(3rem, 6vw, 5.5rem)",
                    lineHeight: 0.95,
                    letterSpacing: "-0.03em",
                    color: "var(--color-ink)",
                    fontFamily: "var(--font-mono)",
                    fontWeight: 400,
                  }}
                >
                  {project.title}
                </h1>
              </TextReveal>

              {/* Subtitle + Year */}
              <div style={{ display: "flex", gap: "2rem", alignItems: "baseline" }}>
                <TextReveal delay="0.85" splitBy="words">
                  <h2
                    style={{
                      fontSize: "1.4rem",
                      color: "var(--color-ink-2)",
                      fontFamily: "var(--font-mono)",
                      fontWeight: 400,
                    }}
                  >
                    {project.subtitle}
                  </h2>
                </TextReveal>
                <TextReveal delay="0.88" splitBy="chars">
                  <span
                    style={{
                      fontSize: "0.8rem",
                      letterSpacing: "0.1em",
                      color: "var(--color-ink-muted)",
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    {project.year}
                  </span>
                </TextReveal>
              </div>

              {/* Description */}
              <TextReveal delay="0.9" splitBy="lines">
                <p
                  style={{
                    fontSize: "1.05rem",
                    lineHeight: 1.65,
                    color: "var(--color-ink-2)",
                    maxWidth: "55ch",
                    fontFamily: "var(--font-sans)",
                  }}
                >
                  {project.description}
                </p>
              </TextReveal>

              {/* Meta row */}
              <div
                style={{
                  display: "flex",
                  gap: "3rem",
                  paddingTop: "0.5rem",
                  borderTop: "1px solid var(--color-border)",
                  marginTop: "0.5rem",
                }}
              >
                {[
                  { label: "Role", value: project.role },
                  ...(project.tech
                    ? [{ label: "Stack", value: project.tech.join(", ") }]
                    : []),
                ].map(({ label, value }) => (
                  <div key={label} style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                    <span
                      style={{
                        fontSize: "0.65rem",
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        color: "var(--color-ink-muted)",
                        fontFamily: "var(--font-mono)",
                      }}
                    >
                      {label}
                    </span>
                    <span
                      style={{
                        fontSize: "0.82rem",
                        color: "var(--color-ink-2)",
                        fontFamily: "var(--font-mono)",
                      }}
                    >
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Gallery Sections ── */}
        {project.gallery.map((elem, idx) => {
          return (
            <section key={idx} className="h-screen w-full">
              <div
                style={{ transformOrigin: "bottom left" }}
                className="sectionContainer rotate-[30deg] h-full w-full"
              >
                <img
                  className="h-full w-full object-cover"
                  src={elem}
                  style={{ filter: "brightness(0.96) saturate(0.9)" }}
                  alt={`${project.title} gallery ${idx + 1}`}
                />
              </div>
            </section>
          );
        })}

        {/* ── Next Project Footer ── */}
        <footer
          style={{
            height: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "2rem",
            background: "var(--color-bg-2)",
            borderTop: "1px solid var(--color-border)",
            cursor: "pointer",
            position: "relative",
          }}
          onClick={handleNext}
          onMouseEnter={(e) => {
            gsap.to(e.currentTarget, {
              background: "var(--color-accent-light)",
              duration: 0.4,
              ease: "power2.out",
            });
          }}
          onMouseLeave={(e) => {
            gsap.to(e.currentTarget, {
              background: "var(--color-bg-2)",
              duration: 0.4,
              ease: "power2.out",
            });
          }}
        >
          {/* Back to home */}
          <button
            onClick={(e) => { e.stopPropagation(); handleBack(); }}
            style={{
              position: "absolute",
              top: "2rem",
              left: "3rem",
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: "0.72rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--color-ink-muted)",
              fontFamily: "var(--font-mono)",
            }}
          >
            ← Back to Work
          </button>

          <span
            style={{
              fontSize: "0.7rem",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--color-ink-muted)",
              fontFamily: "var(--font-mono)",
            }}
          >
            Next Project
          </span>

          <h2
            style={{
              fontSize: "clamp(2.5rem, 6vw, 5rem)",
              lineHeight: 0.95,
              letterSpacing: "-0.03em",
              color: "var(--color-ink)",
              fontFamily: "var(--font-mono)",
              fontWeight: 400,
              textAlign: "center",
            }}
          >
            {nextProject.title}
          </h2>

          <span
            style={{
              fontSize: "0.72rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--color-accent)",
              fontFamily: "var(--font-mono)",
            }}
          >
            {nextProject.category} · {nextProject.year}
          </span>
        </footer>
      </main>
    </>
  );
};

export default ProjectPage;