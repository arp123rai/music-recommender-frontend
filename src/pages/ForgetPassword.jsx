import { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ for redirect
import API from "../api/axios";
import "../css/Login.css";

function ForgetPassword() {
  const [step, setStep] = useState("forgot"); // "forgot" or "reset"
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate(); // for redirect

  // Send reset link
  const handleForgot = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await API.post("/api/auth/forgot-password", { email });

      // ✅ If backend returns JSON with token
      const returnedToken = res.data.token || ""; // get token from response
      setToken(returnedToken); // auto-fill token field

      setMessage(res.data.message || "✅ Reset link sent");
      setStep("reset");
    } catch (err) {
      console.error(err.response?.data || err.message);
      setMessage("❌ Failed to send reset link");
    }
  };
  // Reset password
  const handleReset = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const trimmedToken = token.trim(); // remove whitespace
      console.log("Sending token:", trimmedToken);

      const res = await API.post("/api/auth/reset-password", {
        token: trimmedToken,
        newPassword,
      });
      setMessage(res.data);

      // ✅ redirect to login page after 2 seconds
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err) {
      console.error("Reset error:", err.response?.data || err.message);
      setMessage(err.response?.data || "❌ Failed to reset password");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        {step === "forgot" && (
          <>
            <h2>Forgot Password</h2>
            <form onSubmit={handleForgot}>
              <input
                type="email"
                placeholder="Enter your registered email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="input-field"
              />
              <button type="submit" className="login-btn">
                Send Reset Link
              </button>
            </form>
          </>
        )}

        {step === "reset" && (
          <>
            <h2>Reset Password</h2>
            <form onSubmit={handleReset}>
              <input
                type="text"
                placeholder="Enter token from email/console"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                required
                className="input-field"
              />
              <input
                type="password"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                className="input-field"
              />
              <button type="submit" className="login-btn">
                Reset Password
              </button>
            </form>
          </>
        )}

        {message && <div className="error-message">{message}</div>}
      </div>
    </div>
  );
}

export default ForgetPassword;
