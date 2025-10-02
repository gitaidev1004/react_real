import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { ThemeProvider } from 'styled-components';
import { theme } from './theme';
import './styles/tokens.css';

const el = document.getElementById('root');
if (!el) {
  throw new Error('Root element not found: ensure public/index.html contains <div id="root"></div>');
}

createRoot(el).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
