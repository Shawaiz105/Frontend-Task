import { useState, useEffect } from "react";
import { employee as empData, attendance, performance } from "./mockData";
import ProfileCard from "./components/ProfileCard";
import AttendanceTable from "./components/AttendanceTable";
import PerformanceReview from "./components/PerformanceReview";
import AttendanceChart from "./components/AttendanceChart";
import ProfileEditForm from "./components/ProfileEditForm";
import "./App.css";

export default function App() {
  const [emp, setEmp] = useState(empData);
  const [darkMode, setDarkMode] = useState(false);

  const present = attendance.filter((a) => a.hours > 0).length;
  const absent = attendance.length - present;

  // Persist theme preference
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") setDarkMode(true);
    // ensure document root reflects saved preference immediately
    if (saved === "dark") document.documentElement.classList.add("theme-dark");
    else document.documentElement.classList.remove("theme-dark");
  }, []);

  // keep document root class and localStorage in sync with state
  useEffect(() => {
    localStorage.setItem("theme", darkMode ? "dark" : "light");
    if (darkMode) document.documentElement.classList.add("theme-dark");
    else document.documentElement.classList.remove("theme-dark");
  }, [darkMode]);

  return (
    <div className="app-container">
      <div className="app-header">
        <div className="app-title">
          <div className="logo">ED</div>
          <div>
            <div>Employee Dashboard</div>
            <div className="text-muted" style={{ fontSize: 12 }}>Overview & analytics</div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <button onClick={() => setDarkMode((s) => !s)} className="btn" aria-pressed={darkMode} title="Toggle light/dark">
            {darkMode ? "Light" : "Dark"}
          </button>
        </div>
      </div>

      <div className="layout">
        <div className="sidebar">
          <div className="stat-card">
            <div className="stat-left">
              <div className="stat-icon" style={{ background: "linear-gradient(90deg,#6d28d9,#ec4899)" }}>👤</div>
              <div>
                <div className="stat-value">{emp.name.split(" ")[0]}</div>
                <div className="stat-label">Employee</div>
              </div>
            </div>
            <div style={{ textAlign: "right" }} className="text-muted">ID #001</div>
          </div>

          <div className="stat-card">
            <div className="stat-left">
              <div className="stat-icon" style={{ background: "#16a34a" }}>✅</div>
              <div>
                <div className="stat-value">{present}</div>
                <div className="stat-label">Present (last set)</div>
              </div>
            </div>
            <div className="text-muted">{attendance.length} days</div>
          </div>

          <div className="stat-card">
            <div className="stat-left">
              <div className="stat-icon" style={{ background: "#ef4444" }}>❌</div>
              <div>
                <div className="stat-value">{absent}</div>
                <div className="stat-label">Absent</div>
              </div>
            </div>
            <div className="text-muted">—</div>
          </div>

          <div className="card" style={{ marginTop: 6 }}>
            <div style={{ fontWeight: 700, marginBottom: 6 }}>Quick Links</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <a href="#">Profile</a>
              <a href="#">Attendance</a>
              <a href="#">Performance</a>
            </div>
          </div>
        </div>

        <div>
          <ProfileCard employee={emp} />
          <ProfileEditForm employee={emp} onUpdate={setEmp} />
          <AttendanceTable records={attendance} />
          <AttendanceChart present={present} absent={absent} />
          <PerformanceReview data={performance} />
        </div>
      </div>
    </div>
  );
}
