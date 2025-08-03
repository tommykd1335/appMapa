import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
/*Tommy B Diaz Jose 2020-9949*/ 
const container = document.getElementById('root');
const root = createRoot(container!);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);