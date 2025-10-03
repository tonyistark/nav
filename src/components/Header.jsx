import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <header className="header">
      <div className="header-left">
        <h1 className="logo">DEALER NAVIGATOR</h1>
        <nav className="nav-menu">
          <Link to="/leads" className={isActive('/leads') ? 'active' : ''}>Leads</Link>
          <Link to="/applications" className={isActive('/applications') ? 'active' : ''}>Applications</Link>
          <Link to="/chat" className={isActive('/chat') ? 'active' : ''}>Chat</Link>
          <Link to="/accounting" className={isActive('/accounting') ? 'active' : ''}>Accounting</Link>
          <Link to="/reporting" className={isActive('/reporting') ? 'active' : ''}>Reporting</Link>
          <Link to="/marketing" className={isActive('/marketing') ? 'active' : ''}>Marketing</Link>
          <Link to="/muse" className={isActive('/muse') ? 'active' : ''}>Muse</Link>
        </nav>
      </div>
      <div className="header-right">
        <div className="location-dropdown">
          <span className="location-icon">📍</span>
          <span>Archer Kia</span>
          <span className="dropdown-arrow">▼</span>
        </div>
        <button className="settings-btn">⚙️</button>
      </div>
    </header>
  );
};

export default Header;
