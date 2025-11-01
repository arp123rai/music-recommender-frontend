import { useEffect, useState } from "react";
import API from "../api/axios";
import PlaylistCard from "./PlaylistCard";
import "../css/CollaborativePlaylistList.css";

function CollaborativePlaylistList() {
  const [playlists, setPlaylists] = useState([]);
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchPlaylists = async () => {
      if (!token) {
        setMessage("⚠️ You must be logged in to see playlists.");
        return;
      }

      try {
        const res = await API.get("/collaborative-playlists/user", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setPlaylists(res.data || []);
        if (!res.data || res.data.length === 0) {
          setMessage("No collaborative playlists found.");
        } else {
          setMessage("");
        }
      } catch (err) {
        console.error(err);
        setMessage("❌ Failed to fetch playlists.");
      }
    };

    fetchPlaylists();
  }, [token]);

  return (
    <div className="playlist-list-container">
      <h2>🎶 Collaborative Playlists</h2>
      {message && <p className="playlist-message">{message}</p>}
      <div className="playlist-grid">
        {playlists.map((playlist) => (
          <PlaylistCard key={playlist.id} playlist={playlist} />
        ))}
      </div>
    </div>
  );
}

export default CollaborativePlaylistList;
