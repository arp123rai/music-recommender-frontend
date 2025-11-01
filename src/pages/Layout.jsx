import { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import "../css/Layout.css";

function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="layout-container">
      <aside className={`sidebar ${sidebarOpen ? "open" : "closed"}`}>
        <h2 className="logo">🎵 MusicApp</h2>
        <nav>
          <Link to="/profile">Profile</Link>
          <Link to="/collaborative">Collaborative Playlists</Link>
          <Link to="/dashboard">Dashboard</Link>
        </nav>
        <button
          className="toggle-btn"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          {sidebarOpen ? "⬅️" : "➡️"}
        </button>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <h3>Welcome to Music Recommender</h3>
        </header>
        <section className="content">
          <Outlet /> {/* Render selected page */}
        </section>
      </main>
    </div>
  );
}

export default Layout;
