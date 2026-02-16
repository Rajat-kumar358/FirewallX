import React from "react";
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <div className="brand">🛡️ ShieldWall</div>

      <NavLink className={({ isActive }) => `navlink ${isActive ? "active" : ""}`} to="/dashboard">
        📊 Dashboard
      </NavLink>

      <NavLink className={({ isActive }) => `navlink ${isActive ? "active" : ""}`} to="/rules">
        🧱 Firewall Rules
      </NavLink>

      <NavLink className={({ isActive }) => `navlink ${isActive ? "active" : ""}`} to="/rules/create">
        ➕ Create Rule
      </NavLink>

      <NavLink className={({ isActive }) => `navlink ${isActive ? "active" : ""}`} to="/logs">
        🧾 Audit Logs
      </NavLink>

      <NavLink className={({ isActive }) => `navlink ${isActive ? "active" : ""}`} to="/reports">
        📄 Reports
      </NavLink>

      <NavLink className={({ isActive }) => `navlink ${isActive ? "active" : ""}`} to="/settings">
        ⚙️ Settings
      </NavLink>
    </div>
  );
}
