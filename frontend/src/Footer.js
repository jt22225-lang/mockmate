import React from "react";

const font = "'Palatino Linotype', Palatino, 'Book Antiqua', Georgia, serif";
const sans = "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";

// ── Link component with hover effect ─────────────────────────────────────────
function FooterLink({ href, children, onClick }) {
  const [hovered, setHovered] = React.useState(false);
  return (
    <a
      href={href || "#"}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "block",
        color: hovered ? "#ffffff" : "#9ca3b0",
        fontSize: "13px",
        textDecoration: "none",
        lineHeight: 1,
        marginBottom: "12px",
        fontFamily: sans,
        transition: "color 0.15s ease",
      }}
    >
      {children}
    </a>
  );
}

// ── Column heading ────────────────────────────────────────────────────────────
function ColHeading({ children }) {
  return (
    <div style={{
      fontSize: "10px",
      fontWeight: "700",
      letterSpacing: "2px",
      textTransform: "uppercase",
      color: "#ffffff",
      fontFamily: sans,
      marginBottom: "18px",
    }}>
      {children}
    </div>
  );
}

// ── Main Footer ───────────────────────────────────────────────────────────────
export default function Footer() {
  // Hash navigation helper
  const goTo = (hash) => (e) => {
    e.preventDefault();
    window.location.hash = hash;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      role="contentinfo"
      aria-label="Site footer"
      style={{
        background: "#1a1a2e",
        width: "100%",
      }}
    >
      {/* ── Main footer grid ─────────────────────────────────────────────── */}
      <div style={{
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "56px 32px 40px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
        gap: "40px",
      }}>

        {/* Brand column */}
        <div style={{ gridColumn: "span 1" }}>
          <div style={{
            fontSize: "20px",
            fontWeight: "700",
            color: "#ffffff",
            fontFamily: font,
            letterSpacing: "-0.5px",
            marginBottom: "10px",
          }}>
            MockMate
          </div>
          <div style={{
            fontSize: "13px",
            color: "#9ca3b0",
            fontFamily: sans,
            lineHeight: 1.65,
            marginBottom: "16px",
            maxWidth: "220px",
          }}>
            AI-powered mock exams from your notes.
          </div>
          <div style={{
            fontSize: "12px",
            color: "#6b7280",
            fontFamily: sans,
            lineHeight: 1.65,
            maxWidth: "220px",
          }}>
            Built in the UK by a solo developer for students and teachers.
          </div>
        </div>

        {/* Product column */}
        <nav aria-label="Product links">
          <ColHeading>Product</ColHeading>
          <FooterLink href="#" onClick={goTo("")}>Home</FooterLink>
          <FooterLink href="#how-it-works" onClick={goTo("how-it-works")}>How it Works</FooterLink>
          <FooterLink href="#examples" onClick={goTo("examples")}>Examples / Demo</FooterLink>
          <FooterLink href="#pricing" onClick={(e) => e.preventDefault()}>
            Pricing{" "}
            <span style={{ fontSize: "10px", color: "#4b5563", marginLeft: "4px" }}>
              (coming soon)
            </span>
          </FooterLink>
        </nav>

        {/* Resources column */}
        <nav aria-label="Resources links">
          <ColHeading>Resources</ColHeading>
          <FooterLink href="#faq" onClick={goTo("faq")}>FAQ</FooterLink>
          <FooterLink href="#blog" onClick={(e) => e.preventDefault()}>
            Blog{" "}
            <span style={{ fontSize: "10px", color: "#4b5563", marginLeft: "4px" }}>
              (coming soon)
            </span>
          </FooterLink>
          <FooterLink href="#teachers">For Teachers &amp; Schools</FooterLink>
        </nav>

        {/* Legal column */}
        <nav aria-label="Legal links">
          <ColHeading>Legal</ColHeading>
          <FooterLink href="#privacy" onClick={goTo("privacy")}>Privacy Policy</FooterLink>
          <FooterLink href="#terms" onClick={goTo("terms")}>Terms &amp; Conditions</FooterLink>
        </nav>

        {/* Contact column */}
        <div>
          <ColHeading>Contact</ColHeading>
          <div style={{
            fontSize: "13px",
            color: "#9ca3b0",
            fontFamily: sans,
            lineHeight: 1.65,
            marginBottom: "12px",
          }}>
            Questions or feedback?
          </div>
          <a
            href="mailto:hello@mockmate.co.uk"
            aria-label="Email MockMate support"
            style={{
              display: "inline-block",
              fontSize: "13px",
              color: "#818cf8",
              fontFamily: sans,
              textDecoration: "none",
              borderBottom: "1px solid transparent",
              transition: "border-color 0.15s ease",
            }}
            onMouseEnter={(e) => e.target.style.borderBottomColor = "#818cf8"}
            onMouseLeave={(e) => e.target.style.borderBottomColor = "transparent"}
          >
            hello@mockmate.co.uk
          </a>

          {/* UK badge */}
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            marginTop: "20px",
            background: "#12122a",
            border: "1px solid #2a2a45",
            borderRadius: "20px",
            padding: "5px 12px",
          }}>
            <span role="img" aria-label="UK flag" style={{ fontSize: "13px" }}>🇬🇧</span>
            <span style={{ fontSize: "11px", color: "#6b7280", fontFamily: sans, letterSpacing: "0.5px" }}>
              UK-based
            </span>
          </div>
        </div>

      </div>

      {/* ── Bottom bar ───────────────────────────────────────────────────── */}
      <div style={{
        borderTop: "1px solid #2a2a45",
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "20px 32px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "10px",
      }}>
        <div style={{ fontSize: "12px", color: "#4b5563", fontFamily: sans }}>
          &copy; 2026 MockMate. All rights reserved.
        </div>
        <div style={{ fontSize: "12px", color: "#4b5563", fontFamily: sans }}>
          Learn more. Revise smarter.
        </div>
      </div>

    </footer>
  );
}
