import "../Css_files/auth.css";
import BASE_URL from "../api/api";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const addUser = () => {
    const username = document.getElementById("username");
    const password = document.getElementById("password");
    const email = document.getElementById("email");

    const params = new URLSearchParams();
    params.append("username", username.value);
    params.append("password", password.value);
    params.append("email", email.value);

    fetch(`${BASE_URL}/user/add`, {
      method: "POST",
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token"),
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: params,
    })
      .then(() => {
        alert("User Added Successfully");

        // ✅ Clear input fields
        username.value = "";
        password.value = "";
        email.value = "";

        // ✅ Navigate to login page
        navigate("/login");
      })
      .catch(() => alert("Error"));
  };

  return (
    <div className="container">
      <h2>Add User</h2>

      <input id="username" placeholder="UserID" />

      {/* Password with Eye Toggle */}
      <div className="password-wrapper">
        <input
          id="password"
          type={showPassword ? "text" : "password"}
          placeholder="Password"
        />

        <span
          className="eye-icon"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? (
            /* Eye Open */
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          ) : (
            /* Eye Closed */
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M1 1l22 22" />
              <path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-7 0-11-7-11-7a21.82 21.82 0 0 1 5.06-5.94" />
              <path d="M9.53 9.53a3 3 0 0 0 4.24 4.24" />
              <path d="M12 5c7 0 11 7 11 7a21.82 21.82 0 0 1-5.06 5.94" />
            </svg>
          )}
        </span>
      </div>

      <input id="email" placeholder="Email" />

      <button onClick={addUser}>Register</button>
    </div>
  );
}

export default Register;
