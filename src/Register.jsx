import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

function Register() {
  const [number, setNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(localStorage.getItem("user")); // 🔥 state

  const navigate = useNavigate();

  useEffect(() => {
    if (user && user !== "Guest") {
      navigate("/home");
    }
  }, [user, navigate]);

  const handleRegister = () => {
    if (!number || !otp || !password) {
      alert("Please fill all fields ❌");
      return;
    }

    localStorage.setItem("user", number);
    setUser(number); // 🔥 state update

    alert("Registration successful ✅");
    navigate("/home");
  };

  const sendOtp = () => {
    if (!number) {
      alert("Enter number first ❌");
      return;
    }

    alert("OTP Sent to " + number + " ✅");
  };

  const handleGuest = () => {
    localStorage.setItem("user", "Guest");
    setUser("Guest"); // 🔥 update state
    navigate("/home");
  };

  return (
    <div className="register">
      <h2>Register</h2>

      <div className="otp-box">
        <input
          type="text"
          placeholder="Enter your number"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
        />
        <button className="ot" onClick={sendOtp}>
          Send OTP
        </button>
      </div>

      <input
        className="otp"
        type="text"
        placeholder="Enter OTP"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
      />

      <input
        className="pass"
        type="password"
        placeholder="Enter your Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {/* 🔥 FIXED CONDITION */}
      {( !user || user === "Guest" ) && (
        <button className="main-btn" onClick={handleRegister}>
          Register
        </button>
      )}

      {!user && (
        <button className="guest-btn" onClick={handleGuest}>
          Continue as Guest
        </button>
      )}

      {user === "Guest" && (
        <p style={{ marginTop: "10px", color: "#ccc" }}>
          You are using Guest mode. Register to save your data 🔐
        </p>
      )}
    </div>
  );
}

export default Register;