import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginStudent } from '../services/api';
import '../css/Auth.css';

const Login = () => {
  const [formData, setFormData] = useState({ rollNumber: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await loginStudent({ rollNumber: formData.rollNumber, password: formData.password });
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      navigate('/student-dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="university-name">RRR University</div>
        <h2>Student Login</h2>
        {error && <div className="error">{error}</div>}
        <form onSubmit={handleSubmit} autoComplete="off">
          <input
            type="text"
            name="rollNumber"
            placeholder="Roll Number"
            value={formData.rollNumber}
            onChange={handleChange}
            autoComplete="off"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            autoComplete="new-password"
            required
          />
          <button type="submit">Login</button>
        </form>
        <p>Don't have an account? <span onClick={() => navigate('/register')}>Register</span></p>
        <p style={{ marginTop: '10px', fontSize: '12px', color: '#999' }}>Admin? <span onClick={() => navigate('/admin/login')} style={{ color: '#667eea', cursor: 'pointer', textDecoration: 'underline' }}>Login here</span></p>
      </div>
    </div>
  );
};

export default Login;
