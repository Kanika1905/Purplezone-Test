import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const ANSWERS = [
  "She doesn't have any idea how to fix it.",
  "The dog chased its tail around in circles.",
  "We should have gone to the store earlier.",
];

const ORIGINAL = [
  "She dont have any idea how to fix it.",
  "The dogs chased it's tail around in circles.",
  "We should of gone to the store earlier.",
];

export default function Test() {
  const [sentences, setSentences] = useState(ORIGINAL);
  const [isEditing, setIsEditing] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const username = location.state?.username || "User";

  const handleEdit = () => {
    if (isEditing) {
      navigate("/result", {
        state: {
          username,
          original: ORIGINAL,
          corrected: sentences,
          answers: ANSWERS,
        },
      });
    } else {
      setIsEditing(true);
    }
  };

  const handleChange = (index, value) => {
    const updated = [...sentences];
    updated[index] = value;
    setSentences(updated);
  };

  return (
    <div style={styles.root}>
      {/* Navbar — same as LoginRegister */}
      <nav style={styles.navbar}>
        <img src="/purplezone.png" alt="PurpleZone" style={styles.logo} />
      </nav>

      {/* Page body */}
      <div style={styles.body}>
        <div style={styles.card}>
          <h2 style={styles.title}>Test 1</h2>

          <div style={styles.fields}>
            {sentences.map((sentence, i) => (
              <div key={i} style={styles.fieldWrap}>
                <input
                  type="text"
                  value={sentence}
                  readOnly={!isEditing}
                  onChange={(e) => handleChange(i, e.target.value)}
                  style={{
                    ...styles.input,
                    ...(isEditing ? styles.inputEditing : {}),
                  }}
                />
              </div>
            ))}
          </div>

          <div style={styles.btnRow}>
            <button
              onClick={handleEdit}
              style={{
                ...styles.btn,
                ...(isEditing ? styles.btnSave : {}),
              }}
            >
              {isEditing ? "Submit" : "Edit"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  root: {
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh",
    background: "#4b5563",
    fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
  },
  navbar: {
    height: 60,
    background: "#fff",
    borderBottom: "1px solid #e8e8e8",
    display: "flex",
    alignItems: "center",
    paddingLeft: 32,
    flexShrink: 0,
  },
  logo: {
    height: 36,
    objectFit: "contain",
  },
  body: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    background: "#6b7280",
    borderRadius: 16,
    padding: "48px 56px 52px",
    width: 500,
    boxShadow: "0 4px 32px rgba(0,0,0,0.2)",
  },
  title: {
    color: "#fff",
    fontSize: 18,
    fontWeight: 600,
    marginBottom: 40,
  },
  fields: {
    display: "flex",
    flexDirection: "column",
    gap: 28,
    marginBottom: 40,
  },
  fieldWrap: {
    display: "flex",
    flexDirection: "column",
  },
  input: {
    background: "transparent",
    border: "none",
    borderBottom: "1.5px solid rgba(255,255,255,0.4)",
    outline: "none",
    padding: "10px 4px",
    fontSize: 14,
    color: "#fff",
    width: "100%",
    fontFamily: "inherit",
    cursor: "default",
    transition: "border-bottom-color 0.2s",
  },
  inputEditing: {
    borderBottomColor: "rgba(255,255,255,0.9)",
    cursor: "text",
  },
  btnRow: {
    display: "flex",
    justifyContent: "center",
  },
  btn: {
    background: "rgba(255,255,255,0.25)",
    color: "#fff",
    fontSize: 13,
    fontWeight: 600,
    letterSpacing: "0.08em",
    padding: "11px 48px",
    borderRadius: 24,
    border: "none",
    cursor: "pointer",
    transition: "background 0.2s",
  },
  btnSave: {
    background: "#7c3aed",
  },
};