import { useEffect, useMemo, useState } from "react";
import API from "./api";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // certificate state
  const [cert, setCert] = useState(null);

  useEffect(() => {
    API.get("/me/", {
      headers: { Authorization: `Bearer ${localStorage.getItem("access")}` }
    })
      .then(res => setUser(res.data))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  // Build or retrieve a certificate for the user (stored locally by username)
  useEffect(() => {
    if (!user?.username && !user?.email) return;

    const key = `cert:${user.username || user.email}`;
    const existing = localStorage.getItem(key);
    if (existing) {
      setCert(JSON.parse(existing));
      return;
    }

    const now = new Date();
    const id = makeCertId(now); // e.g. HT-20250813-AB123
    const payload = {
      id,
      issuedAt: now.toISOString(),
      holder: user.username || user.email,
      company: "HetTech.Ltd",
      signer: "H.R.Patel",
    };
    localStorage.setItem(key, JSON.stringify(payload));
    setCert(payload);
  }, [user]);

  const initial = useMemo(() => {
    const name = user?.username || user?.email || "?";
    return name.trim()[0]?.toUpperCase() ?? "?";
  }, [user]);

  const onLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  if (loading) {
    return (
      <div style={sx.page}>
        <div style={sx.card}><div style={sx.skeleton} /></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div style={sx.page}>
        <div style={sx.card}>
          <h2 style={sx.title}>You’re logged out</h2>
          <p style={sx.sub}>Please log in to continue.</p>
          <a href="/login" style={sx.primaryBtn}>Go to Login</a>
        </div>
      </div>
    );
  }

  return (
    <div style={sx.page}>
      <div style={sx.card}>
        {/* header */}
        <div style={sx.header}>
          <div style={sx.avatar}>{initial}</div>
          <div>
            <h2 style={sx.title}>Welcome, {user.username} 👋</h2>
            <p style={sx.sub}>{user.email}</p>
          </div>
        </div>

        {/* CERTIFICATE */}
        <div id="certificate" style={sx.certificate}>
          <div style={sx.certBorder}>
            <div style={sx.certInner}>
              <div style={sx.brandTop}>HetTech.Ltd</div>
              <h1 style={sx.certTitle}>Certificate of Registration</h1>
              <p style={sx.certLead}>
                This is to certify that
              </p>
              <div style={sx.nameBox}>{user.username}</div>
              <p style={sx.certText}>
                has successfully registered as a member of <b>HetTech.Ltd</b>.
              </p>

              <div style={sx.row}>
                <div style={sx.col}>
                  <div style={sx.metaLabel}>Issued on</div>
                  <div style={sx.metaValue}>
                    {formatDate(cert?.issuedAt)}
                  </div>
                </div>
                <div style={sx.col}>
                  <div style={sx.metaLabel}>Certificate ID</div>
                  <div style={sx.metaValue}>{cert?.id}</div>
                </div>
              </div>

              <div style={sx.signRow}>
                <div style={sx.signBlock}>
                  <div style={sx.signature}>ℋ𝑒𝓉 𝒫𝒶𝓉𝑒𝓁</div>
                  <div style={sx.signLabel}>Authorized Signatory</div>
                </div>

                <div style={sx.seal}>
                  <div style={sx.sealTextTop}>HetTech</div>
                  <div style={sx.sealTextMid}>HT</div>
                  <div style={sx.sealTextBot}>Official Seal</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* actions */}
        <div style={sx.actions}>
          <button style={sx.ghostBtn} onClick={() => printCertificate(user, cert)}>
            Download PDF
          </button>
          <button style={sx.dangerBtn} onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------- helpers ---------- */
function makeCertId(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  const rand = Math.random().toString(36).slice(2, 7).toUpperCase(); // 5 chars
  return `HT-${y}${m}${d}-${rand}`;
}

function formatDate(iso) {
  try {
    const d = iso ? new Date(iso) : new Date();
    return d.toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return "";
  }
}

function printCertificate(user, cert) {
  const html = buildPrintHTML(user, cert);
  const w = window.open("", "PRINT", "height=900,width=1200");
  if (!w) return;
  w.document.write(html);
  w.document.close();
  w.focus();
  // give fonts/layout a tick to render before printing
  setTimeout(() => {
    w.print();
    w.close();
  }, 200);
}

function buildPrintHTML(user, cert) {
  const date = formatDate(cert?.issuedAt);
  const id = cert?.id ?? "";
  const holder = user?.username ?? user?.email ?? "—";

  // Inline CSS so it prints cleanly (A4-friendly)
  return `
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<title>Certificate - ${holder}</title>
<style>
  @page { size: A4; margin: 18mm; }
  body { font-family: "Georgia", "Times New Roman", serif; color: #0f172a; }
  .wrap { display: grid; place-items: center; }
  .border {
    border: 6px double #0f172a;
    border-radius: 12px;
    padding: 28px;
  }
  .inner {
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    padding: 32px 28px;
    position: relative;
  }
  .brand {
    text-align: center;
    font-weight: 700;
    letter-spacing: 0.08em;
    font-size: 14px;
    color: #334155;
  }
  .title {
    text-align: center;
    font-size: 28px;
    margin: 6px 0 2px;
    letter-spacing: .02em;
  }
  .lead { text-align: center; color: #475569; margin: 12px 0 8px; }
  .name {
    text-align: center;
    font-size: 26px;
    font-weight: 700;
    margin: 8px 0 8px;
  }
  .text { text-align: center; color: #334155; margin: 4px 0 16px; }
  .row { display: flex; gap: 20px; justify-content: center; margin: 8px 0 16px; }
  .col { text-align: center; min-width: 220px; }
  .label { font-size: 12px; color: #64748b; letter-spacing: .06em; text-transform: uppercase; }
  .value { font-size: 16px; font-weight: 700; margin-top: 4px; }
  .signrow { display: flex; justify-content: space-between; align-items: end; margin-top: 22px; }
  .signblock { text-align: center; }
  .signature { font-family: cursive; font-size: 22px; border-top: 1px solid #cbd5e1; padding-top: 6px; }
  .signlabel { font-size: 12px; color: #64748b; margin-top: 2px; }
  .seal {
    width: 110px; height: 110px; border-radius: 999px;
    border: 2px solid #6e8efb;
    display: grid; place-items: center; text-align: center;
  }
  .seal .t1 { font-size: 12px; color: #6e8efb; letter-spacing: .08em; }
  .seal .t2 { font-size: 28px; font-weight: 800; color: #6e8efb; }
  .seal .t3 { font-size: 11px; color: #6e8efb; letter-spacing: .06em; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="border">
      <div class="inner">
        <div class="brand">HetTech.Ltd</div>
        <h1 class="title">Certificate of Registration</h1>
        <p class="lead">This is to certify that</p>
        <div class="name">${escapeHtml(holder)}</div>
        <p class="text">has successfully registered as a member of <b>HetTech.Ltd</b>.</p>

        <div class="row">
          <div class="col">
            <div class="label">Issued on</div>
            <div class="value">${escapeHtml(date)}</div>
          </div>
          <div class="col">
            <div class="label">Certificate ID</div>
            <div class="value">${escapeHtml(id)}</div>
          </div>
        </div>

        <div class="signrow">
          <div class="signblock">
            <div class="signature">H.R.Patel</div>
            <div class="signlabel">Authorized Signatory</div>
          </div>
          <div class="seal">
            <div class="t1">HetTech</div>
            <div class="t2">HT</div>
            <div class="t3">Official Seal</div>
          </div>
        </div>

      </div>
    </div>
  </div>
</body>
</html>`;
}

function escapeHtml(s) {
  return String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

/* ---------- styles (kept consistent with your app) ---------- */
const cardShadow = "0 10px 30px rgba(16,24,40,.08)";
const border = "1px solid #e9eaf3";

const sx = {
  page: {
    minHeight: "100%",
    display: "grid",
    placeItems: "center",
    background: "transparent",
    fontFamily:
      "Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
  },
  card: {
    width: "min(100%, 1000px)",
    background: "#fff",
    color: "#0f172a",
    borderRadius: 14,
    border,
    boxShadow: cardShadow,
    padding: "24px",
  },
  header: { display: "flex", gap: 16, alignItems: "center", marginBottom: 18 },
  avatar: {
    width: 56, height: 56, borderRadius: "50%",
    background: "linear-gradient(90deg,#6e8efb,#a777e3)",
    color: "#fff",
    display: "grid", placeItems: "center", fontWeight: 800, fontSize: 20
  },
  title: { margin: 0, fontSize: "1.4rem", fontWeight: 800, color: "#111827" },
  sub: { margin: "4px 0 0", color: "#64748b" },

  // certificate visual
  certificate: {
    marginTop: 8,
    padding: 20,
    background: "#f8fafc",
    borderRadius: 12,
    border: "1px solid #e2e8f0",
  },
  certBorder: {
    background: "#fff",
    border: "6px double #0f172a",
    borderRadius: 12,
    padding: 18,
  },
  certInner: {
    border: "1px solid #e2e8f0",
    borderRadius: 8,
    padding: "28px 24px",
  },
  brandTop: {
    textAlign: "center",
    fontWeight: 800,
    letterSpacing: ".08em",
    color: "#334155",
  },
  certTitle: {
    textAlign: "center",
    fontSize: 26,
    margin: "6px 0 8px",
  },
  certLead: { textAlign: "center", color: "#475569" },
  nameBox: {
    textAlign: "center",
    fontSize: 24,
    fontWeight: 800,
    margin: "8px 0",
  },
  certText: { textAlign: "center", color: "#334155", marginBottom: 8 },

  row: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: 12,
    marginTop: 8,
  },
  col: { textAlign: "center" },
  metaLabel: { fontSize: 12, color: "#64748b", letterSpacing: ".06em", textTransform: "uppercase" },
  metaValue: { fontSize: 16, fontWeight: 800, marginTop: 4 },

  signRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "end",
    marginTop: 18,
  },
  signBlock: { textAlign: "center" },
  signature: {
    fontFamily: "cursive",
    fontSize: 22,
    borderTop: "1px solid #cbd5e1",
    paddingTop: 6,
  },
  signLabel: { fontSize: 12, color: "#64748b", marginTop: 2 },
  seal: {
    width: 110, height: 110, borderRadius: 999,
    border: "2px solid #6e8efb",
    display: "grid", placeItems: "center", textAlign: "center",
  },
  sealTextTop: { fontSize: 12, color: "#6e8efb", letterSpacing: ".08em" },
  sealTextMid: { fontSize: 28, fontWeight: 800, color: "#6e8efb" },
  sealTextBot: { fontSize: 11, color: "#6e8efb", letterSpacing: ".06em" },

  actions: { display: "flex", gap: 12, marginTop: 20, justifyContent: "flex-end" },
  ghostBtn: {
    padding: "10px 14px",
    borderRadius: 10,
    border: "1px solid #d2d6e0",
    background: "#fff",
    color: "#0f172a",
    textDecoration: "none",
    fontWeight: 700,
    cursor: "pointer",
  },
  dangerBtn: {
    padding: "10px 14px",
    borderRadius: 10,
    border: "none",
    background: "linear-gradient(90deg,#ff758c,#ff7eb3)",
    color: "#fff",
    fontWeight: 800,
    cursor: "pointer",
  },

  primaryBtn: {
    display: "inline-block",
    marginTop: 8,
    padding: "10px 14px",
    borderRadius: 10,
    background: "linear-gradient(90deg,#6e8efb,#a777e3)",
    color: "#fff",
    textDecoration: "none",
    fontWeight: 800
  },

  skeleton: {
    height: 160,
    borderRadius: 14,
    background:
      "linear-gradient(90deg, #f2f4f8 0%, #eef1f6 20%, #f2f4f8 40%)",
    backgroundSize: "200% 100%",
    animation: "shimmer 1.2s infinite"
  }
};
