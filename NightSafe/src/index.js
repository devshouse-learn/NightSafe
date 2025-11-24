import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import { LocationProvider } from './context/LocationContext';
import { SOSProvider } from './context/SOSContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <AuthProvider>
      <LocationProvider>
        <SOSProvider>
          <App />
        </SOSProvider>
      </LocationProvider>
    </AuthProvider>
  </React.StrictMode>
);
