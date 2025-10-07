import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "./api";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState({});
  const navigate = useNavigate();   // 👈 for redirect

  const strength = useMemo(() => {
    let s = 0;
    if (password.length >= 8) s++;
    if (/[A-Z]/.test(password)) s++;
    if (/[a-z]/.test(password)) s++;
    if (/\d/.test(password)) s++;
    if (/[^A-Za-z0-9]/.test(password)) s++;
    return s;
  }, [password]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");
    try {
      await API.post("/auth/register/", { username, email, password });
      setMsg("✅ Registered successfully!");
      setUsername(""); 
      setEmail(""); 
      setPassword("");
      setTouched({});   // ✅ reset touched so red texts disappear
      navigate("/login"); // ✅ redirect immediately
    } catch {
      setMsg("❌ Could not register. Check your details and try again.");
    } finally {
      setLoading(false);
    }
  };

  const errorEmail =
    touched.email && !/^\S+@\S+\.\S+$/.test(email) ? "Enter a valid email" : "";
  const errorUsername =
    touched.username && username.trim().length < 3 ? "Min 3 characters" : "";
  const errorPassword =
    touched.password && password.length < 8 ? "Use 8+ characters" : "";

  const strengthLabel = ["Too weak", "Weak", "Fair", "Good", "Strong", "Great"][strength];

  return (
    <div style={sx.page}>
      <div style={sx.wrap}>
        <section style={sx.hero}>
          <div style={sx.brand}>Het's Auth<span style={{opacity:.7}}></span></div>
          <h1 style={sx.h1}>Join free. Get more done.</h1>
          <p style={sx.p}>Create projects, collaborate in real time, and track progress.</p>

          <ul style={sx.bullets}>
            <li>✓ Unlimited personal projects</li>
            <li>✓ Real-time updates</li>
            <li>✓ Privacy-first</li>
          </ul>

          <div style={sx.badges}>
            <span style={sx.badge}>🔒 SSL</span>
            <span style={sx.badge}>GDPR</span>
            <span style={sx.badge}>No spam</span>
          </div>
        </section>

        <section style={sx.card}>
          <h2 style={sx.title}>Create your account</h2>
          <p style={sx.sub}>It takes less than a minute.</p>

          <form onSubmit={handleSubmit} style={sx.form} noValidate>
            <label style={sx.label}>
              Username
              <input
                style={{ ...sx.input, ...(errorUsername ? sx.inputErr : {}) }}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onBlur={() => setTouched(t => ({...t, username:true}))}
                placeholder="jane_doe"
                required
              />
              {errorUsername && <span style={sx.err}>{errorUsername}</span>}
            </label>

            <label style={sx.label}>
              Email
              <input
                type="email"
                style={{ ...sx.input, ...(errorEmail ? sx.inputErr : {}) }}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={() => setTouched(t => ({...t, email:true}))}
                placeholder="you@example.com"
                required
              />
              {errorEmail && <span style={sx.err}>{errorEmail}</span>}
            </label>

            <label style={sx.label}>
              Password
              <div style={sx.passWrap}>
                <input
                  type={show ? "text" : "password"}
                  style={{ ...sx.input, ...(errorPassword ? sx.inputErr : {}) }}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onBlur={() => setTouched(t => ({...t, password:true}))}
                  placeholder="At least 8 characters"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShow(s => !s)}
                  style={sx.showBtn}
                >
                  {show ? "Hide" : "Show"}
                </button>
              </div>

              {/* strength meter */}
              <div style={sx.meter}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} style={{
                    ...sx.meterBar,
                    opacity: i < strength ? 1 : .25
                  }}/>
                ))}
                <span style={sx.meterLabel}>{strengthLabel}</span>
              </div>

              {errorPassword && <span style={sx.err}>{errorPassword}</span>}
            </label>

            <button style={sx.cta} type="submit" disabled={loading}>
              {loading ? "Creating..." : "Create account"}
            </button>

            <p style={sx.legal}>
              By signing up, you agree to our <a href="#" style={sx.link}>Terms</a> and{" "}
              <a href="#" style={sx.link}>Privacy</a>.
            </p>
          </form>

          {msg && <p style={sx.feedback}>{msg}</p>}

          <p style={sx.switch}>
            Already have an account? <a href="/login" style={sx.link}>Log in</a>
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
  brand: { fontWeight: 800, fontSize: 18, letterSpacing: .6, marginBottom: 12 },
  h1: { fontSize: "1.9rem", lineHeight: 1.2, margin: "0 0 .4rem" },
  p: { margin: "0 0 12px", color: "#475569" },
  bullets: { margin: "10px 0 14px", paddingLeft: 18, lineHeight: 1.6, color: "#334155" },
  badges: { display: "flex", gap: 10, marginTop: 12, flexWrap: "wrap" },
  badge: { padding: "6px 10px", borderRadius: 999, background: "#f1f5f9", border: "1px solid #e2e8f0", fontSize: 12, color: "#334155" },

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
    fontSize: 15
  },
  inputErr: { borderColor: "#f97316", boxShadow: "0 0 0 3px rgba(249,115,22,.15)" },
  err: { color: "#ea580c", fontSize: 12 },

  passWrap: { position: "relative" },
  showBtn: {
    position: "absolute", right: 6, top: 6, bottom: 6,
    padding: "0 10px", borderRadius: 8, border: "1px solid #e2e8f0",
    cursor: "pointer", background: "#f8fafc", color: "#0f172a"
  },

  meter: { display: "flex", alignItems: "center", gap: 6, marginTop: 6 },
  meterBar: { height: 6, width: 28, borderRadius: 6, background: "linear-gradient(90deg,#6e8efb,#a777e3)" },
  meterLabel: { fontSize: 12, color: "#475569" },

  cta: {
    marginTop: 6,
    padding: "12px 14px",
    borderRadius: 10,
    border: "none",
    background: "linear-gradient(90deg,#6e8efb,#a777e3)",
    color: "#fff", fontWeight: 800, cursor: "pointer",
  },
  legal: { fontSize: 12, color: "#64748b", textAlign: "center", marginTop: 6 },
  link: { color: "#6e8efb", textDecoration: "none", fontWeight: 600 },
  feedback: { marginTop: 10, textAlign: "center", color: "#0f172a" },
  switch: { marginTop: 10, textAlign: "center", color: "#475569" }
};
