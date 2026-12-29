import { RouterProvider } from '@tanstack/react-router';
import React from 'react';
import ReactDOM from 'react-dom/client';

import { router } from './router';

import '@fontsource-variable/inter';
import '@fontsource-variable/newsreader';

import './index.css';

ReactDOM.createRoot(
  document.getElementById('root') as ReactDOM.Container,
).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
);
