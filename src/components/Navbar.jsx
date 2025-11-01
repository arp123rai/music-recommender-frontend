import { useState } from "react";
import { Link } from "react-router-dom";
import "../css/Navbar.css";
function Navbar({ onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        height: 70,
        width: "100%",
        background: " linear-gradient(90deg, #ff6a00, #f12a8aff)",
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "10px 20px",
        }}
      >
        {/* Logo */}
        <div
          style={{
            fontSize: "1.8rem",
            fontWeight: "bold",
            color: "white",
            cursor: "pointer",
          }}
        >
          🎶 TuneMood
        </div>

        {/* Hamburger Icon */}
        <div
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display: "none",
            flexDirection: "column",
            cursor: "pointer",
          }}
          className="hamburger"
        >
          <span style={barStyle}></span>
          <span style={barStyle}></span>
          <span style={barStyle}></span>
        </div>

        {/* Desktop Links */}
        <div
          style={{
            display: "flex",
            gap: "20px",
            alignItems: "center",
          }}
          className="nav-links"
        >
          <Link to="/" style={linkStyle}>
            Home
          </Link>
          <Link to="/profile" style={linkStyle}>
            Profile
          </Link>
          <Link to="/recommend" style={linkStyle}>
            Recommend
          </Link>
          <Link to="/dashboard" style={linkStyle}>
            Dashboard
          </Link>
          {/* <Link to="/collab" style={linkStyle}>
            Collab
          </Link> */}
          <button onClick={onLogout} style={logoutButton}>
            Logout
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            background: " linear-gradient(90deg, #ff6a00, #ee0979)",
            padding: "15px 20px",
            gap: "15px",
          }}
          className="mobile-menu"
        >
          <Link to="/" style={linkStyle} onClick={() => setMenuOpen(false)}>
            Home
          </Link>
          <Link
            to="/profile"
            style={linkStyle}
            onClick={() => setMenuOpen(false)}
          >
            Profile
          </Link>
          <Link
            to="/recommend"
            style={linkStyle}
            onClick={() => setMenuOpen(false)}
          >
            Recommend
          </Link>
          <Link
            to="/dashboard"
            style={linkStyle}
            onClick={() => setMenuOpen(false)}
          >
            Dashboard
          </Link>
          {/* <Link
            to="/collab"
            style={linkStyle}
            onClick={() => setMenuOpen(false)}
          >
            Collab
          </Link> */}
          <button onClick={onLogout} style={logoutButton}>
            Logout
          </button>
        </div>
      )}

      {/* Responsive CSS */}
      <style>
        {`
          @media (max-width: 768px) {
            .nav-links {
              display: none !important;
            }
            .hamburger {
              display: flex !important;
            }
          }
        `}
      </style>
    </nav>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontSize: "1rem",
  transition: "0.3s",
};

const logoutButton = {
  background: "#ff6b6b",
  color: "white",
  border: "none",
  padding: "5px 10px",
  borderRadius: "5px",
  cursor: "pointer",
  transition: "0.3s",
};

const barStyle = {
  width: "25px",
  height: "3px",
  background: "white",
  margin: "4px 0",
  borderRadius: "2px",
};

export default Navbar;
