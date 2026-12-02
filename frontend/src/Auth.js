import { useState } from "react";
import { supabase } from "./supabaseClient";

const font = "'Palatino Linotype', Palatino, 'Book Antiqua', Georgia, serif";
const sans = "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";

export default function Auth({ onClose, dark = false }) {
  const [tab, setTab] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const bg      = dark ? "#1a1a2e" : "#ffffff";
  const border  = dark ? "#2a2a45" : "#d0cfc8";
  const primary = dark ? "#e8e6f2" : "#1a1a2e";
  const muted   = dark ? "#9ca3b0" : "#666";
  const inputBg = dark ? "#111125" : "#fafaf8";

  const inputStyle = {
    width: "100%", padding: "11px 14px",
    background: inputBg, border: `1.5px solid ${border}`, borderRadius: "6px",
    color: primary, fontSize: "14px", fontFamily: sans, outline: "none",
    boxSizing: "border-box", marginBottom: "12px", transition: "border-color 0.15s",
  };
  const btnPrimary = {
    width: "100%", padding: "12px", background: dark ? "#e8e6f2" : "#1a1a2e",
    border: "none", borderRadius: "6px", color: dark ? "#0f0f1a" : "#ffffff",
    fontSize: "14px", fontWeight: "600", cursor: "pointer", fontFamily: font,
    marginBottom: "10px",
  };

  const handleLogin = async () => {
    setLoading(true); setError("");
    const { error: e } = await supabase.auth.signInWithPassword({ email, password });
    if (e) setError(e.message);
    else onClose();
    setLoading(false);
  };

  const handleSignup = async () => {
    if (!name.trim()) { setError("Please enter your name."); return; }
    if (password.length < 6) { setError("Password must be at least 6 characters."); return; }
    setLoading(true); setError("");
    const { error: e } = await supabase.auth.signUp({
      email, password,
      options: { data: { full_name: name } },
    });
    if (e) setError(e.message);
    else setMessage("Check your email for a confirmation link!");
    setLoading(false);
  };

  const handleGoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.origin },
    });
  };

  const switchTab = (t) => { setTab(t); setError(""); setMessage(""); };

  return (
    <div
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.65)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: "20px" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div style={{ background: bg, borderRadius: "12px", padding: "32px", width: "100%", maxWidth: "380px", border: `1px solid ${border}`, position: "relative", boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }}>

        {/* Close */}
        <button onClick={onClose} style={{ position: "absolute", top: "16px", right: "16px", background: "none", border: "none", cursor: "pointer", fontSize: "18px", color: muted, lineHeight: 1 }}>✕</button>

        {/* Branding */}
        <div style={{ fontFamily: font, fontSize: "20px", fontWeight: "700", color: primary, marginBottom: "4px" }}>MockMate</div>
        <div style={{ fontFamily: sans, fontSize: "13px", color: muted, marginBottom: "24px" }}>
          {tab === "login" ? "Welcome back — log in to your account" : "Create your free account"}
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", border: `1.5px solid ${border}`, borderRadius: "6px", overflow: "hidden", marginBottom: "22px" }}>
          {[["login", "Log In"], ["signup", "Sign Up"]].map(([t, label]) => (
            <button key={t} onClick={() => switchTab(t)}
              style={{ flex: 1, padding: "9px", background: tab === t ? primary : "transparent", color: tab === t ? (dark ? "#0f0f1a" : "#fff") : muted, border: "none", cursor: "pointer", fontFamily: sans, fontSize: "13px", fontWeight: tab === t ? "600" : "400", transition: "all 0.15s" }}>
              {label}
            </button>
          ))}
        </div>

        {/* Success message */}
        {message ? (
          <div style={{ padding: "18px", background: dark ? "#0f2a1a" : "#f0faf4", border: "1px solid #22c55e", borderRadius: "8px", color: dark ? "#4ade80" : "#166534", fontSize: "14px", fontFamily: sans, textAlign: "center", lineHeight: 1.65 }}>
            ✉️ {message}
            <div style={{ marginTop: "12px" }}>
              <button onClick={onClose} style={{ ...btnPrimary, marginBottom: 0 }}>Done</button>
            </div>
          </div>
        ) : (
          <>
            {tab === "signup" && (
              <input style={inputStyle} placeholder="Your name" value={name} onChange={e => setName(e.target.value)} />
            )}
            <input style={inputStyle} type="email" placeholder="Email address" value={email} onChange={e => setEmail(e.target.value)} />
            <input style={inputStyle} type="password" placeholder="Password (min. 6 characters)" value={password}
              onChange={e => setPassword(e.target.value)}
              onKeyDown={e => e.key === "Enter" && (tab === "login" ? handleLogin() : handleSignup())} />

            {error && (
              <div style={{ color: "#c0392b", fontSize: "12px", fontFamily: sans, marginBottom: "10px", padding: "8px 12px", background: dark ? "#2a1515" : "#fdf0ee", border: `1px solid ${dark ? "#5a2a2a" : "#f0c0b8"}`, borderRadius: "6px" }}>
                {error}
              </div>
            )}

            <button style={btnPrimary} onClick={tab === "login" ? handleLogin : handleSignup} disabled={loading}>
              {loading ? "Please wait..." : tab === "login" ? "Log In" : "Create Free Account"}
            </button>

            {/* Divider */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px", margin: "4px 0 12px" }}>
              <div style={{ flex: 1, height: "1px", background: border }} />
              <span style={{ fontSize: "11px", color: muted, fontFamily: sans }}>or</span>
              <div style={{ flex: 1, height: "1px", background: border }} />
            </div>

            {/* Google */}
            <button onClick={handleGoogle}
              style={{ width: "100%", padding: "11px", background: "transparent", border: `1.5px solid ${border}`, borderRadius: "6px", color: primary, fontSize: "14px", cursor: "pointer", fontFamily: sans, display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", transition: "border-color 0.15s" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Continue with Google
            </button>

            {tab === "login" && (
              <div style={{ textAlign: "center", marginTop: "14px" }}>
                <button onClick={async () => {
                  if (!email) { setError("Enter your email address first."); return; }
                  setLoading(true);
                  const { error: e } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin });
                  setLoading(false);
                  if (e) setError(e.message);
                  else setMessage("Password reset email sent — check your inbox.");
                }}
                  style={{ background: "none", border: "none", color: muted, fontSize: "12px", cursor: "pointer", fontFamily: sans, textDecoration: "underline" }}>
                  Forgot password?
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
