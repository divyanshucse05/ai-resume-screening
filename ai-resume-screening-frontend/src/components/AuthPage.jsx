import { useState } from "react";
import { ArrowLeft, KeyRound, ShieldCheck, Sparkles, UserCheck } from "lucide-react";
import { api, setAuthToken } from "../api/client";

export default function AuthPage({ portal, onSuccess, onBack, onSwitchPortal }) {
  const isAdmin = portal === "admin";
  const [mode, setMode] = useState("login"); // "login" | "register" (candidate only)
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res =
        !isAdmin && mode === "register"
          ? await api.registerCandidate({ name, email, password })
          : await api.login({ email, password, role: portal });

      setAuthToken(res.token);
      onSuccess(res.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  function fillDemoAdmin() {
    setEmail("admin@talentpulse.ai");
    setPassword("Admin@123");
    setError("");
  }

  return (
    <div className="auth-shell">
      <div className="auth-card">
        <div className="auth-top">
          <button type="button" className="btn btn-secondary btn-sm" onClick={onBack}>
            <ArrowLeft size={14} /> Welcome Page
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setError("");
              setMode("login");
              onSwitchPortal(isAdmin ? "candidate" : "admin");
            }}
          >
            {isAdmin ? "Switch to Candidate Login" : "Switch to Admin Login"}
          </button>
        </div>

        <div className="auth-header">
          <div className={`portal-icon ${isAdmin ? "admin" : "candidate"}`}>
            {isAdmin ? <ShieldCheck size={24} /> : <UserCheck size={24} />}
          </div>
          <div>
            <h2>{isAdmin ? "Admin / Recruiter Login" : "Candidate Portal"}</h2>
            <p>
              {isAdmin
                ? "Sign in to manage job roles, screen resumes, and shortlist candidates."
                : mode === "register"
                ? "Create your candidate account to apply and track AI screening results."
                : "Sign in to browse open jobs, upload your resume, and check status."}
            </p>
          </div>
        </div>

        {!isAdmin && (
          <div className="tabs" style={{ width: "100%", display: "flex" }}>
            <button
              type="button"
              className={`tab ${mode === "login" ? "active" : ""}`}
              style={{ flex: 1 }}
              onClick={() => {
                setMode("login");
                setError("");
              }}
            >
              Candidate Login
            </button>
            <button
              type="button"
              className={`tab ${mode === "register" ? "active" : ""}`}
              style={{ flex: 1 }}
              onClick={() => {
                setMode("register");
                setError("");
              }}
            >
              New Candidate Sign Up
            </button>
          </div>
        )}

        {error && <div className="alert alert-error" style={{ marginBottom: 0 }}>{error}</div>}

        <form className="stack" onSubmit={handleSubmit}>
          {!isAdmin && mode === "register" && (
            <div className="field">
              <label>Full Name *</label>
              <input
                className="input"
                required
                placeholder="e.g., Aarav Sharma"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          )}

          <div className="field">
            <label>Email Address *</label>
            <input
              type="email"
              className="input"
              required
              placeholder={isAdmin ? "admin@talentpulse.ai" : "you@example.com"}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="field">
            <label>Password *</label>
            <input
              type="password"
              className="input"
              required
              minLength={6}
              placeholder="Minimum 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={submitting}>
            <KeyRound size={16} />
            {submitting
              ? "Please wait..."
              : isAdmin
              ? "Sign In as Admin"
              : mode === "register"
              ? "Create Candidate Account"
              : "Sign In as Candidate"}
          </button>
        </form>

        {isAdmin && (
          <div className="demo-creds">
            <div>
              <strong>Default Admin Demo:</strong> <code>admin@talentpulse.ai</code> /{" "}
              <code>Admin@123</code>
            </div>
            <button type="button" className="btn btn-secondary btn-sm" onClick={fillDemoAdmin}>
              <Sparkles size={13} /> Fill
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
