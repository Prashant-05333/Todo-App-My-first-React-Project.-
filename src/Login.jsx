import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {
    if (user && pass) {
      localStorage.setItem("user", user);
      navigate("/");
    } else {
      alert("Enter details");
    }
  };

  return (
    <div className="login">
      <h2>Login</h2>

      <input
        placeholder="Username"
        onChange={(e) => setUser(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPass(e.target.value)}
      />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;