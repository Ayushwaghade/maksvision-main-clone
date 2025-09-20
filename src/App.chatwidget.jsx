import React from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline, Box, Typography, AppBar, Toolbar } from '@mui/material';
import theme from './theme/theme';
import ChatWidget from './components/ChatWidget/ChatWidget';

// Mock website content to demonstrate the chat widget
const MockWebsiteContent = () => {
  return (
    <Box>
      <AppBar 
        position="static" 
        sx={{ 
          background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
          boxShadow: 'none'
        }}
      >
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 600 }}>
            MaksVision
          </Typography>
        </Toolbar>
      </AppBar>
      
      <Box sx={{ p: 4, minHeight: '100vh', backgroundColor: 'background.default' }}>
        <Typography variant="h3" gutterBottom sx={{ fontWeight: 700, color: 'text.primary' }}>
          Welcome to MaksVision
        </Typography>
        <Typography variant="h6" paragraph sx={{ color: 'text.secondary', mb: 4 }}>
          Educational Technology and IT Services
        </Typography>
        
        <Typography variant="body1" paragraph sx={{ maxWidth: 800, lineHeight: 1.7 }}>
          We are a forward-thinking company specializing in educational technology and IT services. 
          Our mission is to empower institutions and businesses with cutting-edge solutions that 
          enhance learning outcomes and operational efficiency.
        </Typography>
        
        <Typography variant="body1" paragraph sx={{ maxWidth: 800, lineHeight: 1.7 }}>
          Try our chat widget in the bottom-right corner! It features a modern design that matches 
          the MaksVision brand with smooth animations, real-time messaging, and an intuitive interface.
        </Typography>
        
        <Box sx={{ mt: 8, p: 4, backgroundColor: 'background.paper', borderRadius: 2 }}>
          <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
           
          </Typography>
          <ul style={{ lineHeight: 1.8 }}>
            
          </ul>
        </Box>
      </Box>
    </Box>
  );
};

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <MockWebsiteContent />
      <ChatWidget />
    </ThemeProvider>
  );
}

export default App;