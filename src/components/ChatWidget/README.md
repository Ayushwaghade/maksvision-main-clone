# MaksVision Chat Widget - Frontend Integration Guide

## Overview
A modern, responsive chat widget designed to be integrated into any website. Features a floating chat button that expands into a full chat interface.

## Quick Integration

### 1. Install Dependencies
```bash
npm install @mui/material @emotion/react @emotion/styled @mui/icons-material
```

### 2. Import and Use
```jsx
import ChatWidget from './components/ChatWidget/ChatWidget';
import { ThemeProvider } from '@mui/material/styles';
import theme from './theme/theme';

function App() {
  return (
    <ThemeProvider theme={theme}>
      {/* Your existing website content */}
      <ChatWidget />
    </ThemeProvider>
  );
}
```

## Features
- ✅ **Frontend Only** - No backend dependencies
- ✅ **Small Floating Icon** - Unobtrusive 60px button in bottom-right
- ✅ **Responsive Design** - Works on all devices
- ✅ **Brand Matching** - Purple gradient matching MaksVision colors
- ✅ **Easy Integration** - Just add `<ChatWidget />` to any page
- ✅ **Mock Responses** - Ready for backend integration later

## Backend Integration (Future)
Replace the mock responses in `ChatWidget.jsx` with your API calls:

```jsx
const handleSendMessage = async (messageText) => {
  // Replace this mock with your API call
  const response = await fetch('/api/chat', {
    method: 'POST',
    body: JSON.stringify({ message: messageText })
  });
  const data = await response.json();
  // Handle response...
};
```

## Customization
- **Colors**: Edit `src/theme/theme.js`
- **Size**: Modify button size in `ChatButton.jsx`
- **Position**: Adjust positioning in `ChatWidget.jsx`
- **Branding**: Update header content in `ChatHeader.jsx`