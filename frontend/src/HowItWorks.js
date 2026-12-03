import React from "react";
import Footer from "./Footer";

const font = "'Palatino Linotype', Palatino, 'Book Antiqua', Georgia, serif";
const sans = "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
const accent = "#2563eb";

const steps = [
  {
    emoji: "📝",
    number: "01",
    title: "Paste your notes or upload a PDF",
    body:
      "Copy and paste your lecture notes, a textbook excerpt, or any study material directly into MockMate. Prefer a file? Upload a PDF (up to 10MB) and the AI reads it directly to build your quiz.",
  },
  {
    emoji: "🎚️",
    number: "02",
    title: "Choose your difficulty and question count",
    body:
      "Pick Easy for basic recall and definitions, Medium for understanding and application, or Hard for analysis and critical thinking. Then choose how many questions you want — 5, 10, 15, or 20.",
  },
  {
    emoji: "🤖",
    number: "03",
    title: "Our AI generates your personalised mock exam",
    body:
      "MockMate uses Claude, Anthropic's AI, to read your material and create original multiple-choice questions tailored to your content — not generic trivia. Most quizzes are ready in under 15 seconds.",
  },
  {
    emoji: "✅",
    number: "04",
    title: "Take the quiz, review your results, and improve",
    body:
      "Answer each question, get instant feedback, and see a full score breakdown at the end. Not happy with the questions? Regenerate as many times as you like — it's completely free.",
  },
];

export default function HowItWorks() {
  const handleBack = (e) => {
    e.preventDefault();
    window.location.hash = "";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f7f6f2", display: "flex", flexDirection: "column", fontFamily: font }}>
      <div style={{ flex: 1 }}>

        {/* ── Header ─────────────────────────────────────────────────────── */}
        <div style={{ borderBottom: "2px solid #1a1a2e", padding: "18px 32px", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#f7f6f2" }}>
          <a href="#" onClick={handleBack} style={{ fontSize: "22px", fontWeight: "700", color: "#1a1a2e", textDecoration: "none", fontFamily: font, letterSpacing: "-0.5px" }}>
            MockMate
          </a>
          <a href="#" onClick={handleBack} style={{ fontSize: "13px", color: "#888", textDecoration: "none", fontFamily: sans }}>
            ← Back to app
          </a>
        </div>

        <div style={{ maxWidth: "800px", margin: "0 auto", padding: "60px 24px 80px" }}>

          {/* ── Hero ───────────────────────────────────────────────────────── */}
          <div style={{ textAlign: "center", marginBottom: "64px" }}>
            <div style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "3px", textTransform: "uppercase", color: accent, fontFamily: sans, marginBottom: "14px" }}>
              How it works
            </div>
            <h1 style={{ fontSize: "clamp(28px, 5vw, 42px)", fontWeight: "700", color: "#1a1a2e", lineHeight: 1.25, marginBottom: "18px", fontFamily: font }}>
              From notes to mock exam<br />in under 60 seconds
            </h1>
            <p style={{ fontSize: "16px", color: "#666", lineHeight: 1.75, maxWidth: "540px", margin: "0 auto", fontFamily: sans }}>
              MockMate turns your study material into a personalised multiple-choice quiz in four simple steps. No sign-up required.
            </p>
          </div>

          {/* ── Steps ──────────────────────────────────────────────────────── */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {steps.map((step, i) => (
              <div key={i} style={{ display: "flex", gap: "28px", marginBottom: i < steps.length - 1 ? "0" : "0", position: "relative" }}>

                {/* Left: number + connector line */}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
                  <div style={{
                    width: "52px", height: "52px", borderRadius: "50%",
                    background: "#1a1a2e", color: "#fff",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "13px", fontWeight: "700", fontFamily: sans,
                    letterSpacing: "0.5px", flexShrink: 0,
                  }}>
                    {step.number}
                  </div>
                  {i < steps.length - 1 && (
                    <div style={{ width: "2px", flex: 1, minHeight: "40px", background: "#d0cfc8", margin: "8px 0" }} />
                  )}
                </div>

                {/* Right: content card */}
                <div style={{
                  flex: 1, background: "#fff", border: "1.5px solid #e8e6e1",
                  borderRadius: "10px", padding: "24px 28px",
                  marginBottom: i < steps.length - 1 ? "24px" : "0",
                }}>
                  <div style={{ fontSize: "28px", marginBottom: "10px" }}>{step.emoji}</div>
                  <h2 style={{ fontSize: "17px", fontWeight: "700", color: "#1a1a2e", marginBottom: "8px", fontFamily: font }}>
                    {step.title}
                  </h2>
                  <p style={{ fontSize: "14px", color: "#555", lineHeight: 1.75, fontFamily: sans, margin: 0 }}>
                    {step.body}
                  </p>
                </div>

              </div>
            ))}
          </div>

          {/* ── Why MockMate strip ──────────────────────────────────────────── */}
          <div style={{
            marginTop: "64px", background: "#1a1a2e", borderRadius: "12px",
            padding: "40px 36px", display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "32px",
            textAlign: "center",
          }}>
            {[
              { emoji: "⚡", label: "Fast", desc: "Most quizzes ready in 5–15 seconds" },
              { emoji: "🎯", label: "Personalised", desc: "Questions from your own material" },
              { emoji: "🔒", label: "Private", desc: "Your notes aren't stored or shared" },
              { emoji: "🆓", label: "Free", desc: "No sign-up, no credit card" },
            ].map((item) => (
              <div key={item.label}>
                <div style={{ fontSize: "26px", marginBottom: "8px" }}>{item.emoji}</div>
                <div style={{ fontSize: "13px", fontWeight: "700", color: "#fff", fontFamily: sans, marginBottom: "4px" }}>{item.label}</div>
                <div style={{ fontSize: "12px", color: "#9ca3b0", fontFamily: sans, lineHeight: 1.5 }}>{item.desc}</div>
              </div>
            ))}
          </div>

          {/* ── CTA ────────────────────────────────────────────────────────── */}
          <div style={{ textAlign: "center", marginTop: "64px" }}>
            <p style={{ fontSize: "15px", color: "#888", fontFamily: sans, marginBottom: "20px" }}>
              Ready to try it? No account needed.
            </p>
            <a
              href="#"
              onClick={handleBack}
              style={{
                display: "inline-block",
                background: "#1a1a2e", color: "#fff",
                fontSize: "15px", fontWeight: "600",
                padding: "14px 36px", borderRadius: "8px",
                textDecoration: "none", fontFamily: sans,
                letterSpacing: "0.3px",
              }}
            >
              Try MockMate Now →
            </a>
          </div>

        </div>
      </div>
      <Footer />
    </div>
  );
}
