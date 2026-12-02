import { useState, useEffect } from "react";
import { supabase } from "./supabaseClient";

const font = "'Palatino Linotype', Palatino, 'Book Antiqua', Georgia, serif";
const LETTERS = ["A", "B", "C", "D"];
const NAV = "#111827";
const BLUE = "#89CFF0";

export default function SharedQuiz({ shareId, onGoHome }) {
  const [status, setStatus] = useState("loading"); // loading | ready | done | error
  const [quiz, setQuiz] = useState(null);
  const [errMsg, setErrMsg] = useState("");
  const [cur, setCur] = useState(0);
  const [sel, setSel] = useState(null);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const { data, error } = await supabase
          .from("shared_quizzes")
          .select("short_id, questions, difficulty, title")
          .eq("short_id", shareId)
          .maybeSingle();
        if (error || !data) {
          setErrMsg("Quiz not found. This link may be invalid or expired.");
          setStatus("error");
        } else {
          setQuiz(data);
          setStatus("ready");
        }
      } catch (e) {
        setErrMsg("Something went wrong loading this quiz. Please try again.");
        setStatus("error");
      }
    })();
  }, [shareId]);

  const pick = (opt) => {
    if (sel) return;
    setSel(opt);
    const q = quiz.questions[cur];
    const ok = opt === q.answer;
    if (ok) setScore(s => s + 1);
    setAnswers(a => [...a, { question: q.question, selected: opt, correct: ok, correctAnswer: q.answer }]);
  };

  const next = () => {
    if (cur + 1 >= quiz.questions.length) { setStatus("done"); }
    else { setCur(c => c + 1); setSel(null); }
  };

  const retake = () => { setCur(0); setSel(null); setScore(0); setAnswers([]); setStatus("ready"); };

  // ── Loading ──
  if (status === "loading") return (
    <div style={{ minHeight: "100vh", background: "#f7f6f2", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: font }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: "28px", animation: "spin 1.2s linear infinite", display: "inline-block", color: NAV }}>◌</div>
        <div style={{ marginTop: "14px", color: "#888", fontSize: "14px" }}>Loading shared quiz...</div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    </div>
  );

  // ── Error ──
  if (status === "error") return (
    <div style={{ minHeight: "100vh", background: "#f7f6f2", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: font, padding: "24px" }}>
      <div style={{ maxWidth: "440px", textAlign: "center" }}>
        <div style={{ fontSize: "44px", marginBottom: "16px" }}>😕</div>
        <div style={{ fontSize: "20px", fontWeight: "700", color: NAV, marginBottom: "8px" }}>Quiz not found</div>
        <div style={{ fontSize: "14px", color: "#666", marginBottom: "28px", lineHeight: 1.65 }}>{errMsg}</div>
        <button onClick={onGoHome} style={{ padding: "13px 28px", background: NAV, color: "#fff", border: "none", borderRadius: "6px", fontSize: "15px", fontWeight: "600", cursor: "pointer", fontFamily: font }}>
          ← Go to MockMate
        </button>
      </div>
    </div>
  );

  const pct = quiz ? Math.round((score / quiz.questions.length) * 100) : 0;
  const verdict = pct >= 80 ? "Excellent performance! 🎉" : pct >= 60 ? "Good understanding! 👍" : pct >= 40 ? "More revision recommended." : "Keep practising — you'll get there!";

  // ── Results ──
  if (status === "done") return (
    <div style={{ minHeight: "100vh", background: "#f7f6f2", fontFamily: font, padding: "40px 24px 80px" }}>
      <div style={{ maxWidth: "680px", margin: "0 auto" }}>
        <div style={{ borderBottom: "2px solid " + NAV, paddingBottom: "16px", marginBottom: "36px", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <div style={{ fontSize: "22px", fontWeight: "700", color: NAV, letterSpacing: "-0.5px" }}>MockMate</div>
            <div style={{ fontSize: "12px", color: "#888", letterSpacing: "2px", textTransform: "uppercase", marginTop: "2px" }}>Mock Exam Generator</div>
          </div>
          <div style={{ fontSize: "12px", color: BLUE, fontWeight: "600", letterSpacing: "1px" }}>SHARED QUIZ</div>
        </div>

        <div style={{ background: NAV, borderRadius: "8px", padding: "28px", textAlign: "center", marginBottom: "28px" }}>
          <div><span style={{ fontSize: "48px", fontWeight: "700", color: "#fff", lineHeight: 1 }}>{score}</span><span style={{ fontSize: "20px", color: "#888", marginLeft: "4px" }}>/ {quiz.questions.length}</span></div>
          <div style={{ fontSize: "12px", color: "#888", letterSpacing: "2px", textTransform: "uppercase", marginTop: "8px" }}>Final Score</div>
          <div style={{ fontSize: "14px", color: "#aaa", marginTop: "6px" }}>{pct}% correct</div>
          <div style={{ fontSize: "16px", color: "#fff", marginTop: "10px", fontStyle: "italic" }}>{verdict}</div>
        </div>

        <div style={{ fontSize: "20px", fontWeight: "700", color: NAV, marginBottom: "16px" }}>Question Review</div>
        <div style={{ marginBottom: "28px" }}>
          {answers.map((a, i) => (
            <div key={i} style={{ padding: "14px 16px", borderRadius: "6px", marginBottom: "8px", background: a.correct ? "#f0faf4" : "#fdf2f2", border: "1px solid " + (a.correct ? "#bbf7d0" : "#fecaca") }}>
              <div style={{ fontSize: "14px", fontWeight: "600", color: a.correct ? "#166534" : "#991b1b" }}>{a.correct ? "✓" : "✗"} {a.question}</div>
              {!a.correct && <div style={{ fontSize: "13px", color: "#666", marginTop: "4px" }}>Your answer: {a.selected} · Correct: <strong>{a.correctAnswer}</strong></div>}
            </div>
          ))}
        </div>

        {/* Signup CTA */}
        <div style={{ background: "#fff", border: "1.5px solid " + BLUE, borderRadius: "12px", padding: "28px", textAlign: "center", marginBottom: "14px", boxShadow: "0 4px 20px rgba(137,207,240,0.15)" }}>
          <div style={{ fontSize: "32px", marginBottom: "12px" }}>📝</div>
          <div style={{ fontSize: "18px", fontWeight: "700", color: NAV, marginBottom: "8px" }}>Create your own quizzes for free</div>
          <div style={{ fontSize: "14px", color: "#666", marginBottom: "22px", lineHeight: 1.65, maxWidth: "400px", margin: "0 auto 22px" }}>
            Paste notes or upload a PDF — MockMate builds a full mock exam in seconds. Save scores, track streaks, and share with friends.
          </div>
          <button onClick={onGoHome} style={{ padding: "14px 36px", background: NAV, color: "#fff", border: "none", borderRadius: "8px", fontSize: "15px", fontWeight: "700", cursor: "pointer", fontFamily: font, letterSpacing: "0.3px", boxShadow: "0 4px 16px rgba(17,24,39,0.18)" }}>
            Try MockMate Free →
          </button>
        </div>

        <button onClick={retake} style={{ width: "100%", padding: "13px", background: "transparent", border: "1.5px solid " + NAV, borderRadius: "6px", color: NAV, fontSize: "14px", fontWeight: "600", cursor: "pointer", fontFamily: font }}>
          Retake This Quiz
        </button>
      </div>
    </div>
  );

  // ── Quiz in progress ──
  if (!quiz) return null;
  const q = quiz.questions[cur];

  const getState = (opt) => {
    if (!sel) return "none";
    if (opt === q.answer) return "correct";
    if (opt === sel) return "wrong";
    return "faded";
  };
  const getStyle = (opt) => {
    const s = getState(opt);
    const base = { width: "100%", padding: "13px 18px", marginBottom: "10px", borderRadius: "6px", fontSize: "15px", textAlign: "left", cursor: "pointer", fontFamily: font, display: "flex", alignItems: "center", gap: "12px", transition: "all 0.15s" };
    if (s === "correct") return { ...base, background: "#f0faf4", border: "1.5px solid #22c55e", color: "#166534" };
    if (s === "wrong")   return { ...base, background: "#fdf2f2", border: "1.5px solid #ef4444", color: "#991b1b" };
    if (s === "faded")   return { ...base, background: "#fff", border: "1.5px solid #d0cfc8", opacity: 0.35, cursor: "default" };
    return { ...base, background: "#fff", border: "1.5px solid #d0cfc8", color: "#333" };
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f7f6f2", fontFamily: font, padding: "40px 24px 80px" }}>
      <div style={{ maxWidth: "680px", margin: "0 auto" }}>

        {/* Header */}
        <div style={{ borderBottom: "2px solid " + NAV, paddingBottom: "16px", marginBottom: "36px", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <div style={{ fontSize: "22px", fontWeight: "700", color: NAV, letterSpacing: "-0.5px" }}>MockMate</div>
            <div style={{ fontSize: "12px", color: "#888", letterSpacing: "2px", textTransform: "uppercase", marginTop: "2px" }}>Mock Exam Generator</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontSize: "12px", color: BLUE, fontWeight: "700", letterSpacing: "1px" }}>GUEST MODE</span>
            <button onClick={onGoHome} style={{ padding: "5px 12px", background: "transparent", border: "1.5px solid " + NAV, borderRadius: "5px", color: NAV, fontSize: "11px", fontWeight: "600", cursor: "pointer", fontFamily: font }}>Sign Up Free</button>
          </div>
        </div>

        {/* Guest banner */}
        <div style={{ background: "#fff", border: "1px solid " + BLUE, borderRadius: "8px", padding: "11px 16px", marginBottom: "24px", display: "flex", alignItems: "center", gap: "10px", boxShadow: "0 1px 6px rgba(137,207,240,0.12)" }}>
          <span style={{ fontSize: "16px" }}>👋</span>
          <span style={{ fontSize: "13px", color: "#444" }}>
            You're playing a shared quiz.{" "}
            <button onClick={onGoHome} style={{ background: "none", border: "none", color: BLUE, fontWeight: "700", cursor: "pointer", fontSize: "13px", fontFamily: font, padding: 0 }}>Create your own for free →</button>
          </span>
        </div>

        {/* Quiz title */}
        {quiz.title && (
          <div style={{ fontSize: "17px", fontWeight: "700", color: NAV, marginBottom: "20px", lineHeight: 1.4 }}>{quiz.title}</div>
        )}

        {/* Progress */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
          <span style={{ fontSize: "12px", color: "#888", letterSpacing: "1px", textTransform: "uppercase" }}>Question {cur + 1} of {quiz.questions.length}</span>
        </div>
        <div style={{ height: "3px", background: "#e0deda", borderRadius: "2px", marginBottom: "28px" }}>
          <div style={{ height: "100%", background: BLUE, borderRadius: "2px", width: (((cur + 1) / quiz.questions.length) * 100) + "%", transition: "width 0.4s ease" }} />
        </div>

        <div style={{ fontSize: "12px", color: "#aaa", marginBottom: "8px", letterSpacing: "1px", textTransform: "uppercase" }}>Q{cur + 1}</div>
        <div style={{ fontSize: "19px", color: NAV, lineHeight: 1.65, marginBottom: "24px", fontWeight: "600" }}>{q.question}</div>

        {q.options.map((opt, i) => (
          <button key={opt} style={getStyle(opt)} onClick={() => pick(opt)}>
            <span style={{ width: "26px", height: "26px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: "700", flexShrink: 0, background: getState(opt) === "correct" ? "#22c55e" : getState(opt) === "wrong" ? "#ef4444" : "#f0eeea", color: getState(opt) === "correct" || getState(opt) === "wrong" ? "#fff" : "#888" }}>{LETTERS[i]}</span>
            {opt}
          </button>
        ))}

        {sel && (<>
          {q.explanation && (
            <div style={{ marginTop: "16px", padding: "14px 18px", background: "#f0f8ff", border: "1.5px solid " + BLUE, borderRadius: "8px", display: "flex", gap: "10px", alignItems: "flex-start" }}>
              <span style={{ fontSize: "16px", flexShrink: 0, marginTop: "1px" }}>💡</span>
              <div style={{ fontSize: "13px", color: "#1a3a6a", lineHeight: 1.7 }}>{q.explanation}</div>
            </div>
          )}
          <button onClick={next} style={{ width: "100%", padding: "14px", background: NAV, border: "none", borderRadius: "6px", color: "#fff", fontSize: "15px", fontWeight: "600", cursor: "pointer", fontFamily: font, marginTop: "16px", letterSpacing: "0.3px" }}>
            {cur + 1 >= quiz.questions.length ? "View Results →" : "Next Question →"}
          </button>
        </>)}
      </div>
    </div>
  );
}
