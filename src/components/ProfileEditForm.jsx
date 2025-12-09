import { useState } from "react";

export default function ProfileEditForm({ employee, onUpdate }) {
  const [form, setForm] = useState(employee);
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.department) return setError("All fields required");
    if (!/^\d+$/.test(form.phone)) return setError("Phone must be digits");
    setError("");
    setMsg("Profile updated successfully!");
    onUpdate(form);
    setTimeout(() => setMsg(""), 3000);
  };

  const handleChange = (field, value) => setForm({ ...form, [field]: value });

  return (
    <div className="card edit-form">
      <form onSubmit={submit}>
        <h2 style={{ textAlign: "center", marginBottom: 8 }}>Edit Profile</h2>

        {error && <div className="msg" style={{ background: "#fee2e2", color: "#991b1b" }}>{error}</div>}
        {msg && <div className="msg" style={{ background: "#ecfccb", color: "#166534" }}>{msg}</div>}

        <input value={form.name} onChange={(e) => handleChange("name", e.target.value)} placeholder="Name" />
        <input value={form.phone} onChange={(e) => handleChange("phone", e.target.value)} placeholder="Phone" />
        <input value={form.department} onChange={(e) => handleChange("department", e.target.value)} placeholder="Department" />

        <div style={{ display: "flex", justifyContent: "center", marginTop: 8 }}>
          <button type="submit" className="btn">Update</button>
        </div>
      </form>
    </div>
  );
}
