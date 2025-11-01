import { useEffect, useState } from "react";
import API from "../api/axios";
import MusicPlayer from "./MusicPlayer";
import "../css/Profile.css";

function ProfilePage() {
  const [userData, setUserData] = useState({
    id: null,
    email: "",
    profileImage: "",
    recommendations: [],
    playlists: [],
    collabPlaylists: [],
    stats: { totalSongs: 0, totalPlaylists: 0 },
  });
  const [currentUserId, setCurrentUserId] = useState(null);
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [currentSong, setCurrentSong] = useState(null);

  // ---------------- Fetch User Data ----------------
  const fetchProfileData = async () => {
    setLoading(true);
    setMessage("");
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setMessage("⚠️ Login to see profile data");
        setLoading(false);
        return;
      }

      const resProfile = await API.get("/api/auth/profile", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const resRec = await API.get("/recommend/latest", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const resPlay = await API.get("/api/auth/playlists/user", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const resCollab = await API.get(
        "/api/auth/user/collaborative-playlists",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      // Map playlists to include actual song objects from recommendations
      const playlistsWithSongs = resPlay.data?.map((pl) => {
        const songs = pl.songIds
          ?.map((id) => resRec.data.find((s) => s.song.id === id)?.song)
          .filter(Boolean);
        return { ...pl, songs };
      });

      setUserData({
        id: resProfile.data.id,
        email: resProfile.data.email,
        profileImage: resProfile.data.profileImage || "",
        recommendations: resRec.data || [],
        playlists: playlistsWithSongs || [],
        collabPlaylists: resCollab.data || [],
        stats: {
          totalSongs: resRec.data?.length || 0,
          totalPlaylists:
            (resPlay.data?.length || 0) + (resCollab.data?.length || 0),
        },
      });

      setCurrentUserId(resProfile.data.id);
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to fetch profile data");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchProfileData();
  }, []);

  // ---------------- File Upload ----------------
  const handleFileChange = (e) => setFile(e.target.files[0]);
  const handleUpload = async () => {
    if (!file) return setMessage("⚠️ Please select a photo to upload");
    try {
      const token = localStorage.getItem("token");
      const formData = new FormData();
      formData.append("file", file);

      await API.post("/api/auth/profile/photo", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      setMessage("✅ Profile photo uploaded successfully");
      fetchProfileData();
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to upload photo");
    }
  };

  // ---------------- Play Song ----------------
  const playSong = async (song) => {
    try {
      const res = await API.get(`/recommend/play/${song.id}`);
      let finalUrl = res.data.url
        .replace(/\/audio\/+audio\//, "/audio/")
        .replace(/([^:]\/)\/+/g, "$1");

      if (!finalUrl.startsWith("http")) {
        finalUrl = `http://localhost:8083${finalUrl}`;
      }

      setCurrentSong({ ...song, url: finalUrl });
    } catch (err) {
      console.error("Error playing song:", err);
      setMessage("❌ Error playing song!");
    }
  };

  const playAllSongs = (songs) => {
    if (!songs || songs.length === 0) return;
    playSong(songs[0]); // first song
  };

  // ---------------- Helper: Filter Collaborative Playlists for Current User ----------------
  const userCollabPlaylists = userData.collabPlaylists.filter((pl) =>
    pl.userIds?.includes(currentUserId)
  );

  return (
    <div className="profile-page-container">
      <h2>Welcome, {userData.email || "User"}</h2>
      {loading && <p>⏳ Loading profile data...</p>}
      {message && <p className="message">{message}</p>}

      {/* 👤 Profile Photo */}
      <div className="profile-photo-section">
        <img
          src={
            userData.profileImage
              ? `http://localhost:8083${userData.profileImage}`
              : "https://i.pravatar.cc/150"
          }
          alt="Profile"
          className="profile-photo"
        />
        <div className="upload-controls">
          <input type="file" onChange={handleFileChange} />
          <button onClick={handleUpload}>Upload Photo</button>
        </div>
      </div>

      {/* 📊 Stats */}
      <div className="user-stats">
        <h3>User Stats</h3>
        <p>Total Songs Recommended: {userData.stats.totalSongs}</p>
        <p>Total Playlists (saved + collab): {userData.stats.totalPlaylists}</p>
      </div>

      {/* 🎵 Recommendation History */}
      <div className="section">
        <h3>🎵 Recommendation History</h3>
        {userData.recommendations.length === 0 ? (
          <p>No recommendations yet.</p>
        ) : (
          <ul>
            {userData.recommendations.map((rec) => (
              <li key={rec.song.id}>
                {rec.song.title}{" "}
                <button onClick={() => playSong(rec.song)}>▶️ Play</button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* 💾 Saved Playlists */}
      <div className="section">
        <h3>💾 Saved Playlists</h3>
        {userData.playlists.length === 0 ? (
          <p>No saved playlists.</p>
        ) : (
          userData.playlists.map((pl) => (
            <div key={pl.id} style={{ marginBottom: "1rem" }}>
              <strong>{pl.name}</strong> ({pl.songs?.length || 0} songs){" "}
              <button onClick={() => playAllSongs(pl.songs)}>
                ▶️ Play All
              </button>
              <ul>
                {pl.songs?.map((s) => (
                  <li key={s.id}>
                    {s.title} - {s.artist}{" "}
                    <button onClick={() => playSong(s)}>▶️ Play</button>
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}
      </div>

      {/* 🤝 Collaborative Playlists */}
      {/* <div className="section">
        <h2>🎶 Your Collaborative Playlists</h2>
        {userCollabPlaylists.length > 0 ? (
          userCollabPlaylists.map((p) => (
            <div key={p.id} style={{ marginBottom: "1rem" }}>
              <strong>{p.name}</strong> — Created on{" "}
              {new Date(p.createdOn).toLocaleString()}
              <ul>
                {p.songs?.map((s) => (
                  <li key={s.id}>
                    {s.title} - {s.artist}{" "}
                    <button onClick={() => playSong(s)}>▶️ Play</button>
                  </li>
                ))}
              </ul>
            </div>
          ))
        ) : (
          <p>No collaborative playlists yet.</p>
        )}
      </div> */}

      {/* 🎧 Music Player */}
      {currentSong && <MusicPlayer song={currentSong} />}
    </div>
  );
}

export default ProfilePage;
