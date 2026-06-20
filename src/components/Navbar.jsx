"use client";
import Link from "next/link";
import TextReveal from "./TextReveal";

const Navbar = () => {
  return (
    <nav
      style={{
        position: "fixed",
        zIndex: 30,
        top: 0,
        left: 0,
        width: "100%",
        height: "var(--nav-h)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 3rem",
        borderBottom: "1px solid var(--color-border)",
        background: "rgba(245, 242, 238, 0.82)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      }}
    >
      {/* Logo / Name */}
      <Link href="/" style={{ textDecoration: "none" }}>
        <TextReveal>
          <h3
            style={{
              fontSize: "1rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--color-ink)",
            }}
          >
            Niladri Santra
          </h3>
        </TextReveal>
      </Link>

      {/* Status pill */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          alignItems: "center",
          gap: "0.4rem",
          padding: "0.3rem 0.75rem",
          borderRadius: "9999px",
          border: "1px solid var(--color-border)",
          background: "var(--color-bg-2)",
        }}
      >
        <span
          style={{
            width: 7,
            height: 7,
            borderRadius: "50%",
            background: "#5cb85c",
            display: "inline-block",
            boxShadow: "0 0 0 2px #5cb85c44",
          }}
        />
        <span
          style={{
            fontSize: "0.72rem",
            letterSpacing: "0.06em",
            color: "var(--color-ink-muted)",
            fontFamily: "var(--font-mono)",
            textTransform: "uppercase",
          }}
        >
          Available for work
        </span>
      </div>

      {/* Nav links */}
      <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
        {[
          { label: "Work", href: "/" },
          { label: "About", href: "/about" },
          { label: "Contact", href: "/contact" },
        ].map(({ label, href }) => (
          <TextReveal key={label}>
            <Link
              href={href}
              style={{
                fontSize: "0.85rem",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                textDecoration: "none",
                color: "var(--color-ink-2)",
                transition: "color 0.2s ease",
                fontFamily: "var(--font-mono)",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--color-accent)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--color-ink-2)")
              }
            >
              {label}
            </Link>
          </TextReveal>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;