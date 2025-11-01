import { useState } from "react";
import API from "../api/axios";
import SongList from "./SongList";
import MusicPlayer from "./MusicPlayer";
import FaceEmotion from "./FaceEmotion";
import "../css/Recommend.css";

function Recommend() {
  const [mood, setMood] = useState("");
  const [songs, setSongs] = useState([]);
  const [message, setMessage] = useState("");
  const [currentSong, setCurrentSong] = useState(null);
  const [showFace, setShowFace] = useState(false);
  const [loading, setLoading] = useState(false);

  const emojiMoods = [
    { emoji: "😊", mood: "happy" },
    { emoji: "😢", mood: "sad" },
    { emoji: "😡", mood: "angry" },
    { emoji: "😱", mood: "love" },
    { emoji: "😌", mood: "relaxed" },
    { emoji: "🤔", mood: "all" },
  ];

  // ✅ Mood ke base par songs fetch
  const fetchSongs = async (selectedMood) => {
    setMessage("");
    setLoading(true);

    const token = localStorage.getItem("token");
    if (!token) {
      setMessage("⚠️ You must be logged in to get recommendations.");
      setLoading(false);
      return;
    }

    try {
      const res = await API.post(
        "/recommend",
        { moodText: selectedMood },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const songsList = res.data;
      setSongs(songsList);

      if (songsList.length === 0) {
        setMessage("🚫 No songs found for this mood.");
        setCurrentSong(null);
      } else {
        playSong(songsList[0]); // 🔊 first song auto play
      }
    } catch (err) {
      console.error("Error fetching recommendations:", err);
      setMessage("❌ Error fetching recommendations!");
      setCurrentSong(null);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Text box se submit
  const handleSubmit = (e) => {
    e.preventDefault();
    fetchSongs(mood);
  };

  // ✅ Song play logic (URL fix included)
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

  // ✅ Face Emotion se mood detect
  const handleFaceDetect = (detectedMood) => {
    setMood(detectedMood);
    setShowFace(false);
    fetchSongs(detectedMood);
  };

  return (
    <div className="recommend-container">
      <h2 className="recommend-title">🎧 Get Song Recommendations</h2>

      <form className="recommend-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="How are you feeling today?"
          value={mood}
          onChange={(e) => setMood(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "⏳ Fetching..." : "🎵 Get Recommendations"}
        </button>
      </form>

      {/* 😄 Emoji mood selection bar */}
      <div className="emoji-bar">
        {emojiMoods.map((item) => (
          <button
            key={item.mood}
            type="button"
            className={`emoji-button ${
              mood === item.mood ? "emoji-selected" : ""
            }`}
            onClick={() => {
              setMood(item.mood);
              fetchSongs(item.mood);
            }}
          >
            {item.emoji}
          </button>
        ))}
      </div>

      {/* 📸 Face Emotion Detector */}
      {!showFace ? (
        <button className="detect-face-btn" onClick={() => setShowFace(true)}>
          📸 Detect Mood with Face
        </button>
      ) : (
        <FaceEmotion onDetect={handleFaceDetect} />
      )}

      {message && <div className="message-box">{message}</div>}

      {/* 🎼 Current Song Player */}
      {currentSong && (
        <div className="song-player">
          <MusicPlayer song={currentSong} />
        </div>
      )}

      {/* 📝 Song List */}
      {songs.length > 0 && (
        <div className="song-list">
          <SongList songs={songs} mood={mood} onPlay={playSong} />
        </div>
      )}
    </div>
  );
}

export default Recommend;
