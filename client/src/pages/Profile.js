import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import '../css/ProfilePage.css';

const Profile = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const calculateCurrentYear = () => {
    if (!user.yearOfJoining) return 'N/A';
    const currentYear = new Date().getFullYear();
    const yearsPassed = currentYear - parseInt(user.yearOfJoining);
    
    if (yearsPassed === 0) return '1st Year';
    if (yearsPassed === 1) return '2nd Year';
    if (yearsPassed === 2) return '3rd Year';
    if (yearsPassed === 3) return '4th Year';
    if (yearsPassed >= 4) return '4th Year';
    return '1st Year';
  };

  const getAcademicYearRange = () => {
    if (!user.yearOfJoining) return 'N/A';
    const startYear = parseInt(user.yearOfJoining);
    const endYear = startYear + 4;
    return `${startYear} - ${endYear}`;
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="page-container">
      <Navbar user={user} onLogout={handleLogout} />
      <div className="profile-page-content">
        <div className="profile-info-card">
          <h2 className="card-title">Personal Information</h2>
          <div className="info-grid">
            <div className="info-box">
              <div className="info-content">
                <span className="info-label">Full Name</span>
                <span className="info-value">{user.name}</span>
              </div>
            </div>
            <div className="info-box">
              <div className="info-content">
                <span className="info-label">Roll Number</span>
                <span className="info-value">{user.rollNumber}</span>
              </div>
            </div>
            <div className="info-box">
              <div className="info-content">
                <span className="info-label">Email Address</span>
                <span className="info-value">{user.email}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="profile-info-card">
          <h2 className="card-title">Academic Information</h2>
          <div className="info-grid">
            <div className="info-box">
              <div className="info-content">
                <span className="info-label">Department</span>
                <span className="info-value">{user.department}</span>
              </div>
            </div>
            <div className="info-box">
              <div className="info-content">
                <span className="info-label">College</span>
                <span className="info-value">{user.college}</span>
              </div>
            </div>
            <div className="info-box">
              <div className="info-content">
                <span className="info-label">Year of Joining</span>
                <span className="info-value">{user.yearOfJoining || 'N/A'}</span>
              </div>
            </div>
            <div className="info-box">
              <div className="info-content">
                <span className="info-label">Current Year</span>
                <span className="info-value">{calculateCurrentYear()}</span>
              </div>
            </div>
            <div className="info-box">
              <div className="info-content">
                <span className="info-label">Academic Year</span>
                <span className="info-value">{getAcademicYearRange()}</span>
              </div>
            </div>
            <div className="info-box">
              <div className="info-content">
                <span className="info-label">Course Duration</span>
                <span className="info-value">4 Years</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
