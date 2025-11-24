import React from 'react';
import './AnimatedEducation.css';

const AnimatedEducation = () => {
  return (
    <div className="animated-education">
      <h2>Understanding Your Period</h2>
      <div className="animation-container">
        <img 
          src="https://img.freepik.com/free-vector/cute-girl-studying-with-laptop-cartoon-vector-icon-illustration_138676-2250.jpg"
          alt="Cute animated girl studying"
        />
      </div>
      <div className="education-content">
        <div className="fun-facts">
          <h3>Fun Facts</h3>
          <ul>
            <li>Most girls get their first period between ages 10-15</li>
            <li>Periods usually last 3-7 days</li>
            <li>It's completely normal to feel different emotions during your period</li>
            <li>Your body is growing and changing - that's perfectly normal!</li>
          </ul>
        </div>
        <div className="myth-busters">
          <h3>Myth Busters</h3>
          <div className="myth-item">
            <h4>Myth: You can't exercise during your period</h4>
            <p>Fact: Light exercise can actually help reduce cramps and improve your mood!</p>
          </div>
          <div className="myth-item">
            <h4>Myth: Periods are dirty or shameful</h4>
            <p>Fact: Periods are a natural and healthy part of growing up!</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnimatedEducation; 