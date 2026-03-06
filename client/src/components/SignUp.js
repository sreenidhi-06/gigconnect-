import { useState } from "react";
import { registerUser } from "../api"; // ✅ FIXED: was "../api"

const ROLES = [
  {
    id: "client",
    label: "Client",
    icon: "💼",
    tagline: "Post jobs & hire talent",
    desc: "Find skilled workers for your projects",
  },
  {
    id: "worker",
    label: "Worker",
    icon: "🔧",
    tagline: "Find gigs & get paid",
    desc: "Browse jobs and grow your freelance career",
  },
];

export default function SignUp() {
  const [role, setRole] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!role) return setError("Please select a role to continue.");
    if (form.password !== form.confirm) return setError("Passwords do not match.");
    if (form.password.length < 6) return setError("Password must be at least 6 characters.");

    setLoading(true);
    try {
      await registerUser({ ...form, role });
      setSuccess(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div style={styles.page}>
        <div style={styles.successCard}>
          <div style={styles.successIcon}>✓</div>
          <h2 style={styles.successTitle}>You're in!</h2>
          <p style={styles.successSub}>
            Account created as a <strong>{role}</strong>. Welcome to GigConnect.
          </p>
          <a href="/login" style={styles.loginLink}>Go to Login →</a>
        </div>
        <style>{css}</style>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <style>{css}</style>

      {/* Background grid */}
      <div style={styles.gridBg} aria-hidden />

      <div style={styles.container}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.logo}>
            <span style={styles.logoIcon}>⚡</span>
            <span style={styles.logoText}>GigConnect</span>
          </div>
          <h1 style={styles.headline}>Create your account</h1>
          <p style={styles.sub}>Join thousands of clients and workers on the marketplace.</p>
        </div>

        {/* Role Picker */}
        <div style={styles.roleSection}>
          <p style={styles.roleLabel}>I am a —</p>
          <div style={styles.roleGrid}>
            {ROLES.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setRole(r.id)}
                style={{
                  ...styles.roleCard,
                  ...(role === r.id ? styles.roleCardActive : {}),
                }}
                className="role-card"
              >
                <span style={styles.roleCardIcon}>{r.icon}</span>
                <span style={styles.roleCardLabel}>{r.label}</span>
                <span style={styles.roleCardTagline}>{r.tagline}</span>
                <span style={styles.roleCardDesc}>{r.desc}</span>
                {role === r.id && <span style={styles.roleCheck}>✓</span>}
              </button>
            ))}
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={styles.form} noValidate>
          <div style={styles.fieldRow}>
            <Field label="Full Name" name="name" type="text" value={form.name} onChange={handleChange} placeholder="Jane Smith" />
            <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="jane@email.com" />
          </div>
          <div style={styles.fieldRow}>
            <Field label="Password" name="password" type="password" value={form.password} onChange={handleChange} placeholder="Min. 6 characters" />
            <Field label="Confirm Password" name="confirm" type="password" value={form.confirm} onChange={handleChange} placeholder="Repeat password" />
          </div>

          {error && <div style={styles.errorBox}>⚠ {error}</div>}

          <button
            type="submit"
            disabled={loading}
            style={{ ...styles.submitBtn, ...(loading ? styles.submitBtnLoading : {}) }}
            className="submit-btn"
          >
            {loading ? (
              <span style={styles.spinner} className="spinner" />
            ) : (
              <>Create Account {role ? `as ${ROLES.find(r => r.id === role)?.label}` : ""} →</>
            )}
          </button>

          <p style={styles.loginNote}>
            Already have an account? <a href="/login" style={styles.loginAnchor}>Sign in</a>
          </p>
        </form>
      </div>
    </div>
  );
}

function Field({ label, name, type, value, onChange, placeholder }) {
  return (
    <div style={styles.field}>
      <label style={styles.fieldLabel}>{label}</label>
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required
        style={styles.input}
        className="gig-input"
      />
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
  success: "#4ade80",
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
    maxWidth: "580px",
    background: C.surface,
    border: `1px solid ${C.border}`,
    borderRadius: "20px",
    padding: "44px 40px",
    position: "relative",
    zIndex: 1,
    boxShadow: "0 0 60px rgba(245,197,66,0.05), 0 24px 80px rgba(0,0,0,0.6)",
  },
  header: { marginBottom: "32px", textAlign: "center" },
  logo: { display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", marginBottom: "20px" },
  logoIcon: { fontSize: "22px" },
  logoText: {
    fontSize: "18px",
    fontWeight: "700",
    color: C.accent,
    letterSpacing: "0.04em",
    fontFamily: "'DM Mono', monospace",
  },
  headline: { fontSize: "26px", fontWeight: "700", color: C.text, margin: "0 0 8px", letterSpacing: "-0.02em" },
  sub: { fontSize: "14px", color: C.muted, margin: 0 },

  // Role picker
  roleSection: { marginBottom: "28px" },
  roleLabel: { fontSize: "12px", fontWeight: "600", color: C.muted, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "12px" },
  roleGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" },
  roleCard: {
    background: "transparent",
    border: `1.5px solid ${C.border}`,
    borderRadius: "12px",
    padding: "18px 16px",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    textAlign: "left",
    position: "relative",
    transition: "all 0.18s ease",
    color: C.text,
  },
  roleCardActive: {
    border: `1.5px solid ${C.accent}`,
    background: C.accentDim,
    boxShadow: `0 0 0 1px ${C.accent}22`,
  },
  roleCardIcon: { fontSize: "22px", marginBottom: "4px" },
  roleCardLabel: { fontSize: "16px", fontWeight: "700", color: C.text },
  roleCardTagline: { fontSize: "12px", fontWeight: "600", color: C.accent },
  roleCardDesc: { fontSize: "12px", color: C.muted, marginTop: "2px" },
  roleCheck: {
    position: "absolute",
    top: "12px",
    right: "12px",
    background: C.accent,
    color: "#000",
    borderRadius: "50%",
    width: "20px",
    height: "20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "11px",
    fontWeight: "800",
  },

  // Form
  form: { display: "flex", flexDirection: "column", gap: "16px" },
  fieldRow: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" },
  field: { display: "flex", flexDirection: "column", gap: "6px" },
  fieldLabel: { fontSize: "12px", fontWeight: "600", color: C.muted, textTransform: "uppercase", letterSpacing: "0.08em" },
  input: {
    background: C.bg,
    border: `1.5px solid ${C.border}`,
    borderRadius: "8px",
    color: C.text,
    fontSize: "14px",
    padding: "11px 14px",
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

  loginNote: { textAlign: "center", fontSize: "13px", color: C.muted, margin: "4px 0 0" },
  loginAnchor: { color: C.accent, textDecoration: "none", fontWeight: "600" },

  // Success
  successCard: {
    background: C.surface,
    border: `1px solid ${C.border}`,
    borderRadius: "20px",
    padding: "60px 40px",
    textAlign: "center",
    zIndex: 1,
    position: "relative",
  },
  successIcon: {
    width: "60px", height: "60px", borderRadius: "50%",
    background: "rgba(74,222,128,0.12)", border: "2px solid #4ade80",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: "26px", color: C.success, margin: "0 auto 20px",
  },
  successTitle: { fontSize: "28px", fontWeight: "700", color: C.text, margin: "0 0 8px" },
  successSub: { fontSize: "15px", color: C.muted, margin: "0 0 24px" },
  loginLink: { color: C.accent, fontWeight: "700", textDecoration: "none", fontSize: "15px" },
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Mono:wght@500;600;700&display=swap');
  * { box-sizing: border-box; }
  .role-card:hover {
    border-color: ${C.borderHover} !important;
    transform: translateY(-2px);
  }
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
  .spinner {
    animation: spin 0.7s linear infinite;
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  @media (max-width: 520px) {
    .field-row { grid-template-columns: 1fr !important; }
  }
`;
