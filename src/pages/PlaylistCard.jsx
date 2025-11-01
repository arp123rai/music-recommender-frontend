import React from "react";

function PlaylistCard({ playlist, onPlaySong, onPlayAll }) {
  return (
    <div
      className="playlist-card"
      style={{
        padding: "1rem",
        marginBottom: "1rem",
        border: "1px solid #ccc",
        borderRadius: "10px",
        transition: "box-shadow 0.2s",
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)")
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.boxShadow = "0 4px 8px rgba(0,0,0,0.08)")
      }
    >
      <h3 className="playlist-name">{playlist.name}</h3>
      <p>🎵 Songs: {playlist.songIds?.length || 0}</p>
      <p>👥 Users: {playlist.userIds?.length || 0}</p>

      {playlist.songs && playlist.songs.length > 0 ? (
        <>
          <button
            onClick={() => onPlayAll(playlist.songs)}
            style={{
              padding: "0.3rem 0.6rem",
              border: "none",
              borderRadius: "6px",
              background: "#0288d1",
              color: "#fff",
              cursor: "pointer",
              marginBottom: "0.5rem",
              fontWeight: "bold",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#0277bd")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#0288d1")}
          >
            ▶️ Play All
          </button>

          <div className="playlist-songs" style={{ marginTop: "0.5rem" }}>
            {playlist.songs.map((song) => (
              <div
                key={song.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "0.3rem",
                  padding: "0.3rem",
                  borderRadius: "5px",
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "#f0f0f0")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "transparent")
                }
              >
                <span>
                  {song.title} - {song.artist}
                </span>
                <button
                  onClick={() => onPlaySong(song)}
                  style={{
                    padding: "0.2rem 0.5rem",
                    border: "none",
                    borderRadius: "5px",
                    background: "#0288d1",
                    color: "#fff",
                    cursor: "pointer",
                  }}
                >
                  ▶ Play
                </button>
              </div>
            ))}
          </div>
        </>
      ) : (
        <p style={{ color: "gray" }}>No songs yet.</p>
      )}

      {playlist.lyricsSentimentScore != null && (
        <p className="sentiment-badge">
          Sentiment: {playlist.lyricsSentimentScore.toFixed(2)}
        </p>
      )}
    </div>
  );
}

export default PlaylistCard;
