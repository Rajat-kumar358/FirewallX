import React from "react";

export default function StatCard({ label, value }) {
  return (
    <div className="card">
      <div className="statNum">{value}</div>
      <div className="statLabel">{label}</div>
    </div>
  );
}
