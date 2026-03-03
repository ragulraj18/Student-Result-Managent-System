import React from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import '../css/Pages.css';

const Home = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="page-container">
      <Sidebar user={user} onLogout={handleLogout} />
      <div className="main-content">
        <div className="page-header">
          <h1>Welcome to RRR University Portal</h1>
          <p>Hello, {user.name}! 👋</p>
        </div>
        <div className="cards-grid">
          <div className="info-card" onClick={() => navigate('/student-profile')}>
            <div className="card-icon">👤</div>
            <h3>My Profile</h3>
            <p>View your personal information and academic details</p>
          </div>
          <div className="info-card" onClick={() => navigate('/student-results')}>
            <div className="card-icon">📊</div>
            <h3>My Results</h3>
            <p>Check your exam results and performance</p>
          </div>
          <div className="info-card" onClick={() => navigate('/about')}>
            <div className="card-icon">ℹ️</div>
            <h3>About</h3>
            <p>Learn more about RRR University</p>
          </div>
        </div>
        <div className="welcome-section">
          <h2>Quick Stats</h2>
          <div className="stats-grid">
            <div className="stat-box">
              <h4>Department</h4>
              <p>{user.department}</p>
            </div>
            <div className="stat-box">
              <h4>Roll Number</h4>
              <p>{user.rollNumber}</p>
            </div>
            <div className="stat-box">
              <h4>University</h4>
              <p>{user.college}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
