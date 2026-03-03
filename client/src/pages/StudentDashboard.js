import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getResult } from '../services/api';
import '../css/Dashboard.css';

const StudentDashboard = () => {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    fetchResult();
  }, []);

  const fetchResult = async () => {
    try {
      const response = await getResult(user.rollNumber);
      setResult(response.data);
    } catch (err) {
      console.log(err.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <nav className="navbar">
        <h2>RRR University - Student Portal</h2>
        <div className="navbar-right">
          <span>Welcome, {user.name}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <div className="content">
        <div className="dashboard-grid">
          <div className="profile-card">
            <h3>Student Profile</h3>
            <div className="profile-info">
              <div className="profile-item">
                <span className="profile-label">Name</span>
                <span className="profile-value">{user.name}</span>
              </div>
              <div className="profile-item">
                <span className="profile-label">Roll Number</span>
                <span className="profile-value">{user.rollNumber}</span>
              </div>
              <div className="profile-item">
                <span className="profile-label">Email</span>
                <span className="profile-value">{user.email}</span>
              </div>
              <div className="profile-item">
                <span className="profile-label">Department</span>
                <span className="profile-value">{user.department || 'Computer Science'}</span>
              </div>
            </div>
            <div className="university-badge">RRR UNIVERSITY</div>
          </div>

          {loading ? (
            <div className="result-card"><p>Loading...</p></div>
          ) : result ? (
            <div className="result-card">
              <h3>Result Card</h3>
              <table>
                <thead>
                  <tr>
                    <th>Subject</th>
                    <th>Marks Obtained</th>
                    <th>Max Marks</th>
                  </tr>
                </thead>
                <tbody>
                  {result.subjects.map((sub, idx) => (
                    <tr key={idx}>
                      <td>{sub.name}</td>
                      <td>{sub.marks}</td>
                      <td>{sub.maxMarks}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="summary">
                <p><strong>Total Marks:</strong> {result.totalMarks}</p>
                <p><strong>Percentage:</strong> {result.percentage.toFixed(2)}%</p>
                <p><strong>Status:</strong> <span className={result.status === 'Pass' ? 'pass' : 'fail'}>{result.status}</span></p>
              </div>
            </div>
          ) : (
            <div className="no-result">
              <p>No result published yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
