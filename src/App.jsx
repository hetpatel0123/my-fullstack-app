// App.jsx
import { Routes, Route, NavLink, Navigate, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Login from "./Login";
import Register from "./Register";
import Dashboard from "./Dashboard";
import ForgotPassword from "./ForgotPassword";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    if (token) {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogin = () => {
    localStorage.setItem("authToken", "sampleToken123");
    setIsLoggedIn(true);
    navigate("/dashboard");
  };

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <div style={sx.app}>
      <header style={sx.header}>
        <div style={sx.row}>
          <a href="/" style={sx.brand}>
             HetTech.Ltd <span style={{ opacity: 0.8 }}></span>
          </a>

          <nav style={sx.nav}>
            {!isLoggedIn && (
              <>
                <NavLink
                  to="/login"
                  className="nav-pill"
                  style={({ isActive }) => ({
                    ...sx.link,
                    ...(isActive ? sx.active : {})
                  })}
                >
                  Login
                </NavLink>

                <NavLink
                  to="/register"
                  className="nav-pill"
                  style={({ isActive }) => ({
                    ...sx.link,
                    ...(isActive ? sx.active : {})
                  })}
                >
                  Register
                </NavLink>
              </>
            )}

            {isLoggedIn && (
              <></>
            )}
          </nav>
        </div>
      </header>

      <main style={sx.main}>
        <div style={sx.card}>
          <Routes>
            <Route
              path="/"
              element={<Navigate to={isLoggedIn ? "/dashboard" : "/login"} replace />}
            />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/forgot" element={<ForgotPassword />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

const sx = {
  app: {
    backgroundColor: "#f4f4f4", // Or put your background image here
    minHeight: "100vh",
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
  },
  header: {
    position: "sticky",
    top: 0,
    zIndex: 50,
    background: "rgba(255,255,255,0.95)",
    backdropFilter: "blur(8px)",
    borderBottom: "1px solid rgba(0,0,0,0.1)"
  },
  row: {
    maxWidth: 1100,
    margin: "0 auto",
    padding: "10px 16px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between"
  },
  brand: {
    fontWeight: 800,
    fontSize: 18,
    letterSpacing: 0.5,
    color: "#000",
    textDecoration: "none"
  },
  nav: { display: "flex", gap: 10, alignItems: "center" },
  link: {
    display: "inline-block",
    padding: "8px 14px",
    borderRadius: 999,
    textDecoration: "none",
    color: "#181c32",
    background: "rgba(255,255,255,0.8)",
    border: "1px solid rgba(0,0,0,.06)",
    boxShadow: "0 6px 16px rgba(0,0,0,.08)",
    fontWeight: 700,
    transition:
      "color .15s ease, transform .15s ease, box-shadow .15s ease, background .15s ease"
  },
  active: {
    color: "#fff",
    background: "linear-gradient(90deg,#6e8efb,#a777e3)",
    borderColor: "transparent",
    boxShadow: "0 10px 26px rgba(110,142,251,.45)"
  },
  main: {
    display: "flex",
    justifyContent: "center",
    padding: "20px",
  },
  card: {
    backgroundColor: "transparent", // <-- transparent background
    padding: "20px",
    borderRadius: "10px",
    width: "100%",
    maxWidth: "900px",
    minHeight: "500px",
  }
};
