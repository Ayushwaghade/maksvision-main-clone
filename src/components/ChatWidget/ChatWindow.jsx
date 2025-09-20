import React from 'react';
import { Paper, Slide } from '@mui/material';
import { styled } from '@mui/material/styles';
import ChatHeader from './ChatHeader';
import MessageList from './MessageList';
import MessageInput from './MessageInput';

const StyledChatWindow = styled(Paper)(({ theme }) => ({
  width: 380,
  height: 500,
  borderRadius: theme.shape.borderRadius,
  boxShadow: '0px 20px 60px rgba(0, 0, 0, 0.15)',
  overflow: 'hidden',
  display: 'flex', 
  flexDirection: 'column',
  backgroundColor: theme.palette.background.paper,
}));

const ChatWindow = ({ 
  isOpen, 
  onClose, 
  messages, 
  onSendMessage, 
  isLoading = false 
}) => {
  return (
    <Slide direction="up" in={isOpen} mountOnEnter unmountOnExit>
      <StyledChatWindow elevation={8}>
        <ChatHeader onClose={onClose} />
        <MessageList messages={messages} />
        <MessageInput onSendMessage={onSendMessage} disabled={isLoading} />
      </StyledChatWindow>
    </Slide>
  );
};

export default ChatWindow;