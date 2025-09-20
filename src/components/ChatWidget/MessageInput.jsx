import React, { useState } from 'react';
import { Stack, TextField, IconButton } from '@mui/material';
import { styled } from '@mui/material/styles';
import SendAndArchiveOutlinedIcon from '@mui/icons-material/SendAndArchiveOutlined';

const StyledTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: theme.shape.borderRadius,
    backgroundColor: theme.palette.background.paper,
    '& fieldset': {
      borderColor: theme.palette.grey[200],
    },
    '&:hover fieldset': {
      borderColor: theme.palette.grey[300],
    },
    '&.Mui-focused fieldset': {
      borderColor: theme.palette.primary.main,
      borderWidth: 1,
    },
  },
  '& .MuiOutlinedInput-input': {
    padding: theme.spacing(1.5),
    fontSize: '0.875rem',
  },
}));

const SendButton = styled(IconButton)(({ theme }) => ({
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
  color: theme.palette.primary.contrastText,
  width: 44,
  height: 44,
  '&:hover': {
    background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.secondary.dark} 100%)`,
    transform: 'scale(1.05)',
  },
  '&:disabled': {
    background: theme.palette.grey[200],
    color: theme.palette.grey[400],
  },
  transition: 'all 0.2s ease-in-out',
}));

const MessageInput = ({ onSendMessage, disabled = false }) => {
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() && !disabled) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <Stack
      component="form"
      onSubmit={handleSubmit}
      direction="row"
      spacing={1}
      sx={{ p: 2, borderTop: 1, borderColor: 'grey.200' }}
    >
      <StyledTextField
        fullWidth
        placeholder="Type your message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyPress={handleKeyPress}
        disabled={disabled}
        multiline
        maxRows={3}
        variant="outlined"
        size="small"
      />
      <SendButton
        type="submit"
        disabled={!message.trim() || disabled}
        aria-label="Send message"
      >
        <SendAndArchiveOutlinedIcon sx={{ fontSize: 20 }} />
      </SendButton>
    </Stack>
  );
};

export default MessageInput;