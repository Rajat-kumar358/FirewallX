import React from "react";
import { logout } from "../auth.js";
import { useNavigate } from "react-router-dom";

export default function Topbar({ title }) {
  const nav = useNavigate();

  return (
    <div className="topbar">
      <div className="pageTitle">{title}</div>

      <button
        className="btn btnDanger"
        onClick={() => {
          logout();
          nav("/login");
        }}
      >
        Logout
      </button>
    </div>
  );
}
