import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useSOS } from '../context/SOSContext';
import './Navbar.css';

const Navbar = ({ currentPage, onNavigate }) => {
  const { user, logout } = useAuth();
  const { sosActive } = useSOS();
  const [showMenu, setShowMenu] = useState(false);

  const handleLogout = () => {
    logout();
    onNavigate('auth');
    setShowMenu(false);
  };

  const menuItems = [
    { id: 'dashboard', label: '📊 Dashboard', icon: '📊' },
    { id: 'map', label: '🗺️ Mapa', icon: '🗺️' },
    { id: 'contacts', label: '👥 Contactos', icon: '👥' },
  ];

  return (
    <nav className={`navbar ${sosActive ? 'sos-mode' : ''}`}>
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo">
          <span className="logo-icon">🌙</span>
          <span className="logo-text">NightSafe</span>
        </div>

        {/* Menú desktop */}
        <div className="navbar-menu desktop-menu">
          {menuItems.map((item) => (
            <button
              key={item.id}
              className={`menu-item ${currentPage === item.id ? 'active' : ''}`}
              onClick={() => {
                onNavigate(item.id);
                setShowMenu(false);
              }}
            >
              {item.icon} {item.label}
            </button>
          ))}
        </div>

        {/* Información del usuario y logout */}
        <div className="navbar-right">
          {user && (
            <div className="user-info">
              <span className="user-name">👤 {user.name}</span>
              {user.isGuest && <span className="guest-badge">Invitado</span>}
            </div>
          )}
          <button
            className="btn btn-secondary btn-small"
            onClick={handleLogout}
            title="Cerrar sesión"
          >
            🚪 Salir
          </button>
        </div>

        {/* Botón menú móvil */}
        <button
          className={`mobile-menu-btn ${showMenu ? 'active' : ''}`}
          onClick={() => setShowMenu(!showMenu)}
          title="Menú"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Menú móvil */}
      {showMenu && (
        <div className="navbar-menu mobile-menu fade-in">
          {menuItems.map((item) => (
            <button
              key={item.id}
              className={`menu-item ${currentPage === item.id ? 'active' : ''}`}
              onClick={() => {
                onNavigate(item.id);
                setShowMenu(false);
              }}
            >
              {item.icon} {item.label}
            </button>
          ))}
          <hr className="menu-divider" />
          <button
            className="menu-item logout-item"
            onClick={handleLogout}
          >
            🚪 Cerrar Sesión
          </button>
        </div>
      )}

      {/* Indicador SOS activo */}
      {sosActive && (
        <div className="sos-indicator">
          <span className="sos-badge">🔴 SOS ACTIVO</span>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
