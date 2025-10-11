import React, { useState } from "react";

export default function App() {
  console.log("Backend URL:", process.env.REACT_APP_API_URL);

  const [url, setUrl] = useState("");
  const [clips, setClips] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSplit = async () => {
    if (!url) return alert("Please paste a YouTube link first!");
    setLoading(true);

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/analyze`, { // <- changement ici
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      const data = await response.json();
      setClips(data.clips || []);
    } catch (err) {
      console.error(err);
      alert("Error contacting the backend!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <h1>YouTube Reel Cutter 🎬</h1>
      <input
        type="text"
        value={url}
        placeholder="Paste YouTube link..."
        onChange={(e) => setUrl(e.target.value)}
        style={{ padding: "0.5rem", width: "300px", marginRight: "10px" }}
      />
      <button onClick={handleSplit} disabled={loading}>
        {loading ? "Processing..." : "Split into clips"}
      </button>

      {clips.length > 0 && (
        <ul style={{ marginTop: "1rem", listStyle: "none" }}>
          {clips.map((clip, i) => (
            <li key={i}>
              Clip {i + 1}: {clip.start}s → {clip.end}s
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
