import React from "react";

function MusicPlayer({ song, audioRef }) {
  if (!song) return null;

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "linear-gradient(135deg, #e0f7fa, #ffffff)",
        padding: "1rem",
        borderRadius: "12px",
        boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
        marginBottom: "1.5rem",
        flexWrap: "wrap",
      }}
    >
      {/* Left side: Song info */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          marginBottom: "0.5rem",
        }}
      >
        <h3 style={{ margin: "0 0 0.3rem 0", color: "#00796b" }}>
          {song.title}
        </h3>
        <p style={{ margin: "0 0 0.2rem 0", fontWeight: "500" }}>
          {song.artist}
        </p>
        <p style={{ margin: "0", fontSize: "0.85rem", color: "#555" }}>
          Mood: {song.emotionTag}
        </p>
      </div>

      {/* Right side: Audio controls */}
      <audio
        ref={audioRef}
        controls
        autoPlay
        style={{
          width: "250px",
          outline: "none",
          borderRadius: "6px",
          background: "#f0f0f0",
          flexShrink: 0,
        }}
        src={song.url}
      >
        Your browser does not support the audio element.
      </audio>
    </div>
  );
}

export default MusicPlayer;
