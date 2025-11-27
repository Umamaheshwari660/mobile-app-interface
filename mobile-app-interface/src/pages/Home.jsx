// pages/Home.js
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="page">
      <div className="home-header">
        <div className="welcome-text">
          <h1>Good Morning, Alex!</h1>
          <p>Here's your daily overview</p>
        </div>
        <div className="avatar">AJ</div>
      </div>

      <div className="stats-container">
        <div className="stat-card">
          <div className="stat-value">24</div>
          <div className="stat-label">Tasks Completed</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">12</div>
          <div className="stat-label">In Progress</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">5</div>
          <div className="stat-label">Pending</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">92%</div>
          <div className="stat-label">Productivity</div>
        </div>
      </div>

      <h2 className="section-title">Today's Tasks</h2>
      <div className="task-list">
        <div className="task-item">
          <div className="task-icon">📊</div>
          <div className="task-details">
            <div className="task-title">Project Analysis</div>
            <div className="task-description">Review project requirements</div>
          </div>
        </div>
        <div className="task-item">
          <div className="task-icon">💼</div>
          <div className="task-details">
            <div className="task-title">Client Meeting</div>
            <div className="task-description">10:30 AM - Conference Room</div>
          </div>
        </div>
        <div className="task-item">
          <div className="task-icon">📝</div>
          <div className="task-details">
            <div className="task-title">Documentation</div>
            <div className="task-description">Update user guides</div>
          </div>
        </div>
        <div className="task-item">
          <div className="task-icon">🎨</div>
          <div className="task-details">
            <div className="task-title">UI Design Review</div>
            <div className="task-description">Check new mockups</div>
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

export default Home;