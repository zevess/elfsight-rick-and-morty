import React from 'react';
import ReactDOM from 'react-dom/client';
import {} from 'redux';
import { App } from './App';
import { DataProvider } from './components';
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <DataProvider>
      <App />
    </DataProvider>
  </React.StrictMode>
);
