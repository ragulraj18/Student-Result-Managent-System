import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../css/Sidebar.css';

const Sidebar = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { path: '/student-dashboard', icon: '🏠', label: 'Home' },
    { path: '/student-profile', icon: '👤', label: 'Profile' },
    { path: '/student-results', icon: '📊', label: 'Results' },
    { path: '/about', icon: 'ℹ️', label: 'About' }
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h3>RRR University</h3>
        <p>{user.name}</p>
      </div>
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <div
            key={item.path}
            className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
            onClick={() => navigate(item.path)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </div>
        ))}
      </nav>
      <button className="logout-btn" onClick={onLogout}>Logout</button>
    </div>
  );
};

export default Sidebar;
