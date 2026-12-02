import React, { useState } from "react";
import Footer from "./Footer";

const font = "'Palatino Linotype', Palatino, 'Book Antiqua', Georgia, serif";
const sans = "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
const accent = "#2563eb";

const LETTERS = ["A", "B", "C", "D"];

const examples = [
  {
    badge: "GCSE Biology",
    emoji: "🔬",
    topic: "Cell Biology — structure and function of animal and plant cells",
    difficulty: "Medium",
    diffColor: "#f59e0b",
    questions: [
      {
        q: "Which organelle is responsible for producing ATP through aerobic respiration?",
        options: ["Ribosome", "Mitochondria", "Chloroplast", "Vacuole"],
        answer: "Mitochondria",
      },
      {
        q: "What is the function of the cell wall in plant cells?",
        options: [
          "Controls what enters and leaves the cell",
          "Provides structural support and rigidity",
          "Produces proteins for the cell",
          "Stores genetic information",
        ],
        answer: "Provides structural support and rigidity",
      },
      {
        q: "Which of the following is found in plant cells but NOT in animal cells?",
        options: ["Cell membrane", "Nucleus", "Chloroplast", "Mitochondria"],
        answer: "Chloroplast",
      },
      {
        q: "What is the role of the ribosome?",
        options: [
          "To break down waste materials",
          "To synthesise proteins from amino acids",
          "To control the passage of substances into the cell",
          "To produce energy for the cell",
        ],
        answer: "To synthesise proteins from amino acids",
      },
    ],
  },
  {
    badge: "A-Level History",
    emoji: "📜",
    topic: "The causes of the First World War — nationalism, imperialism, and the alliance system",
    difficulty: "Hard",
    diffColor: "#ef4444",
    questions: [
      {
        q: "Which event is most commonly cited as the immediate trigger for the First World War?",
        options: [
          "The German invasion of Belgium",
          "The assassination of Archduke Franz Ferdinand",
          "The mobilisation of Russian troops",
          "The signing of the Treaty of London",
        ],
        answer: "The assassination of Archduke Franz Ferdinand",
      },
      {
        q: "How did the alliance system contribute to the escalation of the conflict in 1914?",
        options: [
          "It prevented smaller nations from declaring war independently",
          "It ensured that a localised conflict rapidly drew in major European powers",
          "It gave Germany a significant military advantage over the Entente",
          "It encouraged diplomatic negotiations before mobilisation",
        ],
        answer: "It ensured that a localised conflict rapidly drew in major European powers",
      },
      {
        q: "What does the term 'imperialism' most accurately describe in the context of pre-war Europe?",
        options: [
          "The rise of democratic governments across Europe",
          "Competition between European powers for colonial territory and global influence",
          "The movement to unite German-speaking peoples under one state",
          "The desire of ethnic groups to form independent nation-states",
        ],
        answer: "Competition between European powers for colonial territory and global influence",
      },
    ],
  },
  {
    badge: "KS3 Maths",
    emoji: "📐",
    topic: "Fractions, decimals and percentages — converting between forms and solving problems",
    difficulty: "Easy",
    diffColor: "#22c55e",
    questions: [
      {
        q: "What is 3/4 written as a decimal?",
        options: ["0.34", "0.75", "0.43", "0.3"],
        answer: "0.75",
      },
      {
        q: "What percentage is equivalent to 2/5?",
        options: ["25%", "52%", "40%", "20%"],
        answer: "40%",
      },
      {
        q: "A jacket costs £60. It is reduced by 30%. What is the sale price?",
        options: ["£18", "£30", "£42", "£48"],
        answer: "£42",
      },
      {
        q: "Which of the following is the largest?",
        options: ["0.6", "3/5", "55%", "0.605"],
        answer: "0.605",
      },
    ],
  },
];

function QuestionCard({ question, options, answer, index }) {
  const [selected, setSelected] = useState(null);

  const getStyle = (opt) => {
    const base = {
      width: "100%", textAlign: "left", padding: "10px 14px",
      borderRadius: "6px", border: "1.5px solid #d0cfc8",
      background: "#fff", cursor: "pointer", fontFamily: sans,
      fontSize: "13px", color: "#333", marginBottom: "8px",
      display: "flex", alignItems: "center", gap: "10px",
      transition: "all 0.15s",
    };
    if (!selected) return base;
    if (opt === answer) return { ...base, background: "#f0faf4", border: "1.5px solid #22c55e", color: "#166534" };
    if (opt === selected) return { ...base, background: "#fdf2f2", border: "1.5px solid #ef4444", color: "#991b1b" };
    return { ...base, opacity: 0.45 };
  };

  const letterStyle = (opt) => {
    const base = { width: "22px", height: "22px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: "700", flexShrink: 0 };
    if (!selected) return { ...base, background: "#f0eeea", color: "#888" };
    if (opt === answer) return { ...base, background: "#22c55e", color: "#fff" };
    if (opt === selected) return { ...base, background: "#ef4444", color: "#fff" };
    return { ...base, background: "#f0eeea", color: "#888" };
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <p style={{ fontSize: "14px", fontWeight: "600", color: "#1a1a2e", fontFamily: font, marginBottom: "10px", lineHeight: 1.55 }}>
        <span style={{ color: "#aaa", fontSize: "12px", fontFamily: sans, marginRight: "6px" }}>Q{index + 1}</span>
        {question}
      </p>
      {options.map((opt, i) => (
        <button key={opt} style={getStyle(opt)} onClick={() => !selected && setSelected(opt)}>
          <span style={letterStyle(opt)}>{LETTERS[i]}</span>
          {opt}
        </button>
      ))}
      {selected && selected !== answer && (
        <p style={{ fontSize: "12px", color: "#166534", fontFamily: sans, marginTop: "4px" }}>
          ✓ Correct answer: <strong>{answer}</strong>
        </p>
      )}
    </div>
  );
}

export default function Examples() {
  const [activeTab, setActiveTab] = useState(0);

  const handleBack = (e) => {
    e.preventDefault();
    window.location.hash = "";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const ex = examples[activeTab];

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

        <div style={{ maxWidth: "800px", margin: "0 auto", padding: "60px 24px 80px" }}>

          {/* ── Hero ─────────────────────────────────────────────────────────── */}
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <div style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "3px", textTransform: "uppercase", color: accent, fontFamily: sans, marginBottom: "14px" }}>
              Examples
            </div>
            <h1 style={{ fontSize: "clamp(26px, 5vw, 38px)", fontWeight: "700", color: "#1a1a2e", lineHeight: 1.25, marginBottom: "16px", fontFamily: font }}>
              See the quality for yourself
            </h1>
            <p style={{ fontSize: "15px", color: "#666", lineHeight: 1.75, maxWidth: "500px", margin: "0 auto", fontFamily: sans }}>
              These are real-style questions MockMate would generate from the given topic. Click an answer to check if you're right.
            </p>
          </div>

          {/* ── Subject tabs ─────────────────────────────────────────────────── */}
          <div style={{ display: "flex", gap: "10px", marginBottom: "32px", flexWrap: "wrap" }}>
            {examples.map((ex, i) => (
              <button
                key={i}
                onClick={() => setActiveTab(i)}
                style={{
                  padding: "10px 18px", borderRadius: "6px", fontFamily: sans,
                  fontSize: "13px", fontWeight: "600", cursor: "pointer",
                  border: `1.5px solid ${activeTab === i ? "#1a1a2e" : "#d0cfc8"}`,
                  background: activeTab === i ? "#1a1a2e" : "#fff",
                  color: activeTab === i ? "#fff" : "#555",
                  transition: "all 0.15s",
                }}
              >
                {ex.emoji} {ex.badge}
              </button>
            ))}
          </div>

          {/* ── Example card ─────────────────────────────────────────────────── */}
          <div style={{ background: "#fff", border: "1.5px solid #e8e6e1", borderRadius: "12px", padding: "32px" }}>

            {/* Card header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px", flexWrap: "wrap", gap: "10px" }}>
              <div>
                <span style={{
                  fontSize: "11px", fontWeight: "700", letterSpacing: "1.5px",
                  textTransform: "uppercase", color: accent, fontFamily: sans,
                }}>
                  {ex.badge}
                </span>
              </div>
              <span style={{
                fontSize: "11px", padding: "3px 10px", borderRadius: "20px",
                border: `1px solid ${ex.diffColor}`, color: ex.diffColor,
                letterSpacing: "1px", textTransform: "uppercase", fontWeight: "600", fontFamily: sans,
              }}>
                {ex.difficulty}
              </span>
            </div>

            {/* Sample input */}
            <div style={{ background: "#f7f6f2", border: "1px solid #e0deda", borderRadius: "6px", padding: "12px 16px", marginBottom: "28px" }}>
              <div style={{ fontSize: "10px", fontWeight: "700", letterSpacing: "2px", textTransform: "uppercase", color: "#aaa", fontFamily: sans, marginBottom: "4px" }}>
                Sample input topic
              </div>
              <div style={{ fontSize: "13px", color: "#444", fontFamily: sans, lineHeight: 1.6 }}>
                {ex.topic}
              </div>
            </div>

            {/* Questions */}
            <div style={{ fontSize: "10px", fontWeight: "700", letterSpacing: "2px", textTransform: "uppercase", color: "#aaa", fontFamily: sans, marginBottom: "16px" }}>
              Generated questions — click to answer
            </div>
            {ex.questions.map((q, i) => (
              <QuestionCard key={`${activeTab}-${i}`} question={q.q} options={q.options} answer={q.answer} index={i} />
            ))}

            {/* Card CTA */}
            <div style={{ borderTop: "1px solid #e8e6e1", marginTop: "24px", paddingTop: "24px", textAlign: "center" }}>
              <p style={{ fontSize: "13px", color: "#888", fontFamily: sans, marginBottom: "14px" }}>
                MockMate generates unique questions from <em>your own</em> notes — not generic content like this.
              </p>
              <a
                href="#"
                onClick={handleBack}
                style={{
                  display: "inline-block",
                  background: "#1a1a2e", color: "#fff",
                  fontSize: "14px", fontWeight: "600",
                  padding: "12px 28px", borderRadius: "6px",
                  textDecoration: "none", fontFamily: sans,
                }}
              >
                Create Your Own Quiz →
              </a>
            </div>

          </div>

          {/* ── Subject grid ─────────────────────────────────────────────────── */}
          <div style={{ marginTop: "48px", textAlign: "center" }}>
            <p style={{ fontSize: "13px", color: "#888", fontFamily: sans, marginBottom: "20px" }}>
              MockMate works across all subjects, including:
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "center" }}>
              {["Biology", "Chemistry", "Physics", "History", "Geography", "English Literature", "Psychology", "Economics", "Mathematics", "Computer Science", "Sociology", "Business Studies"].map(s => (
                <span key={s} style={{
                  fontSize: "12px", padding: "6px 14px", borderRadius: "20px",
                  background: "#fff", border: "1px solid #e0deda",
                  color: "#555", fontFamily: sans,
                }}>
                  {s}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>
      <Footer />
    </div>
  );
}
