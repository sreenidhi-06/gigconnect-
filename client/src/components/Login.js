import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api";

export default function Login() {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
   try {
  const data = await loginUser(email, password);
  localStorage.setItem("token", data.token);
  localStorage.setItem("role", data.user.role);          // ✅ changed
  localStorage.setItem("user", JSON.stringify(data.user));
  navigate(data.user.role === "client" ? "/client-dashboard" : "/dashboard");  // ✅ changed
    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <style>{css}</style>
      <div style={styles.gridBg} aria-hidden />

      <div style={styles.container}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.logo}>
            <span style={styles.logoIcon}>⚡</span>
            <span style={styles.logoText}>GigConnect</span>
          </div>
          <h1 style={styles.headline}>Welcome back</h1>
          <p style={styles.sub}>Sign in to your account to continue.</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={styles.form} noValidate>
          <div style={styles.field}>
            <label style={styles.fieldLabel}>Email</label>
            <input
              type="email"
              placeholder="jane@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={styles.input}
              className="gig-input"
            />
          </div>

          <div style={styles.field}>
            <label style={styles.fieldLabel}>Password</label>
            <input
              type="password"
              placeholder="Your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={styles.input}
              className="gig-input"
            />
          </div>

          {error && <div style={styles.errorBox}>⚠ {error}</div>}

          <button
            type="submit"
            disabled={loading}
            style={{ ...styles.submitBtn, ...(loading ? styles.submitBtnLoading : {}) }}
            className="submit-btn"
          >
            {loading ? <span style={styles.spinner} className="spinner" /> : "Sign In →"}
          </button>

          <p style={styles.signupNote}>
            Don't have an account?{" "}
            <a href="/signup" style={styles.signupAnchor}>Create one</a>
          </p>
        </form>
      </div>
    </div>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const C = {
  bg: "#0a0a0f",
  surface: "#13131a",
  border: "#1e1e2e",
  borderHover: "#3b3b55",
  accent: "#f5c542",
  accentDim: "rgba(245,197,66,0.12)",
  text: "#f0f0f5",
  muted: "#7070a0",
  error: "#ff6b6b",
};

const styles = {
  page: {
    minHeight: "100vh",
    background: C.bg,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'DM Sans', sans-serif",
    padding: "40px 16px",
    position: "relative",
    overflow: "hidden",
  },
  gridBg: {
    position: "fixed",
    inset: 0,
    backgroundImage: `
      linear-gradient(rgba(245,197,66,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(245,197,66,0.04) 1px, transparent 1px)
    `,
    backgroundSize: "48px 48px",
    pointerEvents: "none",
    zIndex: 0,
  },
  container: {
    width: "100%",
    maxWidth: "440px",
    background: C.surface,
    border: `1px solid ${C.border}`,
    borderRadius: "20px",
    padding: "44px 40px",
    position: "relative",
    zIndex: 1,
    boxShadow: "0 0 60px rgba(245,197,66,0.05), 0 24px 80px rgba(0,0,0,0.6)",
  },
  header: { marginBottom: "32px", textAlign: "center" },
  logo: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    marginBottom: "20px",
  },
  logoIcon: { fontSize: "22px" },
  logoText: {
    fontSize: "18px",
    fontWeight: "700",
    color: C.accent,
    letterSpacing: "0.04em",
    fontFamily: "'DM Mono', monospace",
  },
  headline: {
    fontSize: "26px",
    fontWeight: "700",
    color: C.text,
    margin: "0 0 8px",
    letterSpacing: "-0.02em",
  },
  sub: { fontSize: "14px", color: C.muted, margin: 0 },

  form: { display: "flex", flexDirection: "column", gap: "18px" },
  field: { display: "flex", flexDirection: "column", gap: "6px" },
  fieldLabel: {
    fontSize: "12px",
    fontWeight: "600",
    color: C.muted,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
  },
  input: {
    background: C.bg,
    border: `1.5px solid ${C.border}`,
    borderRadius: "8px",
    color: C.text,
    fontSize: "14px",
    padding: "12px 14px",
    outline: "none",
    transition: "border-color 0.15s",
    fontFamily: "inherit",
    width: "100%",
    boxSizing: "border-box",
  },
  errorBox: {
    background: "rgba(255,107,107,0.1)",
    border: "1px solid rgba(255,107,107,0.3)",
    color: C.error,
    borderRadius: "8px",
    padding: "10px 14px",
    fontSize: "13px",
  },
  submitBtn: {
    background: C.accent,
    color: "#000",
    border: "none",
    borderRadius: "10px",
    padding: "14px",
    fontSize: "15px",
    fontWeight: "700",
    cursor: "pointer",
    transition: "all 0.18s ease",
    fontFamily: "inherit",
    letterSpacing: "0.01em",
    marginTop: "4px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "50px",
  },
  submitBtnLoading: { opacity: 0.7, cursor: "not-allowed" },
  spinner: {
    width: "18px",
    height: "18px",
    border: "2.5px solid #00000040",
    borderTop: "2.5px solid #000",
    borderRadius: "50%",
    display: "inline-block",
  },
  signupNote: {
    textAlign: "center",
    fontSize: "13px",
    color: C.muted,
    margin: "4px 0 0",
  },
  signupAnchor: {
    color: C.accent,
    textDecoration: "none",
    fontWeight: "600",
  },
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Mono:wght@500;600;700&display=swap');
  * { box-sizing: border-box; }
  .gig-input:focus {
    border-color: ${C.accent} !important;
    box-shadow: 0 0 0 3px ${C.accentDim};
  }
  .gig-input::placeholder { color: ${C.muted}; }
  .submit-btn:hover:not(:disabled) {
    background: #ffd966 !important;
    transform: translateY(-1px);
    box-shadow: 0 8px 24px rgba(245,197,66,0.3);
  }
  .spinner { animation: spin 0.7s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }
`;
