import { useState, useEffect } from "react";
import { supabase } from "./supabaseClient";

const font = "'Palatino Linotype', Palatino, 'Book Antiqua', Georgia, serif";
const NAV = "#111827";
const BLUE = "#89CFF0";

// StreakWidget — drop this anywhere you want to show the streak display.
// Props:
//   userId  — the logged-in user's UUID (from supabase.auth.getSession)
//   dark    — boolean, optional (default false)
export default function StreakWidget({ userId, dark = false }) {
  const [streak, setStreak] = useState(null);
  const [longest, setLongest] = useState(0);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) { setLoading(false); return; }
    (async () => {
      const { data } = await supabase
        .from("profiles")
        .select("current_streak, longest_streak, total_quizzes, last_activity_date")
        .eq("id", userId)
        .maybeSingle();
      if (data) {
        // Check if streak is still alive (last activity was today or yesterday)
        let currentStreak = data.current_streak || 0;
        if (currentStreak > 0 && data.last_activity_date) {
          const today = new Date().toISOString().split("T")[0];
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          const yesterdayStr = yesterday.toISOString().split("T")[0];
          if (data.last_activity_date !== today && data.last_activity_date !== yesterdayStr) {
            currentStreak = 0; // streak expired
          }
        }
        setStreak(currentStreak);
        setLongest(data.longest_streak || 0);
        setTotal(data.total_quizzes || 0);
      } else {
        setStreak(0);
        setLongest(0);
        setTotal(0);
      }
      setLoading(false);
    })();
  }, [userId]);

  if (loading || streak === null) return null;

  const bg       = dark ? "#1a1a2e" : "#ffffff";
  const border   = dark ? "#2a2a45" : "#e8e8f0";
  const primary  = dark ? "#e8e6f2" : NAV;
  const muted    = dark ? "#9ca3b0" : "#666";
  const divider  = dark ? "#2a2a45" : "#f0f0f8";

  const isActive = streak > 0;
  const streakBorderColor = isActive ? BLUE : border;
  const streakNumColor = isActive ? "#f97316" : muted;
  const streakEmoji = isActive ? "🔥" : "💤";

  const message = streak === 0
    ? "Start your streak today!"
    : streak === 1
    ? "Streak started! Come back tomorrow to keep it going."
    : "You're on a " + streak + "-day streak! Keep going.";

  const subText = isActive
    ? "Take a quiz every day to maintain your streak."
    : "Complete a quiz today to start your daily streak.";

  return (
    <div style={{ background: bg, border: "1.5px solid " + streakBorderColor, borderRadius: "12px", padding: "20px 24px", marginBottom: "20px", display: "flex", alignItems: "center", gap: "20px", fontFamily: font, boxShadow: isActive ? "0 2px 12px rgba(137,207,240,0.10)" : "none", transition: "all 0.2s" }}>

      {/* Flame + number */}
      <div style={{ textAlign: "center", minWidth: "68px" }}>
        <div style={{ fontSize: "36px", lineHeight: 1 }}>{streakEmoji}</div>
        <div style={{ fontSize: "30px", fontWeight: "700", color: streakNumColor, lineHeight: 1.1, marginTop: "4px" }}>{streak}</div>
        <div style={{ fontSize: "10px", letterSpacing: "1.5px", textTransform: "uppercase", color: muted, marginTop: "2px" }}>Day Streak</div>
      </div>

      {/* Divider */}
      <div style={{ width: "1px", height: "70px", background: divider, flexShrink: 0 }} />

      {/* Text + stats */}
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: "15px", fontWeight: "700", color: primary, marginBottom: "4px" }}>{message}</div>
        <div style={{ fontSize: "13px", color: muted, lineHeight: 1.55, marginBottom: "14px" }}>{subText}</div>

        <div style={{ display: "flex", gap: "24px" }}>
          <div>
            <div style={{ fontSize: "18px", fontWeight: "700", color: primary }}>{longest}</div>
            <div style={{ fontSize: "10px", letterSpacing: "1px", textTransform: "uppercase", color: muted }}>Best Streak</div>
          </div>
          <div>
            <div style={{ fontSize: "18px", fontWeight: "700", color: primary }}>{total}</div>
            <div style={{ fontSize: "10px", letterSpacing: "1px", textTransform: "uppercase", color: muted }}>Total Quizzes</div>
          </div>
        </div>
      </div>
    </div>
  );
}
