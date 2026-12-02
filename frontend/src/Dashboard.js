import { useState, useEffect } from "react";
import { supabase } from "./supabaseClient";
import Footer from "./Footer";
import StreakWidget from "./StreakWidget";

const font = "'Palatino Linotype', Palatino, 'Book Antiqua', Georgia, serif";
const sans = "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
const DIFF_COLORS = { easy: "#22c55e", medium: "#f59e0b", hard: "#ef4444" };

export default function Dashboard({ user, dark, toggleDark, onRetake, onStartNew }) {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);

  const bg      = dark ? "#0f0f1a" : "#f7f6f2";
  const card    = dark ? "#1a1a2e" : "#ffffff";
  const border  = dark ? "#2a2a45" : "#d0cfc8";
  const primary = dark ? "#e8e6f2" : "#1a1a2e";
  const muted   = dark ? "#9ca3b0" : "#666";
  const faint   = dark ? "#5a5a7a" : "#aaa";
  const btnBg   = dark ? "#e8e6f2" : "#1a1a2e";
  const btnCol  = dark ? "#0f0f1a" : "#ffffff";

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const { data } = await supabase
        .from("quizzes")
        .select("*")
        .order("created_at", { ascending: false });
      setQuizzes(data || []);
      setLoading(false);
    };
    load();
  }, []);

  const deleteQuiz = async (id) => {
    await supabase.from("quizzes").delete().eq("id", id);
    setQuizzes(qs => qs.filter(q => q.id !== id));
  };

  const formatDate = (iso) =>
    new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

  const displayName = user.user_metadata?.full_name?.split(" ")[0] || user.email.split("@")[0];
  const initial = displayName[0].toUpperCase();

  return (
    <div style={{ minHeight: "100vh", background: bg, display: "flex", flexDirection: "column", fontFamily: font }}>
      <div style={{ flex: 1, maxWidth: "720px", width: "100%", margin: "0 auto", padding: "40px 24px 60px" }}>

        {/* Header */}
        <div style={{ borderBottom: `2px solid ${primary}`, paddingBottom: "16px", marginBottom: "36px", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ cursor: "pointer" }} onClick={() => { window.location.hash = ""; }}>
            <div style={{ fontSize: "22px", fontWeight: "700", color: primary, letterSpacing: "-0.5px" }}>MockMate</div>
            <div style={{ fontSize: "12px", color: faint, letterSpacing: "2px", textTransform: "uppercase", marginTop: "2px" }}>My Dashboard</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ width: "30px", height: "30px", borderRadius: "50%", background: primary, color: dark ? "#0f0f1a" : "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: "700", fontFamily: sans }}>
              {initial}
            </div>
            <span style={{ fontSize: "12px", color: muted, fontFamily: sans, maxWidth: "140px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{user.email}</span>
            <button
              onClick={toggleDark}
              style={{ background: "none", border: "none", cursor: "pointer", fontSize: "17px", padding: "2px 4px" }}
              title={dark ? "Light mode" : "Dark mode"}
            >
              {dark ? "☀️" : "🌙"}
            </button>
            <button
              onClick={async () => { await supabase.auth.signOut(); window.location.hash = ""; }}
              style={{ background: "none", border: `1px solid ${border}`, borderRadius: "6px", color: muted, fontSize: "12px", cursor: "pointer", fontFamily: sans, padding: "5px 10px" }}
            >
              Sign out
            </button>
          </div>
        </div>

        {/* Streak widget */}
        <StreakWidget userId={user?.id} dark={dark} />

        {/* Greeting + controls */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "28px", flexWrap: "wrap", gap: "12px" }}>
          <div>
            <div style={{ fontSize: "20px", fontWeight: "700", color: primary, marginBottom: "4px" }}>
              Hey {displayName} 👋
            </div>
            <div style={{ fontSize: "14px", color: muted, fontFamily: sans }}>
              {loading ? "Loading..." : `${quizzes.length} saved ${quizzes.length === 1 ? "quiz" : "quizzes"}`}
            </div>
          </div>
          <button
            onClick={onStartNew}
            style={{ padding: "11px 20px", background: btnBg, border: "none", borderRadius: "6px", color: btnCol, fontSize: "13px", fontWeight: "600", cursor: "pointer", fontFamily: font, whiteSpace: "nowrap" }}
          >
            + New Quiz
          </button>
        </div>

        {/* Loading */}
        {loading && (
          <div style={{ textAlign: "center", padding: "40px", color: muted, fontFamily: sans, fontSize: "14px" }}>
            Loading your quizzes...
          </div>
        )}

        {/* Empty state */}
        {!loading && quizzes.length === 0 && (
          <div style={{ textAlign: "center", padding: "60px 24px", border: `2px dashed ${border}`, borderRadius: "12px" }}>
            <div style={{ fontSize: "36px", marginBottom: "16px" }}>📝</div>
            <div style={{ fontSize: "17px", fontWeight: "600", color: primary, marginBottom: "8px" }}>No saved quizzes yet</div>
            <div style={{ fontSize: "14px", color: muted, fontFamily: sans, marginBottom: "24px", lineHeight: 1.6 }}>
              Generate a quiz and hit "Save to Dashboard" after finishing to track your progress here.
            </div>
            <button onClick={onStartNew}
              style={{ padding: "12px 24px", background: btnBg, border: "none", borderRadius: "6px", color: btnCol, fontSize: "14px", fontWeight: "600", cursor: "pointer", fontFamily: font }}>
              Generate my first quiz →
            </button>
          </div>
        )}

        {/* Quiz list */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {quizzes.map(q => {
            const pct = Math.round((q.score / q.total) * 100);
            const diffColor = DIFF_COLORS[q.difficulty] || "#888";
            const barColor = pct >= 80 ? "#22c55e" : pct >= 60 ? "#f59e0b" : "#ef4444";
            return (
              <div key={q.id} style={{ background: card, border: `1.5px solid ${border}`, borderRadius: "10px", padding: "20px" }}>
                {/* Title row */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px", gap: "12px" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: "15px", fontWeight: "600", color: primary, marginBottom: "4px", lineHeight: 1.4 }}>{q.title}</div>
                    <div style={{ fontSize: "12px", color: faint, fontFamily: sans }}>{formatDate(q.created_at)} · {q.total} questions</div>
                  </div>
                  <span style={{ fontSize: "10px", padding: "3px 10px", borderRadius: "20px", border: `1px solid ${diffColor}`, color: diffColor, letterSpacing: "1px", textTransform: "uppercase", fontWeight: "600", fontFamily: sans, whiteSpace: "nowrap", flexShrink: 0 }}>
                    {q.difficulty}
                  </span>
                </div>
                {/* Score bar */}
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
                  <div style={{ flex: 1, height: "5px", background: border, borderRadius: "3px", overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${pct}%`, background: barColor, borderRadius: "3px", transition: "width 0.6s ease" }} />
                  </div>
                  <span style={{ fontSize: "13px", fontWeight: "700", color: primary, fontFamily: sans, whiteSpace: "nowrap" }}>
                    {q.score}/{q.total} · {pct}%
                  </span>
                </div>
                {/* Actions */}
                <div style={{ display: "flex", gap: "8px" }}>
                  <button
                    onClick={() => onRetake(q.questions, q.difficulty)}
                    style={{ flex: 1, padding: "10px", background: btnBg, border: "none", borderRadius: "6px", color: btnCol, fontSize: "13px", fontWeight: "600", cursor: "pointer", fontFamily: font }}
                  >
                    Retake Quiz
                  </button>
                  <button
                    onClick={() => deleteQuiz(q.id)}
                    title="Delete quiz"
                    style={{ padding: "10px 14px", background: "transparent", border: `1.5px solid ${border}`, borderRadius: "6px", color: muted, fontSize: "14px", cursor: "pointer", fontFamily: sans, transition: "border-color 0.15s" }}
                  >
                    🗑
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <Footer />
    </div>
  );
}
