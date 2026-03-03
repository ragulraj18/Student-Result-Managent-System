import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import '../css/Contact.css';

const Contact = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailtoLink = `mailto:phisingguard@gmail.com?subject=Inquiry from ${formData.name}&body=Name: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0APhone: ${formData.phone}%0D%0A%0D%0AMessage:%0D%0A${formData.message}`;
    window.location.href = mailtoLink;
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="page-container">
      <Navbar user={user} onLogout={handleLogout} />
      <div className="contact-page">
        <div className="contact-hero">
          <h1>Contact Us</h1>
          <p>We're here to help and answer any questions you might have</p>
        </div>

        <div className="contact-container">
          <div className="contact-grid">
            <div className="contact-info-section">
              <h2>Get In Touch</h2>
              <div className="info-cards">
                <div className="info-card">
                  <h3>Address</h3>
                  <p>Rajapalayam - Sivakasi Road, Rajapalayam<br/>Virudhunagar District, Tamil Nadu - 626117</p>
                </div>
                <div className="info-card">
                  <h3>Email</h3>
                  <p>info@rrruniversity.edu<br/>admissions@rrruniversity.edu<br/>phisingguard@gmail.com</p>
                </div>
                <div className="info-card">
                  <h3>Phone</h3>
                  <p>Main Office: +91 4563 289000<br/>Admissions: +91 4563 289001<br/>Support: +91 4563 289002</p>
                </div>
                <div className="info-card">
                  <h3>Office Hours</h3>
                  <p>Monday - Friday: 9:00 AM - 5:00 PM<br/>Saturday: 9:00 AM - 1:00 PM<br/>Sunday: Closed</p>
                </div>
              </div>
            </div>

            <div className="inquiry-form-section">
              <h2>Send Us a Message</h2>
              <form className="inquiry-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Name *</label>
                  <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label>Email *</label>
                  <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label>Phone Number *</label>
                  <input type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label>Message *</label>
                  <textarea value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} required></textarea>
                </div>
                <button type="submit" className="submit-btn">Send Message</button>
              </form>
            </div>
          </div>

          <div className="map-section">
            <h2>Find Us on Map</h2>
            <div className="map-container">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3935.3044557484986!2d77.5142869!3d9.4822257!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b06e889902bcc45%3A0x789aff6d63c7062a!2sRamco%20Institute%20of%20Technology!5e0!3m2!1sen!2sin!4v1772510529235!5m2!1sen!2sin" allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
            </div>
          </div>

          <div className="departments-section">
            <h2>Department Contacts</h2>
            <div className="departments-grid">
              <div className="dept-card">
                <h3>Computer Science & Engineering</h3>
                <p>cse@rrruniversity.edu | Ext: 101</p>
              </div>
              <div className="dept-card">
                <h3>Information Technology</h3>
                <p>it@rrruniversity.edu | Ext: 102</p>
              </div>
              <div className="dept-card">
                <h3>Electronics & Communication</h3>
                <p>ece@rrruniversity.edu | Ext: 103</p>
              </div>
              <div className="dept-card">
                <h3>Electrical & Electronics</h3>
                <p>eee@rrruniversity.edu | Ext: 104</p>
              </div>
              <div className="dept-card">
                <h3>Mechanical Engineering</h3>
                <p>mech@rrruniversity.edu | Ext: 105</p>
              </div>
              <div className="dept-card">
                <h3>Civil Engineering</h3>
                <p>civil@rrruniversity.edu | Ext: 106</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
