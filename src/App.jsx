import React, { useState } from "react";

export default function App() {
  const [url, setUrl] = useState("");
  const [clips, setClips] = useState([]);
  const [message, setMessage] = useState("");
  const API_URL = "https://youtube-ai-backend-2.onrender.com"; // ✅ ton backend Render

  const handleSplit = async () => {
    if (!url) {
      setMessage("⚠️ Entre un lien YouTube d'abord !");
      return;
    }

    setMessage("Découpage en cours... ⏳");
    try {
      const response = await fetch(`${API_URL}/cut`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }), // Envoie ton lien YouTube
      });

      const data = await response.json();

      if (data.status === "ok") {
        setMessage("✅ Vidéo découpée avec succès !");
        setClips(data.clips || []); // Si ton backend renvoie des clips
      } else {
        setMessage("❌ Erreur lors du découpage.");
      }
    } catch (error) {
      console.error(error);
      setMessage("⚠️ Impossible de contacter le serveur.");
    }
  };

  return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <h1>YouTube Reel Cutter 🎬</h1>
      <input
        type="text"
        value={url}
        placeholder="Colle le lien YouTube..."
        onChange={(e) => setUrl(e.target.value)}
        style={{ padding: "0.5rem", width: "300px", marginRight: "10px" }}
      />
      <button onClick={handleSplit}>Découper la vidéo</button>

      {message && <p style={{ marginTop: "1rem" }}>{message}</p>}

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
