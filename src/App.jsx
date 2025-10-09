import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, Navigate, useNavigate } from "react-router-dom";
import Login from "./components/Login";
import Marketplace from "./components/Marketplace";
import FarmerDashboard from "./components/FarmerDashboard";
import BuyerDashboard from "./components/BuyerDashboard";
import "./App.css";




function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null); // 'farmer' or 'buyer'

  // Handler to be passed to Login component
  const handleLogin = (role) => {
    setIsLoggedIn(true);
    setUserRole(role);
  };

  return (
    <Router>
      <div className="main-wrapper">
        <header className="main-header">
          <div className="logo-area">
            <img src="https://cdn-icons-png.flaticon.com/512/2909/2909765.png" alt="FarmConnect Logo" className="main-logo" />
            <span className="brand-title">FarmConnect</span>
          </div>
          <nav className="main-nav">
            <Link to="/marketplace" className="nav-link">Marketplace</Link>
            {isLoggedIn && <Link to="/dashboard" className="nav-link">Dashboard</Link>}
            <Link to="/login" className="nav-link">Login</Link>
          </nav>
        </header>
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/dashboard" element={
              isLoggedIn
                ? userRole === "buyer"
                  ? <BuyerDashboard />
                  : <FarmerDashboard userRole={userRole} />
                : <Navigate to="/login" replace />
            } />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
