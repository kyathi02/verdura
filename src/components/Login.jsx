import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";


const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("farmer");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }
    setError("");
    if (onLogin) onLogin(role);
    navigate("/dashboard");
    // Simulate login success (replace with real logic)
    // alert("Login successful!\nEmail: " + email);
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-logo">
          <img src="https://cdn-icons-png.flaticon.com/512/2909/2909765.png" alt="FarmConnect Logo" style={{width: 48, height: 48}} />
        </div>
        <h2>Welcome to FarmConnect</h2>
        <p className="subtitle">Join our sustainable farming marketplace</p>
        <div className="login-tabs">
          <button className="active">Sign In</button>
          <button>Join Now</button>
        </div>
        <div className="role-select" style={{ display: 'flex', gap: 16, margin: '16px 0', justifyContent: 'center' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <input type="radio" name="role" value="farmer" checked={role === "farmer"} onChange={() => setRole("farmer")} />
            Farmer
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <input type="radio" name="role" value="buyer" checked={role === "buyer"} onChange={() => setRole("buyer")} />
            Buyer
          </label>
        </div>
        <form className="login-form" onSubmit={handleSubmit}>
          <label>Email Address</label>
          <input type="email" placeholder="Enter your email" value={email} onChange={e => setEmail(e.target.value)} />
          <label>Password</label>
          <input type="password" placeholder="Enter your password" value={password} onChange={e => setPassword(e.target.value)} />
          <button className="login-btn" type="submit">Sign In</button>
        </form>
        {error && <div style={{color: '#f87171', marginTop: 8, fontSize: '0.98rem'}}>{error}</div>}
        <div className="login-footer">
          <a href="#">Forgot your password?</a>
        </div>
      </div>
    </div>
  );
};

export default Login;
