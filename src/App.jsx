import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useEffect, useState } from "react";
import * as faceapi from "face-api.js";
import { ThemeProvider } from "./pages/ThemeContext";

// ✅ Pages
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Recommend from "./pages/Recommend";
import FaceEmotion from "./pages/FaceEmotion";
import ForgetPassword from "./pages/ForgetPassword";
//import CollaborativePlaylistForm from "./pages/CollaborativePlaylistForm";

// ✅ Components
import Navbar from "./components/Navbar";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));

  // 🧠 Load face-api models
  useEffect(() => {
    const loadModels = async () => {
      try {
        await Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri("/models"),
          faceapi.nets.faceExpressionNet.loadFromUri("/models"),
        ]);
        console.log("✅ Face API Models Loaded");
      } catch (error) {
        console.error("❌ Model Load Error:", error);
      }
    };
    loadModels();
  }, []);

  const handleLogin = (newToken) => {
    localStorage.setItem("token", newToken);
    setToken(newToken);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  return (
    <ThemeProvider>
      <Router>
        {/* ✅ Navbar visible only when logged in */}
        {token && <Navbar onLogout={handleLogout} />}

        {/* ✅ Page content below navbar */}
        <div style={{ marginTop: token ? "70px" : "0" }}>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home loggedIn={!!token} />} />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route
              path="/register"
              element={<Register onLogin={handleLogin} />}
            />
            <Route path="/forgot-password" element={<ForgetPassword />} />

            {/* Protected Routes */}
            <Route
              path="/profile"
              element={token ? <Profile /> : <Navigate to="/login" />}
            />
            <Route
              path="/recommend"
              element={token ? <Recommend /> : <Navigate to="/login" />}
            />
            <Route
              path="/face-emotion"
              element={token ? <FaceEmotion /> : <Navigate to="/login" />}
            />
            {/* <Route
              path="/collab"
              element={
                token ? <CollaborativePlaylistForm /> : <Navigate to="/login" />
              }
            /> */}
            <Route
              path="/dashboard"
              element={token ? <Dashboard /> : <Navigate to="/login" />}
            />

            {/* Fallback Route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
