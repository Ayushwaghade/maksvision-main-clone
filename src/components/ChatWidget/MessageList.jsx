import React, { useEffect, useRef } from 'react';
import { Stack, Typography, Avatar, Paper } from '@mui/material';
import { styled } from '@mui/material/styles';

const MessageContainer = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  maxHeight: 300,
  overflowY: 'auto',
  '&::-webkit-scrollbar': {
    width: 6,
  },
  '&::-webkit-scrollbar-track': {
    backgroundColor: theme.palette.grey[100],
    borderRadius: 3,
  },
  '&::-webkit-scrollbar-thumb': {
    backgroundColor: theme.palette.grey[300],
    borderRadius: 3,
    '&:hover': {
      backgroundColor: theme.palette.grey[400],
    },
  },
}));

const MessageBubble = styled(Paper)(({ theme, isUser }) => ({
  padding: theme.spacing(1.5),
  maxWidth: '80%',
  backgroundColor: isUser 
    ? `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`
    : theme.palette.grey[100],
  color: isUser ? theme.palette.primary.contrastText : theme.palette.text.primary,
  borderRadius: theme.shape.borderRadius,
  borderBottomRightRadius: isUser ? 4 : theme.shape.borderRadius,
  borderBottomLeftRadius: isUser ? theme.shape.borderRadius : 4,
  wordBreak: 'break-word',
  background: isUser 
    ? `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`
    : theme.palette.grey[100],
}));

const MessageList = ({ messages }) => {
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <MessageContainer spacing={2}>
      {messages.map((message, index) => (
        <Stack
          key={index}
          direction="row"
          spacing={1}
          alignItems="flex-end"
          justifyContent={message.isUser ? 'flex-end' : 'flex-start'}
        >
          {!message.isUser && (
            <Avatar
              sx={{
                width: 28,
                height: 28,
                background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
                fontSize: '0.75rem',
                fontWeight: 600,
              }}
            >
              M
            </Avatar>
          )}
          <Stack spacing={0.5} alignItems={message.isUser ? 'flex-end' : 'flex-start'}>
            <MessageBubble isUser={message.isUser} elevation={0}>
              <Typography variant="body2" sx={{ fontSize: '0.875rem', lineHeight: 1.4 }}>
                {message.text}
              </Typography>
            </MessageBubble>
            <Typography
              variant="caption"
              sx={{
                color: 'text.secondary',
                fontSize: '0.7rem',
                px: 1,
              }}
            >
              {message.timestamp}
            </Typography>
          </Stack>
        </Stack>
      ))}
      <div ref={messagesEndRef} />
    </MessageContainer>
  );
};

export default MessageList;