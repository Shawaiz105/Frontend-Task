export default function ProfileCard({ employee }) {
  return (
    <div className="card profile-card">
      <div className="profile-card-inner">
        <div className="card-header">
          <img src={employee.profilePic} className="avatar" alt="profile" />
          <div className="meta">
            <h2>{employee.name}</h2>
            <p className="text-muted">{employee.role}</p>
            <small className="text-muted">{employee.department}</small>
          </div>
        </div>

        <div style={{ marginTop: 12 }}>
          <div className="text-muted">Phone</div>
          <div style={{ fontWeight: 600 }}>{employee.phone}</div>
        </div>
      </div>
    </div>
  );
}
