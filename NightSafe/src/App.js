import React, { useState } from 'react';
import { useAuth } from './context/AuthContext';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import SafetyMap from './components/SafetyMap';
import SOSButton from './components/SOSButton';
import Navbar from './components/Navbar';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">
          <span>🌙</span>
        </div>
        <p>Cargando NightSafe...</p>
      </div>
    );
  }

  if (!user) {
    return <Auth />;
  }

  return (
    <div className="app-container">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />

      <main className="main-content">
        {currentPage === 'dashboard' && <Dashboard />}
        {currentPage === 'map' && <SafetyMap />}
        {currentPage === 'contacts' && <Dashboard />}
      </main>

      {/* Botón SOS flotante */}
      <SOSButton />
    </div>
  );
}

export default App;
