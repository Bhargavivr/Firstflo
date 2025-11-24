import React from 'react';
import './HealthWellness.css';

const HealthWellness = () => {
  const wellnessTips = [
    {
      title: "Physical Health",
      tips: [
        "Stay active with at least 60 minutes of exercise daily",
        "Eat a balanced diet with plenty of fruits and vegetables",
        "Get 8-10 hours of sleep each night",
        "Stay hydrated by drinking plenty of water",
        "Practice good hygiene habits daily"
      ]
    },
    {
      title: "Mental Health",
      tips: [
        "Practice mindfulness and deep breathing exercises",
        "Keep a journal to express your thoughts and feelings",
        "Stay connected with friends and family",
        "Take breaks when feeling overwhelmed",
        "Develop healthy coping mechanisms for stress"
      ]
    },
    {
      title: "Period Care",
      tips: [
        "Track your period to understand your cycle",
        "Keep a period kit with essential supplies",
        "Use heating pads or warm baths for cramps",
        "Stay active during your period if you feel up to it",
        "Eat iron-rich foods to maintain energy levels"
      ]
    },
    {
      title: "Long-term Period Health",
      tips: [
        "Regular periods indicate good reproductive health",
        "Track your cycle to identify any irregularities early",
        "Maintain a healthy weight to support regular periods",
        "Regular exercise helps maintain hormonal balance",
        "Stay informed about conditions like PCOS and endometriosis"
      ]
    },
    {
      title: "Period Awareness",
      tips: [
        "Understand your body's natural rhythm",
        "Learn about different period products and their uses",
        "Know when to seek medical advice",
        "Track symptoms to identify patterns",
        "Stay informed about reproductive health"
      ]
    },
    {
      title: "Staying Focused",
      tips: [
        "Create a comfortable study environment",
        "Take short breaks when needed",
        "Use relaxation techniques to manage stress",
        "Stay organized with a planner or app",
        "Practice positive self-talk to stay motivated"
      ]
    }
  ];

  return (
    <div className="teens-health-wellness">
      <h2>Health & Wellness Guide</h2>
      <div className="wellness-grid">
        {wellnessTips.map((category, index) => (
          <div key={index} className="wellness-category">
            <h3>{category.title}</h3>
            <ul>
              {category.tips.map((tip, tipIndex) => (
                <li key={tipIndex}>{tip}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HealthWellness; 