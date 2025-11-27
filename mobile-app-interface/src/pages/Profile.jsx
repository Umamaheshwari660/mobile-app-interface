// pages/Profile.js
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Profile = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="page">
      <div className="profile-header">
        <div className="profile-avatar">AJ</div>
        <div className="profile-name">Alex Johnson</div>
        <div className="profile-role">Senior Developer</div>
        <div className="profile-stats">
          <div className="profile-stat">
            <div className="stat-number">42</div>
            <div className="stat-name">Projects</div>
          </div>
          <div className="profile-stat">
            <div className="stat-number">128</div>
            <div className="stat-name">Tasks</div>
          </div>
          <div className="profile-stat">
            <div className="stat-number">96%</div>
            <div className="stat-name">Rating</div>
          </div>
        </div>
      </div>

      <div className="profile-section">
        <h2 className="section-title">Account</h2>
        <div className="profile-item">
          <div className="item-icon">📧</div>
          <div className="item-details">
            <div className="item-title">Email</div>
            <div className="item-subtitle">alex.johnson@example.com</div>
          </div>
        </div>
        <div className="profile-item">
          <div className="item-icon">📱</div>
          <div className="item-details">
            <div className="item-title">Phone</div>
            <div className="item-subtitle">+1 (555) 123-4567</div>
          </div>
        </div>
        <div className="profile-item">
          <div className="item-icon">📍</div>
          <div className="item-details">
            <div className="item-title">Location</div>
            <div className="item-subtitle">San Francisco, CA</div>
          </div>
        </div>
      </div>

      <div className="profile-section">
        <h2 className="section-title">Preferences</h2>
        <div className="profile-item">
          <div className="item-icon">🌙</div>
          <div className="item-details">
            <div className="item-title">Dark Mode</div>
            <div className="item-subtitle">Enabled</div>
          </div>
        </div>
        <div className="profile-item">
          <div className="item-icon">🔔</div>
          <div className="item-details">
            <div className="item-title">Notifications</div>
            <div className="item-subtitle">Enabled</div>
          </div>
        </div>
      </div>

      <div className="navbar">
        <div 
          className={`nav-item ${location.pathname === '/' ? 'active' : ''}`}
          onClick={() => navigate('/')}
        >
          <div className="nav-icon">🏠</div>
          <div className="nav-label">Home</div>
        </div>
        <div 
          className={`nav-item ${location.pathname === '/profile' ? 'active' : ''}`}
          onClick={() => navigate('/profile')}
        >
          <div className="nav-icon">👤</div>
          <div className="nav-label">Profile</div>
        </div>
        <div 
          className={`nav-item ${location.pathname === '/settings' ? 'active' : ''}`}
          onClick={() => navigate('/settings')}
        >
          <div className="nav-icon">⚙️</div>
          <div className="nav-label">Settings</div>
        </div>
      </div>
    </div>
  );
};

export default Profile;