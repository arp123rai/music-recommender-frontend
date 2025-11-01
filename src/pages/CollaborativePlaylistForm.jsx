import { useState } from "react";

export default function CollaborativePlaylistForm() {
  const [name, setName] = useState("");
  const [userIds, setUserIds] = useState("");
  const [songIds, setSongIds] = useState("");
  const [lyricsScore, setLyricsScore] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Convert comma-separated strings to arrays of numbers
    const userIdsArray = userIds.split(",").map((id) => parseInt(id.trim()));
    const songIdsArray = songIds.split(",").map((id) => parseInt(id.trim()));

    const payload = {
      name,
      userIds: userIdsArray,
      songIds: songIdsArray,
      lyricsSentimentScore: lyricsScore ? parseFloat(lyricsScore) : null,
    };

    const token = localStorage.getItem("token");
    try {
      const res = await fetch(
        "http://localhost:8083/api/auth/collaborative-playlists",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            // "Authorization": "Bearer <your_jwt_token>" // Uncomment if JWT enabled
          },
          body: JSON.stringify(payload),
        }
      );

      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);

      const data = await res.json();
      setMessage(`Playlist created successfully! ID: ${data.id}`);
      setName("");
      setUserIds("");
      setSongIds("");
      setLyricsScore("");
    } catch (err) {
      console.error(err);
      setMessage(`Error: ${err.message}`);
    }
  };

  return (
    <div style={{ maxWidth: "500px", margin: "20px auto" }}>
      <h2>Create Collaborative Playlist</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label>
          <br />
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div>
          <label>User IDs (comma-separated):</label>
          <br />
          <input
            value={userIds}
            onChange={(e) => setUserIds(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Song IDs (comma-separated):</label>
          <br />
          <input
            value={songIds}
            onChange={(e) => setSongIds(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Lyrics Sentiment Score (optional):</label>
          <br />
          <input
            value={lyricsScore}
            onChange={(e) => setLyricsScore(e.target.value)}
          />
        </div>
        <br />
        <button type="submit">Create Playlist</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}
