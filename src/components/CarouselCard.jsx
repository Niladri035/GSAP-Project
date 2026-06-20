import gsap from "@/libs/gsap";
import TextReveal from "./TextReveal";
import { useRef } from "react";
import useViewTransition from "@/hooks/useViewTransition";

const CARD_W = 380;
const CARD_H = 500;
const SCALE = 1.35;

const CarouselCard = ({ project, onHoverStart, onHoverEnd }) => {
  const cardRef = useRef(null);
  const imgRef = useRef(null);
  const overlayRef = useRef(null);
  const numberRef = useRef(null);
  const titleRef = useRef(null);
  const tagRef = useRef(null);

  const onEnter = () => {
    onHoverStart?.();

    gsap.to(cardRef.current, {
      width: CARD_W * SCALE,
      height: CARD_H * SCALE,
      duration: 0.4,
      ease: "power3.out",
    });

    gsap.to(imgRef.current, {
      scale: 1,
      duration: 0.42,
      ease: "power3.out",
    });

    gsap.to(overlayRef.current, {
      opacity: 0.18,
      duration: 0.3,
      ease: "power2.out",
    });

    numberRef.current?.play();
    titleRef.current?.play();
    tagRef.current?.play();
  };

  const onLeave = () => {
    onHoverEnd?.();

    gsap.to(cardRef.current, {
      width: CARD_W,
      height: CARD_H,
      duration: 0.17,
      ease: "power3.out",
    });

    gsap.to(imgRef.current, {
      scale: 1.6,
      duration: 0.19,
      ease: "power3.out",
    });

    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.3,
      ease: "power2.out",
    });

    numberRef.current?.reverse();
    titleRef.current?.reverse();
    tagRef.current?.reverse();
  };

  const { navigateTo } = useViewTransition();

  const handleClick = () => {
    navigateTo(`/project/${project.slug}`);
  };

  return (
    <div
      ref={cardRef}
      onClick={handleClick}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      style={{
        width: CARD_W,
        height: CARD_H,
        flexShrink: 0,
        overflow: "visible",
        cursor: "pointer",
        position: "relative",
      }}
    >
      {/* Title Panel — above card */}
      <div
        style={{ bottom: "calc(100% + 1.2rem)" }}
        className="titlePanel absolute left-0 pointer-events-none flex flex-col gap-[0.5rem]"
      >
        <TextReveal
          ref={numberRef}
          duration="0.25"
          trigger="manual"
          splitBy="chars"
        >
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

        <TextReveal
          ref={titleRef}
          duration="0.25"
          trigger="manual"
          splitBy="words"
        >
          <h3
            style={{
              fontSize: "1.15rem",
              color: "var(--color-ink)",
              fontFamily: "var(--font-mono)",
            }}
          >
            {project.title}
          </h3>
        </TextReveal>

        <TextReveal
          ref={tagRef}
          duration="0.22"
          trigger="manual"
          splitBy="words"
        >
          <span
            style={{
              fontSize: "0.72rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--color-accent)",
              fontFamily: "var(--font-mono)",
            }}
          >
            {project.category}
          </span>
        </TextReveal>
      </div>

      {/* Image */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          borderRadius: "4px",
          border: "1px solid var(--color-border)",
        }}
      >
        <img
          style={{ transformOrigin: "center center", userSelect: "none" }}
          className="h-full scale-[1.6] w-full object-cover"
          ref={imgRef}
          src={project.coverImage}
          alt={project.title}
        />

        {/* Subtle warm overlay on hover */}
        <div
          ref={overlayRef}
          style={{
            position: "absolute",
            inset: 0,
            background: "var(--color-accent)",
            opacity: 0,
            pointerEvents: "none",
          }}
        />
      </div>

      {/* Year badge — bottom right */}
      <div
        style={{
          position: "absolute",
          bottom: "0.75rem",
          right: "0.75rem",
          padding: "0.2rem 0.55rem",
          borderRadius: "9999px",
          background: "rgba(245,242,238,0.88)",
          backdropFilter: "blur(6px)",
          fontSize: "0.68rem",
          letterSpacing: "0.08em",
          fontFamily: "var(--font-mono)",
          color: "var(--color-ink-2)",
          pointerEvents: "none",
          zIndex: 2,
        }}
      >
        {project.year}
      </div>
    </div>
  );
};

export default CarouselCard;