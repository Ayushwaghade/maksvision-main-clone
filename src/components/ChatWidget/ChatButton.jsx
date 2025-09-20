import React from 'react';
import { Fab, Badge } from '@mui/material';
import { styled } from '@mui/material/styles';
import ChatBubbleOutlinedIcon from '@mui/icons-material/ChatBubbleOutlined';

const StyledChatButton = styled(Fab)(({ theme }) => ({
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
  color: theme.palette.primary.contrastText,
  boxShadow: '0px 8px 32px rgba(99, 102, 241, 0.4)',
  '&:hover': {
    background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.secondary.dark} 100%)`,
    boxShadow: '0px 12px 40px rgba(99, 102, 241, 0.5)',
    transform: 'translateY(-2px)',
  },
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  width: 60,
  height: 60,
}));

const ChatButton = ({ onClick, unreadCount = 0 }) => {
  return (
    <Badge 
      badgeContent={unreadCount} 
      color="error"
      sx={{
        '& .MuiBadge-badge': {
          fontSize: '0.75rem',
          minWidth: 20,
          height: 20,
          borderRadius: '10px',
        }
      }}
    >
      <StyledChatButton onClick={onClick} aria-label="Open chat">
        <ChatBubbleOutlinedIcon sx={{ fontSize: 28 }} />
      </StyledChatButton>
    </Badge>
  );
};

export default ChatButton;