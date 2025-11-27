// pages/Settings.js
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Settings = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="page">
      <h1 className="section-title" style={{marginBottom: '25px'}}>Settings</h1>

      <div className="settings-section">
        <h2 className="settings-title">Appearance</h2>
        <div className="setting-item">
          <div className="setting-info">
            <div className="setting-icon">🌙</div>
            <div className="setting-text">Dark Mode</div>
          </div>
          <label className="toggle">
            <input type="checkbox" defaultChecked />
            <span className="toggle-slider"></span>
          </label>
        </div>
        <div className="setting-item">
          <div className="setting-info">
            <div className="setting-icon">🔤</div>
            <div className="setting-text">Font Size</div>
          </div>
          <div className="setting-text">Medium</div>
        </div>
      </div>

      <div className="settings-section">
        <h2 className="settings-title">Notifications</h2>
        <div className="setting-item">
          <div className="setting-info">
            <div className="setting-icon">📱</div>
            <div className="setting-text">Push Notifications</div>
          </div>
          <label className="toggle">
            <input type="checkbox" defaultChecked />
            <span className="toggle-slider"></span>
          </label>
        </div>
        <div className="setting-item">
          <div className="setting-info">
            <div className="setting-icon">📧</div>
            <div className="setting-text">Email Notifications</div>
          </div>
          <label className="toggle">
            <input type="checkbox" />
            <span className="toggle-slider"></span>
          </label>
        </div>
        <div className="setting-item">
          <div className="setting-info">
            <div className="setting-icon">🔔</div>
            <div className="setting-text">Sound</div>
          </div>
          <label className="toggle">
            <input type="checkbox" defaultChecked />
            <span className="toggle-slider"></span>
          </label>
        </div>
      </div>

      <div className="settings-section">
        <h2 className="settings-title">Privacy</h2>
        <div className="setting-item">
          <div className="setting-info">
            <div className="setting-icon">👁️</div>
            <div className="setting-text">Activity Status</div>
          </div>
          <label className="toggle">
            <input type="checkbox" defaultChecked />
            <span className="toggle-slider"></span>
          </label>
        </div>
        <div className="setting-item">
          <div className="setting-info">
            <div className="setting-icon">📊</div>
            <div className="setting-text">Data Sharing</div>
          </div>
          <label className="toggle">
            <input type="checkbox" />
            <span className="toggle-slider"></span>
          </label>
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

export default Settings;