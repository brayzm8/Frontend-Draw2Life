import React, { useState } from "react";
import "./LoginPage.css";

function LoginPage({ onLoginSuccess, onClose }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Hardcoded credentials
  const VALID_USERNAME = "admin";
  const VALID_PASSWORD = "admin123";

  const handleLogin = (e) => {
    e.preventDefault();

    if (username === VALID_USERNAME && password === VALID_PASSWORD) {
      setError("");
      onLoginSuccess();
    } else {
      setError("Falscher Benutzername oder Passwort");
      setPassword("");
    }
  };

  return (
    <div className="login-overlay">
      <div className="login-container">
        <div className="login-header">
          <h2 className="login-title">Login</h2>
          <button onClick={onClose} className="login-close-btn">
            ×
          </button>
        </div>

        <form onSubmit={handleLogin}>
          <div className="login-form-group">
            <label className="login-label">Benutzername</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="login-input"
            />
          </div>

          <div className="login-form-group">
            <label className="login-label">Passwort</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="login-input"
            />
          </div>

          {error && <div className="login-error">{error}</div>}

          <button type="submit" className="login-submit-btn">
            Anmelden
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
