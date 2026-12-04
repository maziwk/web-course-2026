import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './view/App.jsx';
import './view/styles.css';

createRoot(document.querySelector('#root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
