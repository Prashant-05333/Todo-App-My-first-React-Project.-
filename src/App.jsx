import React from "react";
import { BrowserRouter, Routes, Route,Link,Navigate } from "react-router-dom";
import "./App.css";
import Home from "./Home.jsx";
import Login from "./Login.jsx";
import About from "./About.jsx";
import Navbar from "./Navbar.jsx";
import Register from "./Register.jsx";

import ProtectedRoute from "./ProtectedRoute.jsx";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element ={<Navigate to= "/home "/>}/>
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
       
        <Route path="/register" element={<Register />} />
        <Route path="/about" element={<About />} />
      
        <Route 
        path="/login" element={<Login />} />
    
       
      </Routes>
      
    </BrowserRouter>
  );
}

export default App;