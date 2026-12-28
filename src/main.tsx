import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

import '@fontsource-variable/inter';
import '@fontsource-variable/newsreader';
import './index.css';

ReactDOM.createRoot(
  document.getElementById('root') as ReactDOM.Container,
).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
