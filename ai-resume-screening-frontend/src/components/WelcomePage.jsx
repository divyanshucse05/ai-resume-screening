import { ArrowRight, Briefcase, CheckCircle2, ShieldCheck, Sparkles, UserCheck } from "lucide-react";

export default function WelcomePage({ health, openJobsCount, onSelectPortal }) {
  return (
    <div className="welcome-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">
            <Sparkles size={20} />
          </div>
          <div>
            <h1>TalentPulse AI</h1>
            <p>AI Resume Screening & Candidate Shortlisting (MERN + LLM)</p>
          </div>
        </div>

        <div className="status-pills">
          <span className={`pill ${health?.status === "ok" ? "ok" : "err"}`}>
            API: {health?.status === "ok" ? "Online" : "Offline"}
          </span>
          <span className={`pill ${health?.database === "connected" ? "ok" : "warn"}`}>
            MongoDB: {health?.database || "checking"}
          </span>
          <span className="pill">LLM: {health?.llmProvider || "ready"}</span>
        </div>
      </header>

      <main className="welcome-main">
        <section className="hero-card">
          <span className="hero-badge">
            <Sparkles size={14} /> Powered by MERN Stack & Gemini AI
          </span>
          <h2 className="hero-title">
            Smart Resume Screening & Instant Candidate Shortlisting
          </h2>
          <p className="hero-subtitle">
            Upload PDF or text resumes, match candidates against real job requirements using LLM
            intelligence, and manage shortlists from dedicated Candidate and Admin portals.
          </p>

          <div className="portal-grid">
            <div className="portal-card">
              <div className="portal-icon candidate">
                <UserCheck size={24} />
              </div>
              <h3>Candidate Portal</h3>
              <p>
                Browse {openJobsCount} open role{openJobsCount === 1 ? "" : "s"}, upload your
                resume for instant AI feedback, and track your application status.
              </p>
              <button
                className="btn btn-primary"
                style={{ width: "100%" }}
                onClick={() => onSelectPortal("candidate")}
              >
                Candidate Login / Sign Up <ArrowRight size={16} />
              </button>
            </div>

            <div className="portal-card">
              <div className="portal-icon admin">
                <ShieldCheck size={24} />
              </div>
              <h3>Admin / Recruiter Portal</h3>
              <p>
                Create job postings, batch-screen uploaded resumes with Gemini AI, auto-shortlist top
                talent, and export reports.
              </p>
              <button
                className="btn btn-indigo"
                style={{ width: "100%" }}
                onClick={() => onSelectPortal("admin")}
              >
                Admin Login <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </section>

        <section className="feature-strip">
          <div className="feature-item">
            <Briefcase size={18} />
            <div>
              <strong>Role-Based Portals</strong>
              <span>Separate login flows and side-menu dashboards for candidates and admins</span>
            </div>
          </div>
          <div className="feature-item">
            <Sparkles size={18} />
            <div>
              <strong>LLM Match Scoring</strong>
              <span>Extracts PDF skills, calculates 0–100% fit score, strengths, and gaps</span>
            </div>
          </div>
          <div className="feature-item">
            <CheckCircle2 size={18} />
            <div>
              <strong>Automated Shortlisting</strong>
              <span>Auto-shortlists candidates meeting cutoff thresholds with CSV export</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
