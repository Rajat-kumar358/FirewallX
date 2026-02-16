import React, { useState } from "react";
import { API } from "../api.js";
import { saveToken } from "../auth.js";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const nav = useNavigate();
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("admin123");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const onLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");

    try {
      const data = await API.login({ username, password });
      saveToken(data.access_token);
      nav("/dashboard");
    } catch (err) {
      setMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 16 }}>
      <div className="card" style={{ width: "min(420px, 95vw)" }}>
        <div style={{ fontSize: 22, fontWeight: 800, color: "#00e5ff" }}>🛡️ ShieldWall</div>
        <div style={{ marginTop: 6, color: "#94a3b8", fontSize: 13 }}>
          Industry-level Windows Firewall Manager (JWT Auth)
        </div>

        <form onSubmit={onLogin} style={{ marginTop: 18, display: "grid", gap: 12 }}>
          <div>
            <label>Username</label>
            <input className="input" value={username} onChange={(e) => setUsername(e.target.value)} />
          </div>

          <div>
            <label>Password</label>
            <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>

          {msg && <div style={{ color: "#ff4d6d", fontSize: 13 }}>{msg}</div>}

          <button className="btn" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>

          <div className="helper">
            Default Admin: <b>admin</b> / <b>admin123</b>
          </div>
        </form>
      </div>
    </div>
  );
}
