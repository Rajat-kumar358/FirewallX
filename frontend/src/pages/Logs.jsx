import React, { useEffect, useState } from "react";
import { API } from "../api.js";
import { getToken } from "../auth.js";
import DataTable from "../components/DataTable.jsx";

export default function Logs() {
  const token = getToken();
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    API.getLogs(token).then(setLogs);
  }, []);

  const columns = ["Time", "Level", "Action", "User", "Details"];

  const rows = logs.map((l) => (
    <>
      <td>{new Date(l.created_at).toLocaleString()}</td>
      <td>
        <span className={`pill ${l.level === "CRITICAL" ? "pillBlock" : "pillOn"}`}>{l.level}</span>
      </td>
      <td>{l.action}</td>
      <td>{l.username}</td>
      <td>{l.details}</td>
    </>
  ));

  return <DataTable columns={columns} rows={rows} />;
}
