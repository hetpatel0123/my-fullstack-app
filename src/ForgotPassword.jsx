// src/ForgotPassword.jsx
import { useState } from "react";
import { Link } from "react-router-dom";

export default function ForgotPassword() {
  const [open, setOpen] = useState(null);
  const toggle = (i) => setOpen((v) => (v === i ? null : i));

  return (
    <div style={sx.page}>
      {/* Hero / Apology */}
      <section style={sx.hero}>
        <div style={sx.badge}>Notice</div>
        <h1 style={sx.h1}>Password reset isn’t available right now</h1>
        <p style={sx.lead}>
          We get it — that’s not ideal. Our small team at <strong>HetTech.Ltd</strong> is
          rolling out password reset carefully to keep your account safe.
        </p>

        <div style={sx.actions}>
          <Link to="/register" style={sx.cta}>Create a new account</Link>
          <Link to="/login" style={sx.ghost}>Back to login</Link>
        </div>

        <p style={sx.micro}>
          Tip: use a password manager so sign-ins stay easy going forward.
        </p>
      </section>

      {/* What you can do now */}
      <section style={sx.card}>
        <h2 style={sx.h2}>What you can do right now</h2>
        <ul style={sx.list}>
          <li>
            <span style={sx.bullet}>1</span>
            <div>
              <strong>Create a new account</strong> with a different email and continue your work.
            </div>
          </li>
          <li>
            <span style={sx.bullet}>2</span>
            <div>
              <strong>Need help?</strong> Email us at{" "}
              <a href="mailto:support@hette.ch" style={sx.link}>het.patel.5811@gmail.com</a> — we’ll respond quickly.
            </div>
          </li>
          <li>
            <span style={sx.bullet}>3</span>
            <div>
              <strong>Coming soon:</strong> a secure, one-click reset link by email. See the timeline below.
            </div>
          </li>
        </ul>
      </section>

      {/* Timeline / Status */}
      <section style={sx.card}>
        <h2 style={sx.h2}>Status & timeline</h2>
        <div style={sx.timeline}>
          <div style={{...sx.step, ...sx.stepDone}}>
            <div style={sx.stepIcon}>✓</div>
            <div>
              <div style={sx.stepTitle}>Design & security review</div>
              <div style={sx.stepText}>Completed — tokens, rate limits, and expiry rules defined.</div>
            </div>
          </div>

          <div style={{...sx.step, ...sx.stepActive}}>
            <div style={sx.stepIcon}>●</div>
            <div>
              <div style={sx.stepTitle}>Implementation</div>
              <div style={sx.stepText}>In progress — backend API + email templates.</div>
            </div>
          </div>

          <div style={sx.step}>
            <div style={sx.stepIcon}>○</div>
            <div>
              <div style={sx.stepTitle}>Rollout</div>
              <div style={sx.stepText}>Gradual release after QA & security checks.</div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={sx.card}>
        <h2 style={sx.h2}>Frequently asked questions</h2>

        <div style={sx.faqItem}>
          <button style={sx.faqBtn} onClick={() => toggle(0)} aria-expanded={open===0}>
            Why not enable it immediately?
            <span style={sx.chev}>{open===0 ? "–" : "+"}</span>
          </button>
          {open===0 && (
            <div style={sx.faqBody}>
              Password reset is one of the most attacked features on the web. We’re enforcing
              token security, strict expirations, abuse protection, and clear user messaging
              before turning it on.
            </div>
          )}
        </div>

        <div style={sx.faqItem}>
          <button style={sx.faqBtn} onClick={() => toggle(1)} aria-expanded={open===1}>
            Will my old account be lost?
            <span style={sx.chev}>{open===1 ? "–" : "+"}</span>
          </button>
          {open===1 && (
            <div style={sx.faqBody}>
              No. Your account is intact. If you need help accessing it, contact{" "}
              <a href="mailto:support@hette.ch" style={sx.link}>support@hette.ch</a> and we’ll assist.
            </div>
          )}
        </div>

        <div style={sx.faqItem}>
          <button style={sx.faqBtn} onClick={() => toggle(2)} aria-expanded={open===2}>
            What’s the best workaround?
            <span style={sx.chev}>{open===2 ? "–" : "+"}</span>
          </button>
          {open===2 && (
            <div style={sx.faqBody}>
              Create a new account with another email now, then later you can keep using it
              or merge data with our help.
            </div>
          )}
        </div>
      </section>

      {/* Contact box */}
      <section style={sx.contact}>
        <div style={sx.contactInner}>
          <div style={sx.contactTitle}>We’re here to help</div>
          <div style={sx.contactText}>
            Need a hand? Email{" "}
            <a href="mailto:support@hette.ch" style={sx.link}>het.patel.5811@gmal.com</a> — most replies within a business day.
          </div>
          <div style={sx.actions}>
            <Link to="/register" style={sx.ctaSmall}>Create account</Link>
            <Link to="/login" style={sx.ghostSmall}>Back to login</Link>
          </div>
        </div>
      </section>

      {/* Footer note */}
      <p style={sx.footerNote}>
        Thanks for your patience — we appreciate you sticking with HetTech.Ltd while we get this right. 💜
      </p>
    </div>
  );
}

/* ---------- styles ---------- */
const cardShadow = "0 10px 30px rgba(16,24,40,.08)";
const border = "1px solid #e9eaf3";

const sx = {
  page: {
    minHeight: "calc(100vh - 70px)",
    padding: "28px 16px 40px",
    background: "#f6f7fb",
    display: "grid",
    gap: 16,
    justifyItems: "center",
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
  },

  /* hero */
  hero: {
    width: "min(100%, 980px)",
    background: "#fff",
    border,
    borderRadius: 14,
    boxShadow: cardShadow,
    padding: "24px 24px 18px",
    textAlign: "center",
  },
  badge: {
    display: "inline-block",
    padding: "6px 10px",
    borderRadius: 999,
    background: "rgba(110,142,251,.12)",
    color: "#3b5ad6",
    fontWeight: 700,
    fontSize: 12,
    letterSpacing: ".06em",
    textTransform: "uppercase",
  },
  h1: { margin: "10px 0 8px", fontSize: "1.6rem", fontWeight: 800, color: "#111827" },
  lead: { margin: 0, color: "#374151", lineHeight: 1.55 },
  actions: { display: "flex", gap: 10, justifyContent: "center", marginTop: 14 },
  cta: {
    display: "inline-block",
    padding: "12px 14px",
    borderRadius: 10,
    border: "none",
    background: "linear-gradient(90deg,#6e8efb,#a777e3)",
    color: "#fff",
    fontWeight: 800,
    textDecoration: "none",
  },
  ghost: {
    display: "inline-block",
    padding: "12px 14px",
    borderRadius: 10,
    border: "1px solid #d2d6e0",
    background: "#fff",
    color: "#0f172a",
    textDecoration: "none",
    fontWeight: 700,
  },
  micro: { marginTop: 10, fontSize: 13.5, color: "#6b7280" },

  /* generic card */
  card: {
    width: "min(100%, 980px)",
    background: "#fff",
    border,
    borderRadius: 14,
    boxShadow: cardShadow,
    padding: 24,
  },
  h2: { margin: 0, fontSize: "1.25rem", fontWeight: 800, color: "#111827" },

  /* list steps */
  list: {
    listStyle: "none",
    padding: 0,
    margin: "12px 0 0",
    display: "grid",
    gap: 10,
  },
  bullet: {
    display: "inline-grid",
    placeItems: "center",
    width: 28,
    height: 28,
    marginRight: 10,
    borderRadius: 999,
    background: "rgba(110,142,251,.12)",
    color: "#3b5ad6",
    fontWeight: 800,
  },

  /* timeline */
  timeline: { marginTop: 12, display: "grid", gap: 12 },
  step: {
    display: "grid",
    gridTemplateColumns: "28px 1fr",
    gap: 12,
    alignItems: "flex-start",
    padding: "12px 12px",
    borderRadius: 12,
    border: "1px solid #eaeef5",
    background: "#fff",
  },
  stepDone: { borderColor: "#d1fae5", background: "#ecfdf5" },
  stepActive: { borderColor: "rgba(110,142,251,.35)", background: "rgba(110,142,251,.06)" },
  stepIcon: {
    width: 28, height: 28, borderRadius: 999,
    display: "grid", placeItems: "center",
    background: "#fff",
    border: "1px solid #d2d6e0",
    fontSize: 14, fontWeight: 800, color: "#111827",
  },
  stepTitle: { fontWeight: 800, color: "#111827" },
  stepText: { color: "#64748b", marginTop: 2 },

  /* faq */
  faqItem: { borderTop: "1px solid #eef2f7" },
  faqBtn: {
    width: "100%",
    textAlign: "left",
    padding: "12px 2px",
    background: "transparent",
    border: "none",
    fontWeight: 700,
    color: "#111827",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    cursor: "pointer",
  },
  chev: { fontSize: 20, lineHeight: 1, color: "#6e8efb" },
  faqBody: { color: "#4b5563", paddingBottom: 10 },

  /* contact */
  contact: {
    width: "min(100%, 980px)",
  },
  contactInner: {
    background: "linear-gradient(90deg,#eef2ff,#f5f3ff)",
    border: "1px solid #e9eaf3",
    borderRadius: 14,
    boxShadow: cardShadow,
    padding: 20,
    display: "grid",
    gap: 8,
  },
  contactTitle: { fontWeight: 800, color: "#111827" },
  contactText: { color: "#374151" },
  ctaSmall: {
    display: "inline-block",
    padding: "10px 12px",
    borderRadius: 10,
    border: "none",
    background: "linear-gradient(90deg,#6e8efb,#a777e3)",
    color: "#fff",
    fontWeight: 800,
    textDecoration: "none",
    fontSize: 14,
  },
  ghostSmall: {
    display: "inline-block",
    padding: "10px 12px",
    borderRadius: 10,
    border: "1px solid #d2d6e0",
    background: "#fff",
    color: "#0f172a",
    textDecoration: "none",
    fontWeight: 700,
    fontSize: 14,
    marginLeft: 8,
  },

  /* footer */
  footerNote: { color: "#6b7280", textAlign: "center", marginTop: 4 },
};
