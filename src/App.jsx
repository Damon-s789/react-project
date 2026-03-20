import { useEffect, useState } from "react";

export default function App() {
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");
  const [loading, setLoading] = useState(false);
  const [dark, setDark] = useState(false);

  const [likedQuotes, setLikedQuotes] = useState(() => {
    const saved = localStorage.getItem("likedQuotes");
    return saved ? JSON.parse(saved) : [];
  });

  const [showLiked, setShowLiked] = useState(false);

  const fetchQuote = async () => {
    setLoading(true);
    try {
      const res = await fetch("https://dummyjson.com/quotes/random");
      const data = await res.json();
      setQuote(data.quote);
      setAuthor(data.author);
    } catch {
      setQuote("Stay strong!");
      setAuthor("Unknown");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  useEffect(() => {
    localStorage.setItem("likedQuotes", JSON.stringify(likedQuotes));
  }, [likedQuotes]);

  const toggleLike = () => {
    const exists = likedQuotes.find((q) => q.quote === quote);
    if (exists) {
      setLikedQuotes(likedQuotes.filter((q) => q.quote !== quote));
    } else {
      setLikedQuotes([...likedQuotes, { quote, author }]);
    }
  };

  const removeLiked = (qtext) => {
    setLikedQuotes(likedQuotes.filter((q) => q.quote !== qtext));
  };

  const clearAll = () => setLikedQuotes([]);

  const isLiked = likedQuotes.some((q) => q.quote === quote);

  return (
    <div style={dark ? styles.darkContainer : styles.container}>
      
      {/* Header */}
      <div style={styles.header}>
        <h1 style={{ margin: 0 }}>🌞 Daily Motivation</h1>
        <button onClick={() => setDark(!dark)} style={styles.toggle}>
          {dark ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>

      {/* Quote Card */}
      <div style={dark ? styles.darkCard : styles.card}>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <>
            <p style={styles.quote}>"{quote}"</p>
            <p style={styles.author}>— {author}</p>
          </>
        )}

        {/* Buttons */}
        <div style={styles.buttonRow}>
          <button onClick={fetchQuote} disabled={loading} style={styles.primaryBtn}>
            New Quote
          </button>

          <button
            onClick={toggleLike}
            style={{
              ...styles.secondaryBtn,
              background: isLiked ? "#ff4d4d" : "#6c757d",
            }}
          >
            {isLiked ? "Unlike 💔" : "Like ❤️"}
          </button>
        </div>
      </div>

      {/* Controls */}
      <div style={styles.controls}>
        <h3 style={{ marginBottom: "10px" }}>❤️ {likedQuotes.length} Liked</h3>

        <div style={styles.buttonRow}>
          <button onClick={() => setShowLiked(!showLiked)} style={styles.secondaryBtn}>
            {showLiked ? "Hide" : "Show"} Liked
          </button>

          {likedQuotes.length > 0 && (
            <button onClick={clearAll} style={{ ...styles.secondaryBtn, background: "#111" }}>
              Clear All
            </button>
          )}
        </div>
      </div>

      {/* Liked List */}
      {showLiked && (
        <div style={styles.list}>
          {likedQuotes.length === 0 ? (
            <p>No liked quotes yet.</p>
          ) : (
            likedQuotes.map((q, i) => (
              <div key={i} style={dark ? styles.darkItem : styles.item}>
                <p>"{q.quote}"</p>
                <p style={{ fontSize: "12px", opacity: 0.7 }}>— {q.author}</p>

                <button
                  onClick={() => removeLiked(q.quote)}
                  style={{ ...styles.secondaryBtn, marginTop: "12px", background: "#ff4d4d" }}
                >
                  Remove ❌
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

// 🔥 STYLES (IMPROVED SPACING + CLEAN LOOK)
const styles = {
  container: {
    minHeight: "100vh",
    padding: "60px 20px",
    fontFamily: "Inter, sans-serif",
    background: "linear-gradient(to right, #eef2f3, #ffffff)",
    textAlign: "center",
  },
  darkContainer: {
    minHeight: "100vh",
    padding: "60px 20px",
    fontFamily: "Inter, sans-serif",
    background: "#0f172a",
    color: "white",
    textAlign: "center",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    maxWidth: "600px",
    margin: "0 auto 30px",
    alignItems: "center",
  },
  toggle: {
    padding: "8px 14px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    background: "#4a90e2",
    color: "white",
  },
  card: {
    background: "white",
    padding: "35px",
    borderRadius: "16px",
    maxWidth: "600px",
    margin: "auto",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
  },
  darkCard: {
    background: "#1e293b",
    padding: "35px",
    borderRadius: "16px",
    maxWidth: "600px",
    margin: "auto",
    boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
  },
  quote: {
    fontSize: "22px",
    lineHeight: "1.6",
    marginBottom: "12px",
  },
  author: {
    marginBottom: "25px",
    fontWeight: "500",
    opacity: 0.8,
  },
  buttonRow: {
    display: "flex",
    justifyContent: "center",
    gap: "15px",   // 🔥 spacing between buttons
    flexWrap: "wrap",
  },
  primaryBtn: {
    padding: "12px 18px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    background: "#2563eb",
    color: "white",
    fontWeight: "500",
  },
  secondaryBtn: {
    padding: "12px 18px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    color: "white",
    fontWeight: "500",
  },
  controls: {
    marginTop: "30px",
  },
  list: {
    marginTop: "25px",
  },
  item: {
    background: "white",
    padding: "18px",
    margin: "12px auto",
    maxWidth: "600px",
    borderRadius: "12px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
  },
  darkItem: {
    background: "#1e293b",
    padding: "18px",
    margin: "12px auto",
    maxWidth: "600px",
    borderRadius: "12px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.4)",
  },
};