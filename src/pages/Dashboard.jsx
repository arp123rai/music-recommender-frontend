import { useEffect, useState, useRef, useCallback } from "react";
import API from "../api/axios";
import MusicPlayer from "../pages/MusicPlayer";
import "../css/Dashboard.css";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function Dashboard() {
  const [recommendations, setRecommendations] = useState([]);
  const [filteredRecs, setFilteredRecs] = useState([]);
  const [moodStats, setMoodStats] = useState([]);
  const [currentSong, setCurrentSong] = useState(null);
  const [message, setMessage] = useState("");
  const [searchText, setSearchText] = useState("");
  const [filterMood, setFilterMood] = useState("all");

  const wsRef = useRef(null);

  const moodColors = {
    happy: "#FFD700",
    sad: "#1E90FF",
    angry: "#FF6347",
    love: "#FF69B4",
    relaxed: "#98FB98",
    unknown: "#C0C0C0",
  };

  const fetchData = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await API.get("/recommend/latest", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = res.data || [];
      setRecommendations(data);
      setFilteredRecs(data);
      calculateMoodStats(data);
    } catch (err) {
      console.error("❌ Error fetching recommendations:", err);
      setMessage("❌ Failed to fetch recommendations");
    }
  };

  const calculateMoodStats = (data) => {
    const allMoods = ["happy", "sad", "angry", "love", "relaxed"];
    const counts = {};
    allMoods.forEach((mood) => (counts[mood] = 0));

    data.forEach((rec) => {
      const mood = rec.song.emotionTag?.toLowerCase() || "unknown";
      counts[mood] = (counts[mood] || 0) + 1;
    });

    const stats = Object.keys(counts).map((mood) => ({
      name: mood,
      value: counts[mood],
    }));

    setMoodStats(stats);
  };

  const playSong = async (song) => {
    try {
      const res = await API.get(`/recommend/play/${song.id}`);
      let finalUrl = res.data.url;
      finalUrl = finalUrl
        .replace(/\/audio\/+audio\//, "/audio/")
        .replace(/([^:]\/)\/+/g, "$1");
      if (!finalUrl.startsWith("http"))
        finalUrl = `http://localhost:8083${finalUrl}`;
      setCurrentSong({ ...song, url: finalUrl });
    } catch (err) {
      console.error("❌ Error playing song:", err);
      setMessage("❌ Error playing song!");
    }
  };

  useEffect(() => {
    let filtered = recommendations;

    if (filterMood !== "all") {
      filtered = filtered.filter((rec) => rec.song.emotionTag === filterMood);
    }

    if (searchText.trim() !== "") {
      filtered = filtered.filter(
        (rec) =>
          rec.song.title.toLowerCase().includes(searchText.toLowerCase()) ||
          rec.song.artist.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    setFilteredRecs(filtered);
  }, [searchText, filterMood, recommendations]);

  const initWebSocket = useCallback(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    if (wsRef.current) return; // prevent duplicate init

    const ws = new WebSocket(`ws://localhost:8083/ws/recommend?token=${token}`);
    wsRef.current = ws;

    ws.onopen = () => console.log("✅ WebSocket Connected");

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);

        if (data.recommendation) {
          setRecommendations((prev) => {
            const updated = [data.recommendation, ...prev];
            calculateMoodStats(updated);
            return updated;
          });
        }

        if (data.message) {
          console.log("Server:", data.message);
          setMessage(data.message);
        }
      } catch (err) {
        console.warn("❌ WebSocket JSON parse error:", event.data);
      }
    };

    ws.onerror = (err) => console.error("❌ WebSocket error:", err);

    ws.onclose = (event) => {
      console.log(
        `❌ WebSocket closed (code: ${event.code}, reason: ${event.reason})`
      );
      wsRef.current = null;

      if (event.code === 1008) {
        // ⚠️ Duplicate session → Don't reconnect
        setMessage(
          "⚠️ Already connected in another tab. Close the other tab to reconnect here."
        );
        return; // 🛑 STOP reconnect loop here!
      }

      // Reconnect only on abnormal closure
      if (event.code !== 1000) {
        console.log("Reconnecting in 2s...");
        setTimeout(initWebSocket, 2000);
      } else {
        console.log("Normal close, not reconnecting.");
      }
    };
  }, []);

  useEffect(() => {
    initWebSocket();
    return () => {
      wsRef.current?.close();
      wsRef.current = null;
    };
  }, [initWebSocket]);

  useEffect(() => {
    fetchData();
  }, []);

  const formatDateTime = (dateTime) => new Date(dateTime).toLocaleString();

  const highlightText = (text) => {
    if (!searchText) return text;
    const regex = new RegExp(`(${searchText})`, "gi");
    return text.split(regex).map((part, i) =>
      regex.test(part) ? (
        <mark key={i} style={{ background: "#ffeb3b" }}>
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  return (
    <div className="dashboard-container">
      <h2>📊 Dashboard</h2>
      {message && <p className="message">{message}</p>}
      <div className="dashboard-controls">
        <input
          type="text"
          placeholder="Search by title or artist..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <select
          value={filterMood}
          onChange={(e) => setFilterMood(e.target.value)}
        >
          <option value="all">All Moods</option>
          <option value="happy">Happy</option>
          <option value="sad">Sad</option>
          <option value="angry">Angry</option>
          <option value="love">Love</option>
          <option value="relaxed">Relaxed</option>
        </select>
      </div>

      {moodStats.length > 0 && (
        <div className="mood-chart">
          <h3>Mood Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={moodStats}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={120}
                label
              >
                {moodStats.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={moodColors[entry.name] || "#8884d8"}
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}

      <div className="recommendation-grid">
        {filteredRecs.length === 0 && (
          <p>No recommendations match your filter 😎</p>
        )}

        {filteredRecs.map((rec) => (
          <div key={rec.id} className="recommendation-card">
            <h4>
              {highlightText(rec.song.title)} - {highlightText(rec.song.artist)}
            </h4>
            <p>
              🧠 Mood: <strong>{rec.song.emotionTag}</strong>
            </p>
            {rec.song.lyricsSentimentScore != null && (
              <span className="sentiment-badge">
                Sentiment: {rec.song.lyricsSentimentScore.toFixed(2)}
              </span>
            )}
            <div className="meta-info">
              <p>📅 {formatDateTime(rec.recommendedOn)}</p>
              {rec.user && (
                <p>
                  👤 Recommended for:{" "}
                  <strong>{rec.user.name || rec.user.username}</strong>
                </p>
              )}
            </div>
            <button className="play-button" onClick={() => playSong(rec.song)}>
              ▶️ Play
            </button>
          </div>
        ))}
      </div>

      {currentSong && (
        <div className="song-player">
          <MusicPlayer song={currentSong} />
        </div>
      )}
    </div>
  );
}

export default Dashboard;
