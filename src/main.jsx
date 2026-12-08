import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { BrowserRouter as Router } from "react-router-dom";
import { ProductProvider } from './context';
import { ThemeProvider } from './components/context/ThemeContexts';

createRoot(document.getElementById('root')).render(
  <ProductProvider>
    <ThemeProvider>
      <Router>
        <App />
      </Router>
    </ThemeProvider>
  </ProductProvider>
);
