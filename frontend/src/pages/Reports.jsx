import React from "react";
import { API } from "../api.js";
import { getToken } from "../auth.js";

export default function Reports() {
  const token = getToken();

  const downloadFile = async (url, filename) => {
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` }
    });

    const blob = await res.blob();
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
  };

  return (
    <div style={{ display: "grid", gap: 14 }}>
      <div className="card">
        <div style={{ fontWeight: 800, fontSize: 18 }}>📄 ShieldWall Reports</div>
        <div className="helper" style={{ marginTop: 8 }}>
          Download firewall rules + audit logs like industry tools.
        </div>
      </div>

      <div className="card" style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <button className="btn" onClick={() => downloadFile(API.downloadCSV(), "shieldwall_rules.csv")}>
          Download Rules (CSV)
        </button>

        <button className="btn" onClick={() => downloadFile(API.downloadPDF(), "shieldwall_report.pdf")}>
          Download Report (PDF)
        </button>
      </div>
    </div>
  );
}
