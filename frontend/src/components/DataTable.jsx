import React from "react";

export default function DataTable({ columns, rows }) {
  return (
    <div className="card tableWrap">
      <table>
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} style={{ color: "#94a3b8" }}>
                No data found.
              </td>
            </tr>
          ) : (
            rows.map((r, idx) => <tr key={idx}>{r}</tr>)
          )}
        </tbody>
      </table>
    </div>
  );
}
