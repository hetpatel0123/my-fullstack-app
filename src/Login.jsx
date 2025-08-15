import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "./api";
import { Link } from "react-router-dom";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState({});
  const navigate = useNavigate();

  const errorUsername =
    touched.username && username.trim().length < 3 ? "Min 3 characters" : "";
  const errorPassword =
    touched.password && password.length < 1 ? "Enter your password" : "";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await API.post("/auth/login/", { username, password });
      localStorage.setItem("access", res.data.access);
      localStorage.setItem("refresh", res.data.refresh);
      onLogin?.();
      navigate("/"); // Redirect to dashboard
    } catch {
      setError("Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={sx.page}>
      <div style={sx.wrap}>
        {/* Left: small value prop */}
        <section style={sx.hero}>
          <div style={sx.brand}>
            Het's Auth<span style={{ opacity: 0.7 }}></span>
          </div>
          <h1 style={sx.h1}>Welcome back</h1>
          <p style={sx.p}>
            Pick up where you left off — your projects are waiting.
          </p>
          <ul style={sx.bullets}>
            <li>✓ Distraction-free workspace</li>
            <li>✓ Real-time collaboration</li>
            <li>✓ Data stays private</li>
          </ul>

          <div style={sx.badges}>
            <span style={sx.badge}>🔒 Encrypted</span>
            <span style={sx.badge}>99.9% uptime</span>
            <span style={sx.badge}>No ads</span>
          </div>
        </section>

        {/* Login card */}
        <section style={sx.card}>
          <h2 style={sx.title}>Log in to your account</h2>
          <p style={sx.sub}>Good to see you again.</p>

          <form onSubmit={handleSubmit} style={sx.form} noValidate>
            <label style={sx.label}>
              Username
              <input
                style={{ ...sx.input, ...(errorUsername ? sx.inputErr : {}) }}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, username: true }))}
                placeholder="jane_doe"
                required
              />
              {errorUsername && <span style={sx.err}>{errorUsername}</span>}
            </label>

            <label style={sx.label}>
              Password
              <div style={sx.passWrap}>
                <input
                  type={show ? "text" : "password"}
                  style={{ ...sx.input, ...(errorPassword ? sx.inputErr : {}) }}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, password: true }))}
                  placeholder="Your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShow((s) => !s)}
                  style={sx.showBtn}
                  aria-label={show ? "Hide password" : "Show password"}
                >
                  {show ? "Hide" : "Show"}
                </button>
              </div>
              {errorPassword && <span style={sx.err}>{errorPassword}</span>}
            </label>

            {error && <div style={sx.alert}>{error}</div>}

            <button style={sx.cta} type="submit" disabled={loading}>
              {loading ? "Signing in…" : "Login"}
            </button>

            <div style={sx.rowBetween}>
              <Link to="/forgot" style={sx.link}>Forgot password?</Link>
            </div>
          </form>

          <p style={sx.switch}>
            New here?{" "}
            <a href="/register" style={sx.link}>
              Create an account
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}

/* ---------- styles ---------- */
const cardShadow = "0 10px 30px rgba(16,24,40,.08)";
const border = "1px solid #e9eaf3";

const sx = {
  page: {
    minHeight: "100%",
    background: "transparent",
    fontFamily:
      "Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
  },
  wrap: {
    display: "grid",
    gridTemplateColumns: "1.1fr 1fr",
    gap: 24,
    alignItems: "stretch",
  },
  hero: {
    padding: "28px 24px",
    background: "#fff",
    color: "#0f172a",
    borderRadius: 14,
    border,
    boxShadow: cardShadow,
  },
  brand: { fontWeight: 800, fontSize: 18, letterSpacing: 0.6, marginBottom: 12 },
  h1: { fontSize: "1.9rem", lineHeight: 1.2, margin: "0 0 .4rem" },
  p: { margin: "0 0 12px", color: "#475569" },
  bullets: { margin: "10px 0 14px", paddingLeft: 18, lineHeight: 1.6, color: "#334155" },
  badges: { display: "flex", gap: 10, flexWrap: "wrap" },
  badge: {
    padding: "6px 10px",
    borderRadius: 999,
    background: "#f1f5f9",
    border: "1px solid #e2e8f0",
    fontSize: 12,
    color: "#334155",
  },

  card: {
    padding: "28px 24px",
    background: "#fff",
    color: "#0f172a",
    borderRadius: 14,
    border,
    boxShadow: cardShadow,
  },
  title: { margin: 0, fontSize: "1.4rem", fontWeight: 800, color: "#111827" },
  sub: { margin: "4px 0 18px", color: "#475569" },

  form: { display: "grid", gap: 12 },
  label: { fontSize: 13, color: "#334155", display: "grid", gap: 6 },
  input: {
    padding: "12px 14px",
    borderRadius: 10,
    border: "1px solid #d2d6e0",
    outline: "none",
    background: "#fff",
    color: "#0f172a",
    fontSize: 15,
  },
  inputErr: { borderColor: "#f97316", boxShadow: "0 0 0 3px rgba(249,115,22,.15)" },
  err: { color: "#ea580c", fontSize: 12 },

  passWrap: { position: "relative" },
  showBtn: {
    position: "absolute",
    right: 6,
    top: 6,
    bottom: 6,
    padding: "0 10px",
    borderRadius: 8,
    border: "1px solid #e2e8f0",
    cursor: "pointer",
    background: "#f8fafc",
    color: "#0f172a",
  },

  alert: {
    background: "#fff4f3",
    border: "1px solid #fecaca",
    color: "#b91c1c",
    borderRadius: 10,
    padding: "10px 12px",
    fontSize: 13,
  },

  rowBetween: { display: "flex", justifyContent: "space-between", marginTop: 6 },

  cta: {
    marginTop: 6,
    padding: "12px 14px",
    borderRadius: 10,
    border: "none",
    background: "linear-gradient(90deg,#6e8efb,#a777e3)",
    color: "#fff",
    fontWeight: 800,
    cursor: "pointer",
    transition: "transform .12s ease",
  },

  link: { color: "#6e8efb", textDecoration: "none", fontWeight: 600 },
  switch: { marginTop: 12, textAlign: "center", color: "#475569" },
};
