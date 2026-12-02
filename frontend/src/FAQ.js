import React, { useState } from "react";
import Footer from "./Footer";

const font = "'Palatino Linotype', Palatino, 'Book Antiqua', Georgia, serif";
const sans = "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
const accent = "#2563eb";

const faqs = [
  {
    q: "What happens to my notes or PDF after generating a quiz?",
    a: "Your notes and PDF text are sent to our AI to generate the quiz, then immediately discarded. We do not store your uploaded content on our servers after your quiz has been created. Think of it like a calculator — it processes the input and returns the result, then clears.",
  },
  {
    q: "Is my data private?",
    a: "Yes. We take privacy seriously, especially because many users are students. Your content is sent securely over HTTPS to our AI provider (Anthropic), used only to generate your quiz, and not retained beyond that. We don't sell your data, and we don't use it for advertising or profiling. You can read our full Privacy Policy for details.",
  },
  {
    q: "Can teachers use MockMate with their class?",
    a: "Absolutely — MockMate works great for teachers. You can paste any topic, chapter, or set of learning objectives and generate a quick quiz in seconds. Use it to create starter activities, revision exercises, or homework tasks. If you'd like to discuss school or department use, get in touch at hello@mockmate.co.uk.",
  },
  {
    q: "Do you store my quizzes or personal information?",
    a: "Not currently. MockMate runs entirely in your browser session — there are no accounts, no saved quizzes, and no personal profile. Each quiz is freshly generated and lives only in your browser tab. We're planning to add optional account features in the future so you can save your quizzes if you choose to.",
  },
  {
    q: "What file types can I upload?",
    a: "Currently MockMate supports PDF files (up to 10MB). We extract the text from your PDF and use it to generate questions. If your PDF is mostly images (e.g. a scanned textbook), the text extraction may be limited. For best results, use a text-based PDF or paste your notes directly using the text input.",
  },
  {
    q: "Is MockMate completely free?",
    a: "Yes, MockMate is free to use. There are no hidden fees, no credit card required, and no sign-up needed. We may introduce optional premium features in the future, but the core quiz generator will always remain free for students and teachers.",
  },
  {
    q: "How good are the generated questions?",
    a: "Pretty good! MockMate uses Claude, one of the most capable AI models available, to read your material and write original questions. The quality is highest when you give it detailed, specific content — a full chapter or set of notes works much better than a single paragraph. Hard mode in particular produces thoughtful, analytical questions. If you're not happy with a set, just regenerate — it costs nothing.",
  },
  {
    q: "Can I use MockMate for GCSE or A-Level revision?",
    a: "Yes, and it's one of the best use cases! Paste in a GCSE or A-Level topic, chapter, or your own revision notes and MockMate will generate exam-style multiple-choice questions. Use Hard mode to push yourself before exams. It works across all subjects — Biology, History, Psychology, Maths, English Literature, and more.",
  },
  {
    q: "What AI does MockMate use?",
    a: "MockMate uses Claude, made by Anthropic — a leading AI safety company. Claude is known for producing accurate, well-reasoned, and clearly written responses, which makes it well-suited for generating educational content. Your notes are sent to Anthropic's API to generate questions and are not used to train their models.",
  },
  {
    q: "How can I contact you?",
    a: "You can reach us at hello@mockmate.co.uk. We're a small solo-operated project, so we aim to reply within a couple of days. Whether you have a bug report, a suggestion, a question about school use, or just want to say hi — we'd love to hear from you.",
  },
];

function AccordionItem({ question, answer, isOpen, onToggle }) {
  return (
    <div style={{
      borderBottom: "1px solid #e8e6e1",
    }}>
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        style={{
          width: "100%", textAlign: "left",
          background: "none", border: "none", cursor: "pointer",
          padding: "20px 0",
          display: "flex", justifyContent: "space-between", alignItems: "flex-start",
          gap: "16px",
        }}
      >
        <span style={{
          fontSize: "15px", fontWeight: "600", color: "#1a1a2e",
          lineHeight: 1.5, fontFamily: font, flex: 1,
        }}>
          {question}
        </span>
        <span style={{
          fontSize: "18px", color: isOpen ? accent : "#aaa",
          fontWeight: "400", flexShrink: 0, marginTop: "2px",
          transition: "transform 0.2s ease, color 0.2s ease",
          display: "inline-block",
          transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
        }}>
          +
        </span>
      </button>
      {isOpen && (
        <div style={{
          paddingBottom: "20px",
          fontSize: "14px", color: "#555", lineHeight: 1.8,
          fontFamily: sans,
        }}>
          {answer}
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const handleBack = (e) => {
    e.preventDefault();
    window.location.hash = "";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <div style={{ minHeight: "100vh", background: "#f7f6f2", display: "flex", flexDirection: "column", fontFamily: font }}>
      <div style={{ flex: 1 }}>

        {/* ── Header ───────────────────────────────────────────────────────── */}
        <div style={{ borderBottom: "2px solid #1a1a2e", padding: "18px 32px", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#f7f6f2" }}>
          <a href="#" onClick={handleBack} style={{ fontSize: "22px", fontWeight: "700", color: "#1a1a2e", textDecoration: "none", fontFamily: font, letterSpacing: "-0.5px" }}>
            MockMate
          </a>
          <a href="#" onClick={handleBack} style={{ fontSize: "13px", color: "#888", textDecoration: "none", fontFamily: sans }}>
            ← Back to app
          </a>
        </div>

        <div style={{ maxWidth: "720px", margin: "0 auto", padding: "60px 24px 80px" }}>

          {/* ── Hero ─────────────────────────────────────────────────────────── */}
          <div style={{ textAlign: "center", marginBottom: "52px" }}>
            <div style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "3px", textTransform: "uppercase", color: accent, fontFamily: sans, marginBottom: "14px" }}>
              FAQs
            </div>
            <h1 style={{ fontSize: "clamp(26px, 5vw, 38px)", fontWeight: "700", color: "#1a1a2e", lineHeight: 1.25, marginBottom: "16px", fontFamily: font }}>
              Frequently asked questions
            </h1>
            <p style={{ fontSize: "15px", color: "#666", lineHeight: 1.75, maxWidth: "480px", margin: "0 auto", fontFamily: sans }}>
              Everything you need to know about MockMate. Can't find your answer?{" "}
              <a href="mailto:hello@mockmate.co.uk" style={{ color: accent, textDecoration: "none" }}>
                Email us
              </a>.
            </p>
          </div>

          {/* ── Accordion ────────────────────────────────────────────────────── */}
          <div style={{ background: "#fff", border: "1.5px solid #e8e6e1", borderRadius: "12px", padding: "0 28px" }}>
            {faqs.map((item, i) => (
              <AccordionItem
                key={i}
                question={item.q}
                answer={item.a}
                isOpen={openIndex === i}
                onToggle={() => toggle(i)}
              />
            ))}
          </div>

          {/* ── Still have questions ──────────────────────────────────────────── */}
          <div style={{
            marginTop: "48px", background: "#1a1a2e", borderRadius: "10px",
            padding: "32px 36px", textAlign: "center",
          }}>
            <div style={{ fontSize: "22px", marginBottom: "10px" }}>💬</div>
            <h2 style={{ fontSize: "17px", fontWeight: "700", color: "#fff", fontFamily: font, marginBottom: "8px" }}>
              Still have a question?
            </h2>
            <p style={{ fontSize: "13px", color: "#9ca3b0", fontFamily: sans, marginBottom: "20px", lineHeight: 1.6 }}>
              We're a small team and we read every message.
            </p>
            <a
              href="mailto:hello@mockmate.co.uk"
              style={{
                display: "inline-block",
                background: "#fff", color: "#1a1a2e",
                fontSize: "13px", fontWeight: "600",
                padding: "10px 24px", borderRadius: "6px",
                textDecoration: "none", fontFamily: sans,
              }}
            >
              hello@mockmate.co.uk
            </a>
          </div>

          {/* ── CTA ──────────────────────────────────────────────────────────── */}
          <div style={{ textAlign: "center", marginTop: "48px" }}>
            <a
              href="#"
              onClick={handleBack}
              style={{
                display: "inline-block",
                background: "#1a1a2e", color: "#fff",
                fontSize: "15px", fontWeight: "600",
                padding: "14px 36px", borderRadius: "8px",
                textDecoration: "none", fontFamily: sans,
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
