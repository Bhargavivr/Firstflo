import React from 'react';
import PeriodTracker from '../Common/PeriodTracker';
import TeenChatbot from './TeenChatbot';
import HealthWellness from './HealthWellness';
import './Dashboard.css';

const TeensDashboard = () => {
  return (
    <div className="teens-dashboard">
      <h1>Welcome to FirstFlo Teens!</h1>

      {/* Hero Section */}
      <div className="teens-hero-section">
        <div className="teens-hero-content">
          <h2>Track, Learn & Connect</h2>
          <p>Your personal space to track your period, understand your body, and get answers to all your questions.</p>
        </div>
        <div className="teens-hero-image">
          <img 
            src="https://img.freepik.com/free-vector/young-woman-doing-daily-activities_23-2148888275.jpg" 
            alt="Teen daily activities illustration"
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="teens-content">
        <div className="teens-card period-tracker-card">
          <h3>Track Your Period</h3>
          <div className="card-image-container">
            <img 
              src="https://img.freepik.com/free-vector/calendar-concept-illustration_114360-6866.jpg"
              alt="Period tracking calendar"
              className="card-image"
            />
          </div>
          <PeriodTracker />
        </div>
      </div>

      {/* Health & Wellness Section */}
      <div className="teens-resources">
        <h3>Health & Wellness Resources</h3>
        <HealthWellness />
      </div>

      {/* Add the TeenChatbot component */}
      <TeenChatbot />
    </div>
  );
};

export default TeensDashboard; 