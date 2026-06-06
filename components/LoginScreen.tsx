"use client";

import { useState, type FormEvent, type KeyboardEvent } from "react";
import { useApp } from "@/contexts/AppContext";

export default function LoginScreen() {
  const { login } = useApp();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (!login(username.trim(), password)) {
      setError("Invalid username or password.");
      return;
    }
    setError("");
    setUsername("");
    setPassword("");
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleLogin();
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleLogin();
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
          />
        </div>
        <button type="submit" className="btn-primary">
          Sign In
        </button>
        <div className="login-err">{error}</div>
        <p className="login-hint">
          Demo logins: <strong>admin</strong> / luxer2024 &nbsp;·&nbsp; <strong>staff</strong> / drapery123
        </p>
      </form>
    </div>
  );
}
