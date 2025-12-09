export default function PerformanceReview({ data }) {
  const getColor = (score) => (score >= 8 ? "#4caf50" : score >= 5 ? "#ff9800" : "#f44336");

  return (
    <div className="card performance-card">
      <h2 style={{ marginBottom: 10 }}>Performance Review</h2>
      {data.map((r, i) => (
        <div key={i} style={{ marginBottom: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span>{r.month}</span>
            <span style={{ fontWeight: 700 }}>{r.score}/10</span>
          </div>
          <div className="bar" style={{ background: "rgba(0,0,0,0.06)" }}>
            <div style={{ width: `${(r.score / 10) * 100}%`, background: getColor(r.score), height: "100%", transition: "width 450ms ease" }} />
          </div>
        </div>
      ))}
    </div>
  );
}
