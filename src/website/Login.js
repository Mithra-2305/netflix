import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const login = () => {
    if (name === "" || email === "") {
      alert("Please fill all fields");
      return;
    }

    localStorage.setItem("username", name);
    localStorage.setItem("email", email);

    navigate("/subscribe");
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <div className="login-logo">NETFLIX</div>

        <h2>Sign In</h2>

        <input
          type="text"
          placeholder="Enter Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button onClick={login}>ENTER</button>

        <div className="footer-text">
          Unlimited movies, TV shows and more.
        </div>
      </div>
    </div>
  );
}

export default Login;
