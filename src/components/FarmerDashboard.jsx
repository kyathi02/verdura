import React from "react";
import "../App.css";

const FarmerDashboard = ({ userRole }) => {
  // Render different dashboards for farmer and buyer
  if (userRole === "buyer") {
    return (
      <div className="dashboard-container">
        <header className="dashboard-header">
          <div className="logo">FarmConnect</div>
          <nav className="main-nav">
            <a href="#">Marketplace</a>
            <a href="#">Orders</a>
            <a href="#">Support</a>
            <a href="#">AI Assistant</a>
          </nav>
          <div className="header-actions">
            <span className="user-name">Welcome</span>
            <span className="user-role">Buyer</span>
          </div>
        </header>
        <aside className="dashboard-sidebar">
          <ul>
            <li className="active">Overview</li>
            <li>Marketplace</li>
            <li>Orders</li>
            <li>Support</li>
            <li>AI Assistant</li>
          </ul>
        </aside>
        <main className="dashboard-main">
          <section className="dashboard-welcome">
            <h2>Buyer Dashboard</h2>
            <p>Welcome back, Buyer!</p>
            <div className="voice-dashboard">Voice-First Dashboard <span className="ai-badge">AI-Powered</span></div>
            <div className="voice-hint">Say "Browse products", "Check orders", or "Get support" to get started</div>
          </section>
          <section className="dashboard-stats">
            <div className="stat-card">
              <div className="stat-label">Total Orders</div>
              <div className="stat-value">8</div>
              <div className="stat-change">+2 this month</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Spent</div>
              <div className="stat-value">₹4,200</div>
              <div className="stat-change">+₹800 this month</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Pending Deliveries</div>
              <div className="stat-value">2</div>
              <div className="stat-change">On the way</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Favorite Sellers</div>
              <div className="stat-value">3</div>
              <div className="stat-change">No change</div>
            </div>
          </section>
          <section className="dashboard-orders">
            <h3>Recent Orders</h3>
            <ul>
              <li>
                <span>Organic Tomatoes</span>
                <span>₹45.99</span>
                <span className="order-status pending">pending</span>
                <span>2 days ago</span>
              </li>
              <li>
                <span>Wild Flower Honey</span>
                <span>₹32.5</span>
                <span className="order-status confirmed">confirmed</span>
                <span>3 days ago</span>
              </li>
              <li>
                <span>Ancient Grain Sourdough</span>
                <span>₹24</span>
                <span className="order-status delivered">delivered</span>
                <span>5 days ago</span>
              </li>
            </ul>
          </section>
          <section className="dashboard-actions">
            <div className="quick-action">Browse Marketplace</div>
            <div className="quick-action">Track Orders</div>
            <div className="quick-action">Get Support</div>
            <div className="quick-action">AI Help</div>
          </section>
        </main>
      </div>
    );
  }

  // Default: Farmer dashboard
  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="logo">FarmConnect</div>
        <nav className="main-nav">
          <a href="#">My Products</a>
          <a href="#">Orders</a>
          <a href="#">Analytics</a>
          <a href="#">Customers</a>
          <a href="#">AI Assistant</a>
        </nav>
        <div className="header-actions">
          <span className="user-name">Welcome</span>
          <span className="user-role">Farmer</span>
        </div>
      </header>
      <aside className="dashboard-sidebar">
        <ul>
          <li className="active">Overview</li>
          <li>My Products</li>
          <li>Orders</li>
          <li>Analytics</li>
          <li>Customers</li>
          <li>AI Assistant</li>
        </ul>
      </aside>
      <main className="dashboard-main">
        <section className="dashboard-welcome">
          <h2>Farmer Dashboard</h2>
          <p>Welcome back, Farmer!</p>
          <div className="voice-dashboard">Voice-First Dashboard <span className="ai-badge">AI-Powered</span></div>
          <div className="voice-hint">Say "Add product", "Check orders", or "Show analytics" to get started</div>
        </section>
        <section className="dashboard-stats">
          <div className="stat-card">
            <div className="stat-label">Total Revenue</div>
            <div className="stat-value">₹28,500</div>
            <div className="stat-change">+12.5%</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Active Products</div>
            <div className="stat-value">18</div>
            <div className="stat-change">+5 this month</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Pending Orders</div>
            <div className="stat-value">12</div>
            <div className="stat-change">Needs attention</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Customer Rating</div>
            <div className="stat-value">4.8</div>
            <div className="stat-change">Excellent</div>
          </div>
        </section>
        <section className="dashboard-orders">
          <h3>Recent Orders</h3>
          <ul>
            <li>
              <span>Sarah Johnson</span>
              <span>₹45.99</span>
              <span className="order-status pending">pending</span>
              <span>2 hours ago</span>
            </li>
            <li>
              <span>Michael Chan</span>
              <span>₹28.5</span>
              <span className="order-status confirmed">confirmed</span>
              <span>4 hours ago</span>
            </li>
            <li>
              <span>Emma Davis</span>
              <span>₹32</span>
              <span className="order-status delivered">delivered</span>
              <span>1 day ago</span>
            </li>
          </ul>
        </section>
        <section className="dashboard-actions">
          <div className="quick-action">Add Product</div>
          <div className="quick-action">View Orders</div>
          <div className="quick-action">Analytics</div>
          <div className="quick-action">AI Help</div>
        </section>
      </main>
    </div>
  );
};

export default FarmerDashboard;
