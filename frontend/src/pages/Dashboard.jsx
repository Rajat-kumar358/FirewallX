import React, { useEffect, useState } from "react";
import { API } from "../api.js";
import { getToken } from "../auth.js";
import StatCard from "../components/StatCard.jsx";

export default function Dashboard() {
  const token = getToken();

  const [stats, setStats] = useState({
    total: 0,
    enabled: 0,
    blocked: 0,
    allowed: 0
  });

  useEffect(() => {
    const load = async () => {
      const rules = await API.getRules(token);

      const total = rules.length;
      const enabled = rules.filter((r) => r.enabled).length;
      const blocked = rules.filter((r) => r.action?.toLowerCase() === "block").length;
      const allowed = rules.filter((r) => r.action?.toLowerCase() === "allow").length;

      setStats({ total, enabled, blocked, allowed });
    };

    load();
  }, []);

  return (
    <div>
      <div className="grid">
        <StatCard label="Total Firewall Rules" value={stats.total} />
        <StatCard label="Active Rules (Enabled)" value={stats.enabled} />
        <StatCard label="Blocked Rules" value={stats.blocked} />
        <StatCard label="Allowed Rules" value={stats.allowed} />
      </div>

      <div className="card">
        <div style={{ fontWeight: 700 }}>✅ ShieldWall Status</div>
        <div style={{ color: "#94a3b8", marginTop: 8, fontSize: 13, lineHeight: 1.6 }}>
          ShieldWall is connected to Windows Defender Firewall Engine.
          <br />
          You can create, delete, enable/disable firewall rules in real-time using secure JWT APIs.
        </div>
      </div>
    </div>
  );
}
