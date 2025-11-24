import React, { useState } from 'react';
import './PeriodMythology.css';
// Import local images
import deviImage from '../../assets/images/devi.jpeg';
import mahaImage from '../../assets/images/maha.jpeg';
import shivImage from '../../assets/images/shiv.jpeg';
import bloodImage from '../../assets/images/blood.jpeg';

const PeriodMythology = () => {
  const [activeStory, setActiveStory] = useState(0);

  const mythologyStories = [
    {
      title: "Kamakhya Devi Temple",
      image: deviImage,
      story: "The Kamakhya Temple in Assam has a unique connection to menstruation. According to legend, when Lord Shiva was carrying the body of his wife Sati, her yoni (female reproductive organ) fell at the spot where the temple now stands. The temple celebrates this through the annual Ambubachi Mela, which marks the goddess's annual menstruation. This festival teaches us that menstruation is a natural and powerful part of womanhood, celebrated as a divine phenomenon.",
      lesson: "This story teaches us that periods are natural and powerful, not something to be ashamed of."
    },
    {
      title: "Draupadi's Story",
      image: mahaImage,
      story: "In the Mahabharata, Draupadi's period is mentioned as a significant event. When she was menstruating, she was given special care and rest. This shows that even in ancient times, periods were recognized as a time when women needed extra care and rest. The story also shows that periods were respected and not treated as something impure.",
      lesson: "This story reminds us that taking rest during periods is important and has been practiced since ancient times."
    },
    {
      title: "Goddess Parvati's Story",
      image: shivImage,
      story: "According to mythology, Goddess Parvati created the first period to help women understand their bodies better. She wanted women to be aware of their natural cycles and take care of themselves. This story emphasizes that periods are a natural part of life and should be understood and respected.",
      lesson: "This story teaches us that periods are a natural way for our bodies to communicate with us."
    },
    {
      title: "The Story of Menstrual Blood",
      image: bloodImage,
      story: "In some ancient Indian texts, menstrual blood is described as having special powers. It was believed to be connected to the moon's cycles and the earth's fertility. This shows how periods were once seen as a powerful and natural connection between women and nature.",
      lesson: "This story helps us understand that periods are connected to nature's cycles and are a natural part of life."
    }
  ];

  const nextStory = () => {
    setActiveStory((prev) => (prev + 1) % mythologyStories.length);
  };

  const prevStory = () => {
    setActiveStory((prev) => (prev - 1 + mythologyStories.length) % mythologyStories.length);
  };

  return (
    <div className="period-mythology">
      <h2>Period Stories from Mythology</h2>
      <div className="story-container">
        <button className="nav-button prev" onClick={prevStory}>←</button>
        
        <div className="story-card">
          <h3>{mythologyStories[activeStory].title}</h3>
          <div className="story-image">
            <img 
              src={mythologyStories[activeStory].image} 
              alt={mythologyStories[activeStory].title}
            />
          </div>
          <div className="story-content">
            <p>{mythologyStories[activeStory].story}</p>
            <div className="story-lesson">
              <h4>What We Learn:</h4>
              <p>{mythologyStories[activeStory].lesson}</p>
            </div>
          </div>
        </div>

        <button className="nav-button next" onClick={nextStory}>→</button>
      </div>
      
      <div className="story-dots">
        {mythologyStories.map((_, index) => (
          <span 
            key={index} 
            className={`dot ${index === activeStory ? 'active' : ''}`}
            onClick={() => setActiveStory(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default PeriodMythology; 