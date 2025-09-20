import React, { useState, useEffect } from 'react';
import { Box } from '@mui/material';
import { styled } from '@mui/material/styles';
import ChatButton from './ChatButton';
import ChatWindow from './ChatWindow';

const ChatWidgetContainer = styled(Box)({
  position: 'fixed',
  bottom: 24,
  right: 24,
  zIndex: 1300,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-end',
  gap: 16,
});

// Mock initial messages
const initialMessages = [
  {
    text: "Hello! Welcome to MaksVision. How can we help you today?",
    isUser: false,
    timestamp: "Just now"
  }
];

// Mock responses for demo
const mockResponses = [
  "Thank you for reaching out! I'd be happy to help you with that.",
  "That's a great question! Let me provide you with some information.",
  "I understand your concern. Our team specializes in educational technology solutions.",
  "Would you like to schedule a consultation to discuss your specific needs?",
  "Feel free to ask me anything about our services and solutions."
];

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(initialMessages);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const handleToggleChat = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setUnreadCount(0); // Clear unread count when opening
    }
  };

  const handleSendMessage = async (messageText) => {
    const userMessage = {
      text: messageText,
      isUser: true,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    // Simulate API response delay
    setTimeout(() => {
      const randomResponse = mockResponses[Math.floor(Math.random() * mockResponses.length)];
      const botMessage = {
        text: randomResponse,
        isUser: false,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, botMessage]);
      setIsLoading(false);

      // If chat is closed, increment unread count
      if (!isOpen) {
        setUnreadCount(prev => prev + 1);
      }
    }, 1000 + Math.random() * 1000); // Random delay between 1-2 seconds
  };

  // Simulate receiving messages when chat is closed
  useEffect(() => {
    if (!isOpen) {
      const interval = setInterval(() => {
        // Randomly send a message (10% chance every 30 seconds)
        if (Math.random() < 0.1) {
          const randomResponse = mockResponses[Math.floor(Math.random() * mockResponses.length)];
          const botMessage = {
            text: randomResponse,
            isUser: false,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          };

          setMessages(prev => [...prev, botMessage]);
          setUnreadCount(prev => prev + 1);
        }
      }, 30000); // Check every 30 seconds

      return () => clearInterval(interval);
    }
  }, [isOpen]);

  return (
    <ChatWidgetContainer>
      <ChatWindow
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        messages={messages}
        onSendMessage={handleSendMessage}
        isLoading={isLoading}
      />
      <ChatButton
        onClick={handleToggleChat}
        unreadCount={unreadCount}
      />
    </ChatWidgetContainer>
  );
};

export default ChatWidget;