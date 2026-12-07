import { FormEvent, useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { startLogin } from "@/const";

type Mode = "signin" | "signup" | "forgot" | "reset";
type ApiResult = { error?: string; message?: string };
const field: React.CSSProperties = { width: "100%", padding: "12px 14px", border: "1px solid #d9dfd8", borderRadius: 10, background: "#fff", color: "#17251f", font: "inherit", boxSizing: "border-box" };

export default function Auth() {
  const [location, setLocation] = useLocation();
  const query = new URLSearchParams(window.location.search);
  const resetToken = query.get("token") || "";
  const initialMode: Mode = query.get("mode") === "reset" && resetToken || window.location.pathname === "/reset-password" && resetToken ? "reset" : window.location.pathname === "/signup" ? "signup" : window.location.pathname === "/forgot-password" ? "forgot" : "signin";
  const [mode, setMode] = useState<Mode>(initialMode);
  const [name, setName] = useState(""); const [email, setEmail] = useState(""); const [phone, setPhone] = useState(""); const [identifier, setIdentifier] = useState(""); const [password, setPassword] = useState(""); const [confirmation, setConfirmation] = useState(""); const [busy, setBusy] = useState(false); const [error, setError] = useState(""); const [notice, setNotice] = useState("");
  useEffect(() => { if (query.get("mode") === "reset" && resetToken) setMode("reset"); }, [location]);
  const switchMode = (next: Mode) => { setError(""); setNotice(""); setMode(next); if (next !== "reset") setLocation("/auth"); };
  async function submit(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError(""); setNotice("");
    try {
      let path = "", payload: Record<string,string> = {};
      if (mode === "signin") { path = "/api/auth/signin"; payload = { identifier, password }; }
      if (mode === "signup") { path = "/api/auth/signup"; payload = { name, email, phone, password }; }
      if (mode === "forgot") { path = "/api/auth/forgot-password"; payload = { email }; }
      if (mode === "reset") { if (password !== confirmation) throw new Error("Passwords do not match."); path = "/api/auth/reset-password"; payload = { token: resetToken, password }; }
      const response = await fetch(path, { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json() as ApiResult;
      if (!response.ok) throw new Error(result.error || "Unable to complete this request.");
      if (mode === "signin" || mode === "signup") { window.location.assign("/app"); return; }
      setNotice(result.message || "Request complete.");
      if (mode === "reset") { setPassword(""); setConfirmation(""); switchMode("signin"); setNotice(result.message || "Password updated. Sign in with your new password."); }
    } catch (problem) { setError(problem instanceof Error ? problem.message : "Unable to complete this request."); }
    finally { setBusy(false); }
  }
  const title = mode === "signin" ? "Welcome back" : mode === "signup" ? "Create your account" : mode === "forgot" ? "Reset your password" : "Choose a new password";
  return <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24, background: "#f6f7f2", color: "#19352b", fontFamily: "system-ui, sans-serif" }}><section style={{ width: "min(100%, 430px)", padding: 32, borderRadius: 20, background: "white", boxShadow: "0 18px 60px #183c2c18" }}><Link href="/" style={{ color: "#346b53", textDecoration: "none", fontWeight: 700 }}>← DayVault</Link><h1 style={{ fontSize: 30, margin: "24px 0 8px" }}>{title}</h1><p style={{ color: "#63746b", marginTop: 0 }}>{mode === "signin" ? "Sign in to your private space." : mode === "signup" ? "Keep your everyday things close and secure." : mode === "forgot" ? "Enter your account email to receive a secure, one-time reset link." : "Your reset link is valid for one hour."}</p>
    <form onSubmit={submit} style={{ display: "grid", gap: 14, marginTop: 24 }}>
      {mode === "signup" && <><label style={{ display: "grid", gap: 6 }}>Name<input style={field} autoComplete="name" required maxLength={200} value={name} onChange={e=>setName(e.target.value)}/></label><label style={{ display: "grid", gap: 6 }}>Email<input style={field} type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)}/></label><label style={{ display: "grid", gap: 6 }}>Phone <span style={{ fontWeight: 400, color: "#76857c" }}>(optional)</span><input style={field} type="tel" autoComplete="tel" value={phone} onChange={e=>setPhone(e.target.value)}/></label></>}
      {mode === "signin" && <label style={{ display: "grid", gap: 6 }}>Email or phone<input style={field} autoComplete="username" required value={identifier} onChange={e=>setIdentifier(e.target.value)}/></label>}
      {mode === "forgot" && <label style={{ display: "grid", gap: 6 }}>Email<input style={field} type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)}/></label>}
      {(mode === "signin" || mode === "signup" || mode === "reset") && <label style={{ display: "grid", gap: 6 }}>{mode === "reset" ? "New password" : "Password"}<input style={field} type="password" autoComplete={mode === "signin" ? "current-password" : "new-password"} minLength={10} required value={password} onChange={e=>setPassword(e.target.value)}/>{mode !== "signin" && <small style={{color:"#76857c"}}>At least 10 characters.</small>}</label>}
      {mode === "reset" && <label style={{ display: "grid", gap: 6 }}>Confirm new password<input style={field} type="password" autoComplete="new-password" minLength={10} required value={confirmation} onChange={e=>setConfirmation(e.target.value)}/></label>}
      {error && <p role="alert" style={{ color: "#a33030", margin: 0 }}>{error}</p>}{notice && <p role="status" style={{ color: "#286349", margin: 0 }}>{notice}</p>}
      <button type="submit" disabled={busy} style={{ border: 0, borderRadius: 10, padding: 13, color: "white", background: "#28594a", font: "inherit", fontWeight: 700, cursor: busy ? "wait" : "pointer" }}>{busy ? "Please wait…" : mode === "signin" ? "Sign in" : mode === "signup" ? "Create account" : mode === "forgot" ? "Send reset email" : "Save new password"}</button>
    </form>
    {mode === "signin" && <button onClick={()=>switchMode("forgot")} style={{ border: 0, background: "none", padding: "14px 0", color: "#346b53", cursor: "pointer" }}>Forgot password?</button>}
    {mode !== "reset" && <><div style={{ display: "flex", alignItems: "center", gap: 12, color: "#849087", margin: "12px 0" }}><hr style={{ flex: 1, border: 0, borderTop: "1px solid #e7ebe5" }}/>or<hr style={{ flex: 1, border: 0, borderTop: "1px solid #e7ebe5" }}/></div><button type="button" onClick={()=>startLogin()} style={{ width: "100%", padding: 12, background: "white", border: "1px solid #d9dfd8", borderRadius: 10, font: "inherit", cursor: "pointer" }}>Continue with Manus</button></>}
    <p style={{ textAlign: "center", color: "#6b7c72", margin: "22px 0 0" }}>{mode === "signin" ? <>New to DayVault? <button onClick={()=>switchMode("signup")} style={{ border: 0, background: "none", color: "#286349", fontWeight: 700, cursor: "pointer" }}>Create an account</button></> : mode === "signup" ? <>Already have an account? <button onClick={()=>switchMode("signin")} style={{ border: 0, background: "none", color: "#286349", fontWeight: 700, cursor: "pointer" }}>Sign in</button></> : <button onClick={()=>switchMode("signin")} style={{ border: 0, background: "none", color: "#286349", fontWeight: 700, cursor: "pointer" }}>Back to sign in</button>}</p>
  </section></main>;
}
