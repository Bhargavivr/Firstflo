import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import './AdultChatbot.css';

const AdultChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const API_KEY = 'AIzaSyDIbe7vvk7Lyk9TCLGRuvyIBwz_PfYNH5w';
  const ai = new GoogleGenAI({ apiKey: API_KEY });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateResponse = async (userInput) => {
    try {
      const prompt = `You are a professional women's health assistant specializing in adult health concerns including PCOD, PCOS, pregnancy, and menopause. Please provide a detailed, professional, and informative response to: ${userInput}`;
      
      const response = await ai.models.generateContent({
        model: "gemini-2.0-flash",
        contents: prompt,
      });
      
      return response.text;
    } catch (error) {
      console.error('Error generating response:', error);
      return "I'm having trouble connecting right now. Please try again later.";
    }
  };

  const handleSend = async () => {
    if (input.trim() === '') return;

    const userMessage = { text: input, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setInput('');

    // Generate response using Gemini API
    const botResponse = await generateResponse(input);
    setMessages(prev => [...prev, { text: botResponse, sender: 'bot' }]);
  };

  return (
    <div className="adult-chatbot-container">
      {!isOpen && (
        <button className="chat-button" onClick={() => setIsOpen(true)}>
          <span>💬</span>
        </button>
      )}
      
      {isOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <h3>Women's Health Assistant</h3>
            <button className="close-button" onClick={() => setIsOpen(false)}>×</button>
          </div>
          
          <div className="messages">
            {messages.map((message, index) => (
              <div key={index} className={`message ${message.sender}`}>
                {message.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
          
          <div className="input-area">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about women's health, PCOD, PCOS, pregnancy, or menopause..."
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            />
            <button onClick={handleSend}>Send</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdultChatbot; 