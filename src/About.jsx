import React from "react";

function About() {
  return (
    <div className="about">

      <h2>🚀 About This App</h2>

      <div className="about-card">
        <p>
          This is a modern <span>Todo Application</span> built using React.  
          It helps you manage your daily tasks in a smart and efficient way.
        </p>
      </div>

      <div className="about-card">
        <h3>✨ Features</h3>
        <ul>
          <li>✔ Add, Edit, Delete Tasks</li>
          <li>✔ Mark tasks as Completed</li>
          <li>✔ Progress Tracking</li>
          <li>✔ Login Authentication</li>
          <li>✔ Protected Routes</li>
          <li>✔ Data saved using Local Storage</li>
        </ul>
      </div>

      <div className="about-card">
        <h3>🛠 Technologies Used</h3>
        <p>React, CSS, React Router, Local Storage</p>
      </div>

      <div className="about-card highlight">
        <h2>💻 Developed by <strong>Prashant Raj</strong></h2>
      </div>

    </div>
  );
}

export default About;