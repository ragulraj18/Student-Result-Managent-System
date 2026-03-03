import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { getResult } from '../services/api';
import '../css/Pages.css';

const Results = () => {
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

  const calculateGrade = (percentage) => {
    if (percentage >= 90) return 'O';
    if (percentage >= 80) return 'A+';
    if (percentage >= 70) return 'A';
    if (percentage >= 60) return 'B+';
    if (percentage >= 50) return 'B';
    return 'U';
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="page-container">
      <Navbar user={user} onLogout={handleLogout} />
      <div className="main-content">
        {loading ? (
          <div className="loading">Loading results...</div>
        ) : result ? (
          <div className="result-container">
            <h2 style={{ textAlign: 'center', color: '#667eea', marginBottom: '30px' }}>Examination Results</h2>
            <div className="result-header-info">
              <div className="info-item">
                <span>Name:</span> <strong>{result.studentName}</strong>
              </div>
              <div className="info-item">
                <span>Roll Number:</span> <strong>{result.rollNumber}</strong>
              </div>
            </div>
            <div className="result-table-container">
              <table className="result-table">
                <thead>
                  <tr>
                    <th>Subject</th>
                    <th>Marks Obtained</th>
                    <th>Max Marks</th>
                    <th>Percentage</th>
                    <th>Grade</th>
                  </tr>
                </thead>
                <tbody>
                  {result.subjects.map((sub, idx) => {
                    const percentage = (sub.marks / sub.maxMarks) * 100;
                    const grade = calculateGrade(percentage);
                    return (
                      <tr key={idx}>
                        <td>{sub.name}</td>
                        <td>{sub.marks}</td>
                        <td>{sub.maxMarks}</td>
                        <td>{percentage.toFixed(2)}%</td>
                        <td><strong style={{ color: grade === 'U' ? '#dc3545' : '#28a745' }}>{grade}</strong></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="result-summary">
              <div className="summary-card">
                <h4>Total Marks</h4>
                <p className="summary-value">{result.totalMarks}</p>
              </div>
              <div className="summary-card">
                <h4>Percentage</h4>
                <p className="summary-value">{result.percentage.toFixed(2)}%</p>
              </div>
              <div className="summary-card">
                <h4>Overall Grade</h4>
                <p className={`summary-value ${calculateGrade(result.percentage) === 'U' ? 'fail' : 'pass'}`}>
                  {calculateGrade(result.percentage)}
                </p>
              </div>
              <div className="summary-card">
                <h4>Status</h4>
                <p className={`summary-value ${result.status === 'Pass' ? 'pass' : 'fail'}`}>
                  {result.status}
                </p>
              </div>
            </div>
            <div style={{ marginTop: '30px', padding: '20px', background: 'rgba(102, 126, 234, 0.1)', borderRadius: '10px' }}>
              <h4 style={{ color: '#667eea', marginBottom: '15px' }}>Grading System:</h4>
              <p style={{ margin: '5px 0' }}>O: 90-100 | A+: 80-89 | A: 70-79 | B+: 60-69 | B: 50-59 | U: Below 50 (Fail)</p>
            </div>
          </div>
        ) : (
          <div className="no-result-box">
            <h3>No Results Available</h3>
            <p>Your examination results have not been published yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Results;
