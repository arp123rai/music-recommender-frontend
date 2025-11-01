import React from "react";

function SongList({
  songs,
  favorites = [],
  currentSongId,
  onPlay,
  onToggleFavorite, // optional UI update callback
  mood,
}) {
  if (!songs || songs.length === 0) return null;

  const handleLike = async (songId) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:8083/api/auth/like/${songId}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) throw new Error("Failed to like song");

      alert("✅ Song added to Liked Songs playlist!");
      if (onToggleFavorite) onToggleFavorite(songId);
    } catch (err) {
      console.error("Like failed", err);
      alert("❌ Could not add song to Liked Songs");
    }
  };

  return (
    <div style={{ marginTop: "2rem", maxWidth: "600px", margin: "2rem auto" }}>
      <p style={{ textAlign: "center", color: "gray" }}>
        Found {songs.length} songs for mood: <b>{mood}</b>
      </p>

      {songs.map((song) => {
        const isFavorite = favorites.includes(song.id);
        const isCurrent = currentSongId === song.id;

        return (
          <div
            key={song.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              background: "#fefefe",
              padding: "0.8rem 1rem",
              borderRadius: "10px",
              marginBottom: "0.5rem",
              boxShadow: isCurrent
                ? "0 8px 20px rgba(0,0,0,0.2)"
                : "0 4px 8px rgba(0,0,0,0.08)",
              transition: "box-shadow 0.3s, transform 0.2s",
              transform: isCurrent ? "scale(1.02)" : "scale(1)",
            }}
          >
            {/* Song Info */}
            <div>
              <h4 style={{ margin: 0 }}>{song.title}</h4>
              <p style={{ margin: 0 }}>{song.artist}</p>
            </div>

            {/* Controls */}
            <div style={{ display: "flex", gap: "0.5rem" }}>
              {/* Play Button */}
              <button
                onClick={() => onPlay(song)}
                style={{
                  padding: "0.3rem 0.6rem",
                  cursor: "pointer",
                  background: "#0288d1",
                  color: "#fff",
                  border: "none",
                  borderRadius: "6px",
                  transition: "background 0.2s, transform 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#0277bd";
                  e.currentTarget.style.transform = "scale(1.05)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#0288d1";
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >
                ▶ Play
              </button>

              {/* Like Button */}
              <button
                onClick={() => handleLike(song.id)}
                style={{
                  padding: "0.3rem 0.6rem",
                  cursor: "pointer",
                  border: "none",
                  borderRadius: "6px",
                  color: "#fff",
                  fontSize: "1.1rem",
                  transition: "transform 0.2s",
                  background: isFavorite ? "red" : "#ccc",
                  transform: isFavorite ? "scale(1.2)" : "scale(1)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.25)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = isFavorite
                    ? "scale(1.2)"
                    : "scale(1)";
                }}
              >
                ❤️
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default SongList;
