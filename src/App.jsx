import React, { useState } from "react";

export default function App() {
  const [url, setUrl] = useState("");
  const [clips, setClips] = useState([]);

  const handleSplit = () => {
    const parts = [];
    for (let i = 0; i < 180; i += 30) {
      parts.push({ start: i, end: i + 30 });
    }
    setClips(parts);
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
      <button onClick={handleSplit}>Split into clips</button>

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
