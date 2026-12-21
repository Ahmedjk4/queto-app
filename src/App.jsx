import { useEffect, useState } from "react";
import "./index.css";
import Footer from "./HomePage/footer";
import Content from "./HomePage/content"
import MobileNavbar from "./HomePage/sidenavbar";
import Navbar from "./HomePage/navbar";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [quotes, setQuotes] = useState([]);
  const [text, setText] = useState("");
  const [author, setAuthor] = useState("");
  const [error, setError] = useState("");

  const loadQuotes = async () => {
    try {
      const res = await fetch(`${API_URL}/api/quotes`);
      const data = await res.json();
      setQuotes(Array.isArray(data) ? data : []);
    } catch (err) {
      setError("Could not load quotes");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadQuotes();
  }, []);

  const addQuote = async (e) => {
    e.preventDefault();
    setError("");
    if (!text.trim()) return;

    try {
      const res = await fetch(`${API_URL}/api/quotes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, author })
      });
      if (!res.ok) throw new Error("failed");
      setText("");
      setAuthor("");
      loadQuotes();
    } catch (err) {
      setError("Could not save quote");
    }
  };

  const likeQuote = async (id) => {
    try {
      await fetch(`${API_URL}/api/quotes/${id}/like`, { method: "POST" });
      loadQuotes();
    } catch (err) {
      setError("Could not like quote");
    }
  };

  const deleteQuote = async (id) => {
    try {
      await fetch(`${API_URL}/api/quotes/${id}`, { method: "DELETE" });
      loadQuotes();
    } catch (err) {
      setError("Could not delete quote");
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-screen">
        <span className="loading loading-spinner text-primary m-auto loading-xs"></span>
      </div>
    );
  }

  return (
    <div>
      <Navbar></Navbar>
      <MobileNavbar></MobileNavbar>
      <Content></Content>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "24px 16px 48px" }}>
        <div style={{ background: "#fff", borderRadius: 12, padding: 20, boxShadow: "0 1px 4px rgba(0,0,0,.08)", marginBottom: 20 }}>
          <h2 style={{ marginTop: 0 }}>Quotes</h2>
          <p style={{ color: "#555" }}>Small API-backed quotes list.</p>
          {error ? <p style={{ color: "#dc2626" }}>{error}</p> : null}
          <form onSubmit={addQuote} style={{ display: "grid", gap: 10 }}>
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Quote"
              style={{ padding: 10, border: "1px solid #d1d5db", borderRadius: 8 }}
            />
            <input
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Author (optional)"
              style={{ padding: 10, border: "1px solid #d1d5db", borderRadius: 8 }}
            />
            <button type="submit" style={{ padding: "10px 14px", border: 0, borderRadius: 8, background: "#2563eb", color: "#fff", cursor: "pointer", width: "fit-content" }}>
              Add quote
            </button>
          </form>
        </div>

        <div style={{ display: "grid", gap: 12 }}>
          {quotes.map((q) => (
            <div key={q.id} style={{ background: "#fff", borderRadius: 12, padding: 18, boxShadow: "0 1px 4px rgba(0,0,0,.08)" }}>
              <p style={{ marginTop: 0, marginBottom: 8, fontSize: 18 }}>"{q.text}"</p>
              <p style={{ marginTop: 0, color: "#666" }}>- {q.author || "Unknown"}</p>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => likeQuote(q.id)} style={{ padding: "8px 12px", border: "1px solid #d1d5db", borderRadius: 8, background: "#fff", cursor: "pointer" }}>
                  Like ({q.likes || 0})
                </button>
                <button onClick={() => deleteQuote(q.id)} style={{ padding: "8px 12px", border: "1px solid #fecaca", borderRadius: 8, background: "#fff", color: "#b91c1c", cursor: "pointer" }}>
                  Delete
                </button>
              </div>
            </div>
          ))}
          {quotes.length === 0 ? <p style={{ color: "#666" }}>No quotes yet.</p> : null}
        </div>
      </div>

      <Footer></Footer>
    </div>
  );
}
export default App;
