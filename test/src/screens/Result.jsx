export default function Result({ username, original, corrected, answers }) {
  // answers = the correct versions of each sentence
  const results = corrected.map((val, i) => ({
    text: val,
    correct: val.trim().toLowerCase() === answers[i].trim().toLowerCase(),
  }));

  const score = results.filter((r) => r.correct).length;
  const total = answers.length;

  return (
    <div style={styles.root}>
      <div style={styles.card}>
        <h2 style={styles.congrats}>
          <span style={styles.congratsHighlight}>Congratulations:</span>{" "}
          {username}
        </h2>

        <div style={styles.fields}>
          {results.map((result, i) => (
            <div key={i} style={styles.fieldWrap}>
              <input
                type="text"
                readOnly
                value={result.text}
                style={styles.input}
              />
              <div style={{
                ...styles.icon,
                background: result.correct
                  ? "rgba(74,222,128,0.25)"
                  : "rgba(156,163,175,0.3)",
              }}>
                {result.correct ? (
                  <span style={styles.tick}>✓</span>
                ) : (
                  <span style={styles.cross}>✕</span>
                )}
              </div>
            </div>
          ))}
        </div>

        <p style={styles.scoreText}>
          You successfully corrected{" "}
          <span style={styles.scoreHighlight}>{score}/{total}</span>{" "}
          errors.
        </p>
      </div>
    </div>
  );
}

const styles = {
  root: {
    minHeight: "100vh",
    background: "#4b5563",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
  },
  card: {
    background: "#6b7280",
    borderRadius: 16,
    padding: "48px 56px 52px",
    width: 500,
    boxShadow: "0 4px 32px rgba(0,0,0,0.2)",
  },
  congrats: {
    color: "#fff",
    fontSize: 18,
    fontWeight: 500,
    marginBottom: 40,
  },
  congratsHighlight: {
    color: "#86efac",
    fontWeight: 700,
  },
  fields: {
    display: "flex",
    flexDirection: "column",
    gap: 28,
    marginBottom: 40,
  },
  fieldWrap: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    borderBottom: "1.5px solid rgba(255,255,255,0.4)",
    paddingBottom: 8,
  },
  input: {
    background: "transparent",
    border: "none",
    outline: "none",
    padding: "10px 4px",
    fontSize: 14,
    color: "#fff",
    width: "100%",
    fontFamily: "inherit",
    cursor: "default",
  },
  icon: {
    width: 28,
    height: 28,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  tick: {
    color: "#4ade80",
    fontSize: 14,
    fontWeight: 700,
  },
  cross: {
    color: "#d1d5db",
    fontSize: 14,
    fontWeight: 700,
  },
  scoreText: {
    color: "#fff",
    fontSize: 15,
    textAlign: "center",
  },
  scoreHighlight: {
    color: "#86efac",
    fontWeight: 700,
  },
};