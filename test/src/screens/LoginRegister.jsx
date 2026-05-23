import { useState } from "react";
import { useNavigate } from "react-router-dom";

const API_BASE = "http://localhost:5000";

export default function LoginRegister() {
  const [activeTab, setActiveTab] = useState("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [focused, setFocused] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async () => {
    setError("");
    setSuccessMsg("");

    if (!username || !password) {
      setError("Please fill in all fields.");
      return;
    }

    setLoading(true);

    try {
      if (activeTab === "register") {
        const res = await fetch(`${API_BASE}/api/users/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: username, password }),
        });
        const data = await res.json();

        if (!res.ok) {
          setError(data.message || "Registration failed.");
        } else {
          setSuccessMsg("Registered! Please login.");
          setActiveTab("login");
          setUsername("");
          setPassword("");
        }

      } else {
        const res = await fetch(`${API_BASE}/api/users/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: username, password }),
        });
        const data = await res.json();

        if (!res.ok) {
          setError(data.message || "Invalid credentials.");
        } else {
          // Save userId to localStorage for later use
          localStorage.setItem("userId", data.userId);
          localStorage.setItem("username", username);
          navigate("/test", { state: { username } });
        }
      }

    } catch (err) {
      setError("Cannot connect to server. Is it running on port 5000?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.root}>
      <nav style={styles.navbar}>
        <img src="/purplezone.png" alt="PurpleZone" style={styles.logo} />
      </nav>

      <div style={styles.layout}>
        <div style={styles.imagePanel}>
          <img src="sunset.png" alt="Sunset" style={styles.bgImage} />
          <div style={styles.imageOverlay} />
        </div>

        <div style={styles.rightPanel} />

        <div style={styles.cardWrapper}>
          <div style={styles.card}>
            {/* Tabs */}
            <div style={styles.tabRow}>
              <button
                style={{ ...styles.tab, ...(activeTab === "register" ? styles.tabActive : styles.tabInactive) }}
                onClick={() => { setActiveTab("register"); setError(""); setSuccessMsg(""); }}
              >
                REGISTER
              </button>
              <div style={styles.tabDivider} />
              <button
                style={{ ...styles.tab, ...(activeTab === "login" ? styles.tabActive : styles.tabInactive) }}
                onClick={() => { setActiveTab("login"); setError(""); setSuccessMsg(""); }}
              >
                LOGIN
              </button>
            </div>

            {/* Fields */}
            <div style={styles.fields}>
              {/* {activeTab === "register" && (
                <div style={styles.fieldWrap}>
                  <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => setFocused("email")}
                    onBlur={() => setFocused(null)}
                    style={{ ...styles.input, ...(focused === "email" ? styles.inputFocused : {}) }}
                  />
                </div>
              )} */}

              <div style={styles.fieldWrap}>
                <input
                  type="text"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  onFocus={() => setFocused("username")}
                  onBlur={() => setFocused(null)}
                  style={{ ...styles.input, ...(focused === "username" ? styles.inputFocused : {}) }}
                />
              </div>

              <div style={styles.fieldWrap}>
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setFocused("password")}
                  onBlur={() => setFocused(null)}
                  style={{ ...styles.input, ...(focused === "password" ? styles.inputFocused : {}) }}
                />
              </div>

              {activeTab === "login" && (
                <div style={styles.forgotWrap}>
                  <a href="#" style={styles.forgot}>Forgot password?</a>
                </div>
              )}
            </div>

            {/* Error / Success messages */}
            {error && <p style={styles.errorMsg}>{error}</p>}
            {successMsg && <p style={styles.successMsg}>{successMsg}</p>}

            {/* Submit */}
            <div style={styles.submitRow}>
              <button
                onClick={handleSubmit}
                disabled={loading}
                style={{ ...styles.submitBtn, ...(loading ? styles.submitBtnLoading : {}) }}
              >
                {loading ? "Please wait..." : "Submit"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; }
        input::placeholder { color: #aaa; font-size: 14px; letter-spacing: 0.02em; }
        button { cursor: pointer; border: none; background: none; }
        a { text-decoration: none; }
      `}</style>
    </div>
  );
}

const styles = {
  root: { display: "flex", flexDirection: "column", height: "100vh", width: "100vw", overflow: "hidden", fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" },
  navbar: { height: 60, background: "#fff", borderBottom: "1px solid #e8e8e8", display: "flex", alignItems: "center", paddingLeft: 32, flexShrink: 0, zIndex: 10, position: "relative" },
  logo: { height: 36, objectFit: "contain" },
  layout: { flex: 1, display: "flex", position: "relative" },
  imagePanel: { width: "63%", position: "relative", overflow: "hidden" },
  bgImage: { width: "100%", height: "100%", objectFit: "cover", display: "block" },
  imageOverlay: { position: "absolute", inset: 0, background: "rgba(0,0,0,0.08)" },
  rightPanel: { flex: 1, background: "#6b7280" },
  cardWrapper: { position: "absolute", top: "50%", left: "63%", transform: "translate(-50%, -50%)", zIndex: 20, width: 420 },
  card: { background: "#fff", borderRadius: 12, padding: "48px 56px 52px", boxShadow: "0 8px 48px rgba(0,0,0,0.18)" },
  tabRow: { display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 44 },
  tab: { fontSize: 13, fontWeight: 600, letterSpacing: "0.12em", padding: "4px 20px", transition: "color 0.2s", background: "none", border: "none", cursor: "pointer" },
  tabActive: { color: "#111" },
  tabInactive: { color: "#aaa" },
  tabDivider: { width: 1, height: 18, background: "#ccc" },
  fields: { display: "flex", flexDirection: "column", gap: 28, marginBottom: 12 },
  fieldWrap: { display: "flex", flexDirection: "column" },
  input: { border: "none", borderBottom: "1.5px solid #ddd", outline: "none", padding: "10px 4px", fontSize: 14, color: "#333", background: "transparent", transition: "border-color 0.2s", width: "100%" },
  inputFocused: { borderBottomColor: "#39d8da" },
  forgotWrap: { display: "flex", justifyContent: "flex-end", marginTop: -12 },
  forgot: { fontSize: 12, color: "#aaa" },
  errorMsg: { color: "#ef4444", fontSize: 12, textAlign: "center", marginTop: 12 },
  successMsg: { color: "#22c55e", fontSize: 12, textAlign: "center", marginTop: 12 },
  submitRow: { display: "flex", justifyContent: "center", marginTop: 36 },
  submitBtn: { background: "#f8a3a3", color: "#141414", fontSize: 13, fontWeight: 600, letterSpacing: "0.08em", padding: "12px 48px", borderRadius: 24, border: "none", cursor: "pointer", transition: "background 0.25s, color 0.25s" },
  submitBtnLoading: { background: "#e0e0e0", cursor: "not-allowed", color: "#999" },
};