import React from 'react';
import { Stack, Typography, IconButton, Avatar } from '@mui/material';
import { styled } from '@mui/material/styles';
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';
import SmartToyOutlinedIcon from '@mui/icons-material/SmartToyOutlined';

const StyledHeader = styled(Stack)(({ theme }) => ({
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
  color: theme.palette.primary.contrastText,
  padding: theme.spacing(2),
  borderTopLeftRadius: theme.shape.borderRadius,
  borderTopRightRadius: theme.shape.borderRadius,
}));

const OnlineIndicator = styled('div')(({ theme }) => ({
  width: 8,
  height: 8,
  borderRadius: '50%',
  backgroundColor: '#10B981',
  border: `2px solid ${theme.palette.primary.contrastText}`,
}));

const ChatHeader = ({ onClose, title = "MaksVision Support", subtitle = "We're online" }) => {
  return (
    <StyledHeader direction="row" alignItems="center" justifyContent="space-between">
      <Stack direction="row" alignItems="center" spacing={1.5}>
        <Stack position="relative">
          <Avatar
            sx={{
              width: 40,
              height: 40,
              background: 'rgba(255, 255, 255, 0.2)',
              color: 'inherit',
              fontSize: '1.2rem',
              fontWeight: 600,
            }}
          >
            <SmartToyOutlinedIcon sx={{ fontSize: 24 }} />
          </Avatar>
          <OnlineIndicator
            sx={{
              position: 'absolute',
              bottom: 2,
              right: 2,
            }}
          />
        </Stack>
        <Stack>
          <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
            {title}
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.9, fontSize: '0.75rem' }}>
            {subtitle}
          </Typography>
        </Stack>
      </Stack>
      <IconButton
        onClick={onClose}
        sx={{
          color: 'inherit',
          '&:hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
          },
        }}
        aria-label="Close chat"
      >
        <CloseOutlinedIcon />
      </IconButton>
    </StyledHeader>
  );
};

export default ChatHeader;