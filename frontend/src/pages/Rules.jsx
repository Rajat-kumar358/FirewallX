import React, { useEffect, useMemo, useState } from "react";
import { API } from "../api.js";
import { getToken } from "../auth.js";
import DataTable from "../components/DataTable.jsx";
import { useToast } from "../components/Toast.jsx";

export default function Rules() {
  const token = getToken();
  const { showToast } = useToast();

  const [rules, setRules] = useState([]);
  const [q, setQ] = useState("");

  const loadRules = async () => {
    try {
      const data = await API.getRules(token);
      setRules(data || []);
    } catch (err) {
      showToast({
        type: "error",
        title: "Failed to Load Rules",
        message: err.message
      });
    }
  };

  useEffect(() => {
    loadRules();
  }, []);

  const filtered = useMemo(() => {
    return rules.filter((r) => {
      const name = (r.name || "").toLowerCase();
      const port = (r.local_port || "").toLowerCase();
      const ip = (r.remote_ip || "").toLowerCase();
      const program = (r.program_path || "").toLowerCase();
      const type = (r.rule_type || "").toLowerCase();
      const needle = q.toLowerCase();
      return (
        name.includes(needle) ||
        port.includes(needle) ||
        ip.includes(needle) ||
        program.includes(needle) ||
        type.includes(needle)
      );
    });
  }, [rules, q]);

  const columns = ["Name", "Type", "Direction", "Action", "Protocol", "Port", "Remote IP", "Program", "Status", "Actions"];

  const rows = filtered.map((r) => (
    <>
      <td>{r.name}</td>
      <td>
        <span className={`pill ${r.rule_type === "APP" ? "pillOn" : "pillOff"}`}>
          {r.rule_type === "APP" ? "APP" : "PORT/IP"}
        </span>
      </td>
      <td>{r.direction}</td>
      <td>
        <span className={`pill ${r.action === "Allow" ? "pillAllow" : "pillBlock"}`}>{r.action}</span>
      </td>
      <td>{r.protocol || "Any"}</td>
      <td>{r.local_port || "-"}</td>
      <td>{r.remote_ip || "-"}</td>
      <td style={{ maxWidth: 260, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
        {r.program_path || "-"}
      </td>
      <td>
        <span className={`pill ${r.enabled ? "pillOn" : "pillOff"}`}>{r.enabled ? "Enabled" : "Disabled"}</span>
      </td>
      <td style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button
          className="btn"
          onClick={async () => {
            try {
              await API.toggleRule(token, r.name, !r.enabled);
              showToast({
                type: "success",
                title: "Rule Updated",
                message: `${r.name} → ${!r.enabled ? "Enabled" : "Disabled"}`
              });
              loadRules();
            } catch (err) {
              showToast({
                type: "error",
                title: "Toggle Failed",
                message: err.message
              });
            }
          }}
        >
          {r.enabled ? "Disable" : "Enable"}
        </button>

        <button
          className="btn btnDanger"
          onClick={async () => {
            if (!confirm(`Delete rule "${r.name}" ?`)) return;
            try {
              await API.deleteRule(token, r.name);
              showToast({
                type: "success",
                title: "Rule Deleted",
                message: `Deleted: ${r.name}`
              });
              loadRules();
            } catch (err) {
              showToast({
                type: "error",
                title: "Delete Failed",
                message: err.message
              });
            }
          }}
        >
          Delete
        </button>
      </td>
    </>
  ));

  return (
    <div>
      <div className="card tableTop">
        <input
          className="search"
          placeholder="Search by name / port / ip / program / type..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <button className="btn" onClick={loadRules}>
          Refresh
        </button>
      </div>

      <DataTable columns={columns} rows={rows} />
    </div>
  );
}
