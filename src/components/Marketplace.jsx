import React from "react";
import "../App.css";

const products = [
  {
    id: 1,
    name: "Organic Heritage Tomatoes",
    desc: "Hand picked heirloom tomatoes grown using traditional sustainable methods",
    price: 45.99,
    tag: "Bestseller",
    organic: true,
    seller: "Green Valley Organic Farm",
    rating: 4.9,
    reviews: 221,
    delivery: "2-3 days",
    sustainability: 88,
  img: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 2,
    name: "Wild Flower Artisan Honey",
    desc: "Raw, unfiltered honey from diverse wildflower meadows",
    price: 32.5,
    tag: "Limited Edition",
    organic: true,
    seller: "Sunny Meadow Apiary",
    rating: 4.8,
    reviews: 148,
    delivery: "1-2 days",
    sustainability: 92,
  img: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 3,
    name: "Ancient Grain Sourdough",
    desc: "Stone ground heritage wheat flour from 100+ year-old varieties",
    price: 24,
    tag: "New",
    organic: true,
    seller: "Ancient Grains Collective",
    rating: 4.7,
    reviews: 254,
    delivery: "3-4 days",
    sustainability: 82,
  img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 4,
    name: "Premium Cold-Pressed Oils",
    desc: "Traditional cold pressed oils from various organic seeds",
    price: 65,
    tag: null,
    organic: true,
    seller: "Traditional Oil Mills",
    rating: 4.8,
    reviews: 186,
    delivery: "2-3 days",
    sustainability: 90,
  img: "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=400&q=80",
  },
];

const Marketplace = () => {
  return (
    <div className="marketplace-container">
      <header className="marketplace-header">
        <div className="logo-search">
          <div className="logo">FarmConnect</div>
          <input className="search-bar" placeholder="Search products, farmers..." />
        </div>
        <nav className="main-nav">
          <a href="#">Products</a>
          <a href="#">Farmers</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </nav>
        <div className="header-actions">
          <button className="cart-btn">🛒</button>
          <button className="user-btn">Demo User ▼</button>
        </div>
      </header>
      <section className="marketplace-hero">
        <div className="hero-content">
          <div>
            <span className="marketplace-badge">Farm Fresh Marketplace</span>
            <h1>Discover Fresh, Sustainable Products</h1>
            <p>Connect directly with verified farmers and enjoy premium quality, value-added agricultural products delivered to your doorstep.</p>
            <div className="marketplace-highlights">
              <span>AI-Verified Quality</span>
              <span>1200+ Farmers</span>
              <span>99% Satisfaction</span>
            </div>
          </div>
          <img className="hero-img" src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308" alt="Marketplace" />
        </div>
      </section>
      <section className="marketplace-filters">
        <input className="product-search" placeholder="Search products or farmers..." />
        <select className="category-select">
          <option>All Categories</option>
        </select>
        <button className="cart-btn">Cart</button>
      </section>
      <section className="quick-filters">
        <button>Highly Rated</button>
        <button>Organic Only</button>
        <button>Fast Delivery</button>
      </section>
      <section className="product-list">
        {products.map((p) => (
          <div className="product-card" key={p.id}>
            {p.tag && <span className="product-tag">{p.tag}</span>}
            <img src={p.img} alt={p.name} className="product-img" />
            <div className="product-info">
              <span className="organic-badge">{p.organic && "🌱 Organic"}</span>
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
              <div className="product-meta">
                <span>{p.seller}</span>
                <span>⭐ {p.rating} ({p.reviews})</span>
                <span>{p.delivery}</span>
              </div>
              <div className="product-bottom">
                <span className="product-price">₹{p.price}</span>
                <button className="add-btn">+ Add</button>
              </div>
              <div className="sustainability-bar">
                <div className="sustainability-fill" style={{ width: `${p.sustainability}%` }}></div>
                <span className="sustainability-label">Sustainability</span>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Marketplace;
