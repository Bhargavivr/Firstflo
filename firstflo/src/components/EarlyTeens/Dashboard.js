import React from 'react';
import './Dashboard.css';
import AnimatedEducation from './AnimatedEducation';
import Quiz from './Quiz';
import PeriodMythology from './PeriodMythology';
// Import the local images with correct extensions
import womenImage from '../../assets/images/women.jpg';
import girlsImage from '../../assets/images/girls.png';
import bodyImage from '../../assets/images/body.jpg';

const Dashboard = () => {
  return (
    <div className="early-teens-dashboard">
      <h1>Welcome to FirstFlo Early Teens</h1>
      
      {/* Hero Section with Image */}
      <div className="hero-section">
        <div className="hero-content">
          <h2>Your Journey Begins Here</h2>
          <p>Learn about your body and take care of yourself with FirstFlo</p>
        </div>
        <div className="hero-image">
          <img 
            src={womenImage} 
            alt="Women's health and menstrual education"
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="dashboard-content">
        <div className="content-card">
          <h3>Learn About Your Body</h3>
          <img 
            src={girlsImage} 
            alt="Girls learning about menstrual health"
            className="card-image"
          />
          <AnimatedEducation />
        </div>
        
        <div className="content-card">
          <h3>Test Your Knowledge</h3>
          <img 
            src={bodyImage}
            alt="Body anatomy illustration"
            className="card-image"
          />
          <Quiz />
        </div>

        {/* Mythology Stories Section */}
        <div className="content-card full-width">
          <PeriodMythology />
        </div>
      </div>
    </div>
  );
};

export default Dashboard; 