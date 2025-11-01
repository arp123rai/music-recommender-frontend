import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "../css/Home.css";

function Home({ loggedIn }) {
  const navigate = useNavigate();
  const [fadeIn, setFadeIn] = useState(false);
  const [currentMood, setCurrentMood] = useState("Happy");
  const [recentSearches, setRecentSearches] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => setFadeIn(true), 200);
    return () => clearTimeout(timer);
  }, []);

  const quickMoods = [
    { emoji: "😊", label: "Happy" },
    { emoji: "😢", label: "Sad" },
    { emoji: "😌", label: "Calm" },
    { emoji: "😍", label: "Love" },
  ];

  const moodSongs = {
    Happy: [
      {
        title: "Pharrell Williams - Happy",
        url: "https://www.youtube.com/embed/ZbZSe6N_BXs",
      },
      {
        title: "Justin Timberlake - Can't Stop The Feeling",
        url: "https://www.youtube.com/embed/ru0K8uYEZWw",
      },
      {
        title: "Katrina & The Waves - Walking on Sunshine",
        url: "https://www.youtube.com/embed/iPUmE-tne5U",
      },
    ],
    Sad: [
      {
        title: "Adele - Someone Like You",
        url: "https://www.youtube.com/embed/hLQl3WQQoQ0",
      },
      {
        title: "Sam Smith - Stay With Me",
        url: "https://www.youtube.com/embed/pB-5XG-DbAA",
      },
      {
        title: "Lewis Capaldi - Someone You Loved",
        url: "https://www.youtube.com/embed/bCuhuePlP8o",
      },
    ],
    Calm: [
      {
        title: "LoFi Chill Beats",
        url: "https://www.youtube.com/embed/5qap5aO4i9A",
      },
      {
        title: "Relaxing Piano Music",
        url: "https://www.youtube.com/embed/1ZYbU82GVz4",
      },
      {
        title: "Peaceful Guitar",
        url: "https://www.youtube.com/embed/2OEL4P1Rz04",
      },
    ],
    Love: [
      {
        title: "Ed Sheeran - Perfect",
        url: "https://www.youtube.com/embed/2Vv-BfVoq4g",
      },
      {
        title: "Bruno Mars - Just The Way You Are",
        url: "https://www.youtube.com/embed/LjhCEhWiKXk",
      },
      {
        title: "Shawn Mendes - Stitches",
        url: "https://www.youtube.com/embed/JFmr-0pMC3I",
      },
    ],
  };

  const handleMoodChange = (mood) => {
    setCurrentMood(mood);
    setRecentSearches((prev) => {
      const updated = [mood, ...prev.filter((item) => item !== mood)];
      return updated.slice(0, 5);
    });
  };

  return (
    <div className={`home-container ${fadeIn ? "fade-in" : ""}`}>
      {/* Header */}
      <header className="home-header fade-in">
        <h1 className="home-title">
          🎵 <span className="gradient-text">TuneMood</span>
        </h1>
        <p className="home-subtitle">
          Discover the perfect{" "}
          <span className="highlight">songs for your mood</span> 🎶
        </p>
      </header>

      {/* Authentication */}
      {!loggedIn && (
        <div className="home-auth fade-in">
          <button onClick={() => navigate("/login")} className="btn-login">
            Login
          </button>
          <button
            onClick={() => navigate("/register")}
            className="btn-register"
          >
            Register
          </button>
        </div>
      )}

      {/* Quick Moods */}
      {loggedIn && (
        <div className="home-loggedin">
          <div className="quick-moods fade-in">
            {quickMoods.map((mood) => (
              <div
                key={mood.label}
                className={`mood-card ${
                  currentMood === mood.label ? "active" : ""
                }`}
                onClick={() => handleMoodChange(mood.label)}
              >
                <span className="emoji">{mood.emoji}</span>
                <span>{mood.label}</span>
              </div>
            ))}
          </div>

          {/* Recent Searches */}
          {recentSearches.length > 0 && (
            <div className="recent-searches fade-in">
              <h4>Recent Searches</h4>
              <div className="recent-list">
                {recentSearches.map((s, i) => (
                  <div
                    key={i}
                    className="recent-item"
                    onClick={() => handleMoodChange(s)}
                  >
                    {s}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Song Grid */}
          <div className="playlist-grid fade-in">
            {moodSongs[currentMood]?.map((song, idx) => (
              <div key={idx} className="song-card-grid fade-in">
                <iframe
                  width="100%"
                  height="180"
                  src={song.url}
                  title={song.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
                <p className="song-title">{song.title}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
