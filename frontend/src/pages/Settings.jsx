import React from "react";

export default function Settings() {
  return (
    <div className="card">
      <div style={{ fontWeight: 800, fontSize: 18 }}>⚙️ Settings</div>
      <div className="helper" style={{ marginTop: 10, lineHeight: 1.7 }}>
        ✅ ShieldWall is designed for Windows Defender Firewall.
        <br />
        🔥 Next Enhancements:
        <br />• Rule Scheduling (Auto Expire)
        <br />• Import Firewall Rules
        <br />• Threat Detection + Alerts
        <br />• Real-time traffic monitor
      </div>
    </div>
  );
}
