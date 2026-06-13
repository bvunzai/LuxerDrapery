"use client";

import { useState, type FormEvent, type KeyboardEvent } from "react";
import { useApp } from "@/contexts/AppContext";

export default function LoginScreen() {
  const { login, loading } = useApp();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");
    const ok = await login(username.trim(), password);
    if (!ok) {
      setError("Invalid username or password.");
      return;
    }
    setUsername("");
    setPassword("");
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") void handleLogin();
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    void handleLogin();
  };

  return (
    <div id="loginScreen">
      <form className="login-box" onSubmit={onSubmit}>
        <div className="login-logo">
          <h1>
            Luxer <span>Drapery</span> Designs
          </h1>
          <p>LuxerDraperyDB — Secure Login</p>
        </div>
        <div className="field">
          <label htmlFor="loginUser">Username</label>
          <input
            type="text"
            id="loginUser"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            disabled={loading}
          />
        </div>
        <div className="field">
          <label htmlFor="loginPass">Password</label>
          <input
            type="password"
            id="loginPass"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={onKeyDown}
            disabled={loading}
          />
        </div>
        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? "Signing in…" : "Sign In"}
        </button>
        <div className="login-err">{error}</div>
        <p className="login-hint">
          Demo logins: <strong>admin</strong> / luxer2024 &nbsp;·&nbsp; <strong>staff</strong> / drapery123
        </p>
      </form>
    </div>
  );
}
