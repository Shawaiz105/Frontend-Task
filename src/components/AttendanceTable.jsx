import { useState } from "react";

export default function AttendanceTable({ records }) {
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState(null);

  const filtered = records.filter((r) =>
    r.date.includes(search) || (r.checkIn || "").includes(search) || (r.checkOut || "").includes(search)
  );

  const toggleRow = (index) => setExpanded(expanded === index ? null : index);

  return (
    <div className="card attendance-table">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
        <h2 style={{ margin: 0 }}>Attendance History</h2>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <input
            aria-label="Search attendance"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by date, check-in, or check-out..."
            style={{ padding: 8, borderRadius: 8, border: "1px solid rgba(0,0,0,0.06)" }}
          />
          {search && (
            <button onClick={() => setSearch("")} className="btn" style={{ padding: "8px 10px" }}>
              Clear
            </button>
          )}
        </div>
      </div>

      <div style={{ overflowX: "auto", marginTop: 12 }}>
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>In</th>
              <th>Out</th>
              <th>Hours</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length ? (
              filtered.map((r, i) => (
                <tr key={i} onClick={() => toggleRow(i)} style={{ cursor: "pointer" }}>
                  <td style={{ minWidth: 120 }}>
                    {r.date}
                    {r.status === "Absent" && <span style={{ color: "#ef4444", fontWeight: 700, marginLeft: 8 }}>Absent</span>}
                    {r.status === "Late" && <span style={{ color: "#f59e0b", fontWeight: 700, marginLeft: 8 }}>Late</span>}
                  </td>
                  <td style={{ minWidth: 80 }}>{r.checkIn}</td>
                  <td style={{ minWidth: 80 }}>{r.checkOut}</td>
                  <td style={{ minWidth: 160 }}>
                    <div className="progress-outer">
                      <div
                        className="progress-inner"
                        style={{ width: `${Math.max(0, Math.min(100, (r.hours / 10) * 100))}%` }}
                      />
                    </div>
                    <div style={{ fontSize: 12, marginTop: 6 }}>{r.hours}h</div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" style={{ textAlign: "center", padding: 12, color: "var(--muted)" }}>No records found</td>
              </tr>
            )}
          </tbody>
        </table>
        {/* Expanded notes rendering below the table to preserve valid table HTML */}
        {expanded !== null && filtered[expanded] && filtered[expanded].notes && (
          <div style={{ marginTop: 8, padding: 12, background: "rgba(0,0,0,0.03)", borderRadius: 8 }}>
            <strong>Notes:</strong> {filtered[expanded].notes}
          </div>
        )}
      </div>
    </div>
  );
}
