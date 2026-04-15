import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const user = localStorage.getItem("user");

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="nav">

      {/* LEFT SIDE */}
      <div className="nav-left">
         <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/Performance">Performance</Link>
      </div>

      {/* RIGHT PROFILE */}
      <div className="profile-section">
        <div
          className="profile-icon"
          onClick={() => setOpen(!open)}
        >
          👤
        </div>

        {open && (
          <div className="dropdown">
            <p>Hello {user} 👋</p><hr></hr>

            {/* 👇 REGISTER ADD KIYA */}
             <Link to="/register" className="dropdown-btn">Register</Link>

            {/* 👇 LOGIN */}
            {!user && <Link to="/login">Login</Link>}<hr></hr>

            {/* 👇 LOGOUT */}
            {user && <button onClick={logout}>Logout</button>}
          </div>
        )}
      </div>

    </div>
  );
}

export default Navbar;