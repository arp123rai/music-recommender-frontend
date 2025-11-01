import { useState, useEffect } from "react";
import API from "../api/axios";
import MusicPlayer from "./MusicPlayer";
import "../css/CollaborativePlaylistPage.css";

function CollaborativePlaylistPage() {
  const [playlists, setPlaylists] = useState([]);
  const [name, setName] = useState("");
  const [userIds, setUserIds] = useState("");
  const [songIds, setSongIds] = useState("");
  const [message, setMessage] = useState("");
  const [currentSong, setCurrentSong] = useState(null);

  const token = localStorage.getItem("token");

  // Fetch user's collaborative playlists
  const fetchPlaylists = async () => {
    if (!token) return;
    try {
      const res = await API.get("/api/collaborative-playlists/user", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPlaylists(res.data || []);
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to fetch playlists");
    }
  };

  useEffect(() => {
    fetchPlaylists();
  }, [token]);

  // Create a new collaborative playlist
  const handleCreate = async (e) => {
    e.preventDefault();
    if (!token) return;

    try {
      const payload = {
        name,
        userIds: userIds
          ? userIds.split(",").map((id) => parseInt(id.trim()))
          : [],
        songIds: songIds
          ? songIds.split(",").map((id) => parseInt(id.trim()))
          : [],
      };

      await API.post("/api/collaborative-playlists", payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setMessage("✅ Playlist created!");
      setName("");
      setUserIds("");
      setSongIds("");
      fetchPlaylists();
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to create playlist");
    }
  };

  // Play first song of a playlist
  const handlePlay = async (playlist) => {
    if (!playlist.songIds || playlist.songIds.length === 0) {
      setMessage("🚫 No songs in this playlist");
      return;
    }

    try {
      const res = await API.get(`/recommend/play/${playlist.songIds[0]}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      let finalUrl = res.data.url;
      finalUrl = finalUrl
        .replace(/\/audio\/+audio\//, "/audio/")
        .replace(/([^:]\/)\/+/g, "$1");

      if (!finalUrl.startsWith("http"))
        finalUrl = `http://localhost:8083${finalUrl}`;

      setCurrentSong({ title: playlist.name, url: finalUrl });
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to play song");
    }
  };

  return (
    <div className="collab-page-container">
      <h2>🎶 Collaborative Playlists</h2>
      {message && <p className="message">{message}</p>}

      {/* Create Playlist Form */}
      <form className="create-form" onSubmit={handleCreate}>
        <input
          placeholder="Playlist Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          placeholder="User IDs (comma-separated)"
          value={userIds}
          onChange={(e) => setUserIds(e.target.value)}
        />
        <input
          placeholder="Song IDs (comma-separated)"
          value={songIds}
          onChange={(e) => setSongIds(e.target.value)}
        />
        <button type="submit">Create Playlist</button>
      </form>

      {/* Playlist Grid */}
      <div className="playlist-grid">
        {playlists.map((pl) => (
          <div key={pl.id} className="playlist-card">
            <h4>{pl.name}</h4>
            <p>👥 Users: {pl.userIds?.length || 0}</p>
            <p>🎵 Songs: {pl.songIds?.length || 0}</p>
            {pl.lyricsSentimentScore != null && (
              <span className="sentiment-badge">
                Score: {pl.lyricsSentimentScore.toFixed(2)}
              </span>
            )}
            <button onClick={() => handlePlay(pl)}>▶ Play First Song</button>
          </div>
        ))}
      </div>

      {/* Music Player */}
      {currentSong && (
        <div className="song-player">
          <MusicPlayer song={currentSong} />
        </div>
      )}
    </div>
  );
}

export default CollaborativePlaylistPage;
