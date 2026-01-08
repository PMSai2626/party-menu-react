import { useState } from "react";

export default function Navbar({ activeTab, onTabChange, search, setSearch }) {
  const tabs = ["Starters", "Mains", "Desserts", "Drinks"];

  return (
    <header className="navbar">
      {/* Left */}
      <div className="nav-left">
        <button className="back-btn">←</button>
        <h2 className="title">Party Menu</h2>
      </div>

      {/* Center */}
      <div className="nav-center">
        <div className="search-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search for dishes, ingredients..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select className="category-select">
          <option>All Categories</option>
          <option>North Indian</option>
          <option>South Indian</option>
          <option>Chinese</option>
        </select>
      </div>

      {/* Right */}
      <div className="nav-right">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`nav-tab ${activeTab === tab ? "active" : ""}`}
            onClick={() => onTabChange(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
    </header>
  );
}
