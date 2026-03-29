import "../Css_files/user.css";
import BASE_URL from "../api/api";

function UserDashboard() {
  const token = localStorage.getItem("token");

  const viewCertificate = () => {
    fetch(`${BASE_URL}/user/certificate`, {
      headers: { Authorization: "Bearer " + token }
    })
      .then(res => {
        if (!res.ok) {
          throw new Error("No certificate found");
        }
        return res.blob();
      })
      .then(blob => {
        window.open(URL.createObjectURL(blob));
      })
      .catch(err => {
        alert(err.message);
      });
  };

  const downloadCertificate = () => {
    fetch(`${BASE_URL}/user/certificate/download`, {
      headers: { Authorization: "Bearer " + token }
    })
      .then(res => {
        if (!res.ok) {
          throw new Error("No certificate found");
        }
        return res.blob();
      })
      .then(blob => {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "certificate.pdf";
        a.click();
      })
      .catch(err => {
        alert(err.message);
      });
  };

  return (
    <div className="container">
      <h2>User Dashboard</h2>
      <button onClick={viewCertificate}>View Certificate</button>
      <button onClick={downloadCertificate}>Download Certificate</button>
    </div>
  );
}

export default UserDashboard;
