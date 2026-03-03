import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../css/Navbar.css';

const Navbar = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: '/student-profile', label: 'Profile' },
    { path: '/student-results', label: 'Results' },
    { path: '/about', label: 'About Institution' },
    { path: '/contact', label: 'Contact' }
  ];

  return (
    <nav className="navbar-container">
      <div className="navbar-content">
        <div className="navbar-brand">RRR University</div>
        <div className="navbar-menu">
          {navItems.map((item) => (
            <div
              key={item.path}
              className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
              onClick={() => navigate(item.path)}
            >
              {item.label}
            </div>
          ))}
        </div>
        <div className="navbar-user">
          <span className="user-name">Welcome, {user.name}</span>
          <button className="logout-button" onClick={onLogout}>Logout</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
