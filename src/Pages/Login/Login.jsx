import React, { useState } from "react";
import axios from "axios";
import "./Login.css";

export const Login = ({ onLogin }) => {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axios.post("http://localhost:5000/kassa/login", {
        login,
        password,
      });

      setLoading(false);

      if (res.data && res.data.admin) {
        onLogin(res.data.admin);
      } else {
        setError("Login yoki parol xato!");
      }
    } catch (err) {
      setLoading(false);
      setError(err.response?.data?.error || "Server bilan bog‘lanishda xatolik!");
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit} className="login-form">
        <h2 className="login-title">Kirish</h2>
        <input
          type="text"
          placeholder="Login"
          value={login}
          onChange={(e) => setLogin(e.target.value)}
          className="login-input"
          disabled={loading}
        />
        <input
          type="password"
          placeholder="Parol"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="login-input"
          disabled={loading}
        />
        <button type="submit" className="login-button" disabled={loading}>
          {loading ? <div className="spinner"></div> : "Kirish"}
        </button>
        {error && <p className="error-text">{error}</p>}
      </form>
    </div>
  );
};
