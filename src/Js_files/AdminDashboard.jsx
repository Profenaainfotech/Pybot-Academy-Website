import { useEffect, useState } from "react";
import "../Css_files/admin.css";
import BASE_URL from "../api/api";

function AdminDashboard() {
  const token = localStorage.getItem("token");

  const [users, setUsers] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [search, setSearch] = useState("");

  // 🔴 DELETE USER
const deleteUser = (userId) => {
  if (!window.confirm("Delete this user permanently?")) return;

  fetch(`${BASE_URL}/admin/user/${userId}`, {
    method: "DELETE",
    headers: { Authorization: "Bearer " + token }
  })
    .then(() => {
      // remove user from UI immediately
      setUsers(prev => prev.filter(u => u.id !== userId));
    });
};


  /* ===============================
     LOAD USERS
  =============================== */
  useEffect(() => {
    fetch(`${BASE_URL}/admin/users`, {
      headers: { Authorization: "Bearer " + token }
    })
      .then(res => res.json())
      .then(data => setUsers(Array.isArray(data) ? data : []))
      .catch(() => setUsers([]));
  }, [token]);

  /* ===============================
     LOAD CERTIFICATES
  =============================== */
  const loadCertificates = () => {
    fetch(`${BASE_URL}/admin/certificates`, {
      headers: { Authorization: "Bearer " + token }
    })
      .then(res => res.json())
      .then(data => setCertificates(Array.isArray(data) ? data : []))
      .catch(() => setCertificates([]));
  };

  useEffect(() => {
    loadCertificates();
  }, [token]);

  /* ===============================
     UPLOAD
  =============================== */
  const upload = () => {
    const userId = document.getElementById("userId").value;
    const front = document.getElementById("front").files[0];
    const back = document.getElementById("back").files[0];

    if (!userId || !front || !back) {
      alert("All fields required");
      return;
    }

    const formData = new FormData();
    formData.append("userId", userId);
    formData.append("front", front);
    formData.append("back", back);

    fetch(`${BASE_URL}/admin/upload`, {
      method: "POST",
      headers: { Authorization: "Bearer " + token },
      body: formData
    })
      .then(res => res.text())
      .then(msg => {
        alert(msg);
        document.getElementById("userId").value = "";
        document.getElementById("front").value = "";
        document.getElementById("back").value = "";
        loadCertificates();
      });
  };

  /* ===============================
     DELETE
  =============================== */
  const deleteCard = (userId) => {
    if (!window.confirm("Delete this certificate?")) return;

    fetch(`${BASE_URL}/admin/certificate/${userId}`, {
      method: "DELETE",
      headers: { Authorization: "Bearer " + token }
    }).then(() => loadCertificates());
  };

  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div className="admin-container">
      <h2 className="page-title">Admin Certificate Management</h2>

      {/* USERS */}
      <section className="section">
        <h3>Registered Users Details</h3>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Register ID</th>
                <th>User ID</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr><td colSpan="3">No users found</td></tr>
              ) : (
                users.map(u => (
                  <tr key={u.id}>
                    <td>{u.id}</td>
                    <td>{u.username}</td>
                    <td>{u.email}</td>
                     <td>
    <button
      className="delete-btn"
      onClick={() => deleteUser(u.id)}
    >
      Delete
    </button>
  </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* UPLOAD */}
      <section className="upload-card">
        <h3>Upload / Update Certificate</h3>
        <div className="upload-grid">
          <input id="userId" type="number" placeholder="Enter Register ID" />
          <input id="front" type="file" accept="application/pdf" />
          <input id="back" type="file" accept="application/pdf" />
        </div>
        <div className="upload-actions">
          <button onClick={upload} className="upload-btn">Upload Certificate</button>
          <button className="logout-btn" onClick={logout}>Logout</button>
        </div>
      </section>

      {/* SEARCH */}
      <input
        className="search"
        placeholder="Search certificate by Register ID"
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* CARDS */}
      <section className="cards-section">
        <div className="cards">
          {certificates
            .filter(c => c.userId.toString().includes(search))
            .map(c => (
              <div className="card" key={c.userId}>
                <div className="card-header">
                  <span>Reg ID</span>
                  <strong>{c.userId}</strong>
                  
                </div>

                {/* ✅ IMAGE PREVIEW (PDF → IMAGE via backend) */}
                <div className="pdf-row">
                  <img
                    src={`${BASE_URL}/preview?path=certificates/${c.userId}_front.pdf`}
                    className="pdf-preview"
                    alt="Front Preview"
                  />
                  <img
                    src={`${BASE_URL}/preview?path=certificates/${c.userId}_back.pdf`}
                    className="pdf-preview"
                    alt="Back Preview"
                  />
                </div>

                <div className="card-actions">
                  <button
                    className="edit-btn"
                    onClick={() => {
                      document.getElementById("userId").value = c.userId;
                      alert("Upload new certificate to update");
                    }}
                  >
                    Edit
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => deleteCard(c.userId)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
        </div>
      </section>
    </div>
  );
}
export default AdminDashboard;
