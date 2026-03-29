import { Link } from "react-router-dom";
import "../Css_files/auth.css";
import BASE_URL from "../api/api";
import { useState } from "react";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const login = () => {
    fetch(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userName: document.getElementById("username").value,
        password: document.getElementById("password").value
      })
    })
      .then(res => {
        // 🔴 BLOCK UNAUTHORIZED USERS HERE
        if (!res.ok) {
          throw new Error("Invalid username or password");
        }
        return res.json();
      })
      .then(data => {
        // ✅ ONLY REGISTERED & VALID USERS REACH HERE
        if (!data.token || !data.role) {
          throw new Error("Invalid login response");
        }

        localStorage.setItem("token", data.token);
        localStorage.setItem("role", data.role);

        if (data.role === "ROLE_ADMIN") {
          window.location.href = "/admin";
        } else if (data.role === "ROLE_USER") {
          window.location.href = "/user";
        } else {
          throw new Error("Unknown role");
        }
      })
      .catch(err => {
        alert(err.message);
        localStorage.clear(); // 🔥 prevent fake login
      });
  };

  return (
    <div className="container">
      <h2>Login</h2>

      <input id="username" placeholder="User ID" />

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
            /* Eye Closed (Slash) */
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

      <button onClick={login}>Login</button>

      <p>
        New User? <Link to="/register">Register</Link>
      </p>
    </div>
  );
}

export default Login;
