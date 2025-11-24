import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLocation } from '../context/LocationContext';
import { useSOS } from '../context/SOSContext';
import './Dashboard.css';

const Dashboard = () => {
  const { user, emergencyContacts, addEmergencyContact, removeEmergencyContact } = useAuth();
  const { currentLocation, startTracking, stopTracking, isTracking } = useLocation();
  const { sosHistory } = useSOS();
  const [showAddContact, setShowAddContact] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    phone: '',
    relationship: 'Familia',
  });
  const [error, setError] = useState('');

  useEffect(() => {
    startTracking();
    return () => stopTracking();
  }, [startTracking, stopTracking]);

  const handleAddContact = (e) => {
    e.preventDefault();
    setError('');

    if (!contactForm.name || !contactForm.phone) {
      setError('Por favor completa todos los campos');
      return;
    }

    addEmergencyContact(contactForm);
    setContactForm({ name: '', phone: '', relationship: 'Familia' });
    setShowAddContact(false);
  };

  const handleRemoveContact = (contactId) => {
    removeEmergencyContact(contactId);
  };

  const stats = [
    {
      label: 'Ubicación',
      value: currentLocation ? `${currentLocation.lat.toFixed(4)}, ${currentLocation.lng.toFixed(4)}` : 'Obteniendo...',
      icon: '📍',
    },
    {
      label: 'Seguimiento',
      value: isTracking ? 'Activo' : 'Inactivo',
      icon: '📡',
      className: isTracking ? 'status-active' : 'status-inactive',
    },
    {
      label: 'Contactos',
      value: emergencyContacts.length,
      icon: '👥',
    },
    {
      label: 'Historial SOS',
      value: sosHistory.length,
      icon: '🆘',
    },
  ];

  return (
    <div className="dashboard-container">
      {/* Encabezado */}
      <div className="dashboard-header fade-in">
        <div className="header-content">
          <h1>👋 Hola, {user?.name || 'Usuario'}</h1>
          <p className="header-subtitle">Tu seguridad nocturna es nuestra prioridad</p>
        </div>
      </div>

      {/* Estadísticas */}
      <section className="stats-section">
        <h2 className="section-title">📊 Estado Actual</h2>
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className={`stat-card fade-in ${stat.className || ''}`}>
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-content">
                <p className="stat-label">{stat.label}</p>
                <p className="stat-value">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contactos de Emergencia */}
      <section className="contacts-section">
        <div className="section-header">
          <h2 className="section-title">👥 Contactos de Emergencia</h2>
          <button
            className="btn btn-primary btn-small"
            onClick={() => setShowAddContact(!showAddContact)}
          >
            {showAddContact ? '✕ Cancelar' : '+ Agregar'}
          </button>
        </div>

        {/* Formulario agregar contacto */}
        {showAddContact && (
          <form onSubmit={handleAddContact} className="contact-form fade-in">
            <div className="form-row">
              <div className="form-group">
                <label>Nombre</label>
                <input
                  type="text"
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  placeholder="Ej: Mamá"
                  required
                />
              </div>
              <div className="form-group">
                <label>Relación</label>
                <select
                  value={contactForm.relationship}
                  onChange={(e) => setContactForm({ ...contactForm, relationship: e.target.value })}
                >
                  <option>Familia</option>
                  <option>Amigo</option>
                  <option>Pareja</option>
                  <option>Otro</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Teléfono</label>
              <input
                type="tel"
                value={contactForm.phone}
                onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                placeholder="+57 300 000 0000"
                required
              />
            </div>

            {error && <div className="form-error">{error}</div>}

            <button type="submit" className="btn btn-success btn-block">
              ✓ Agregar Contacto
            </button>
          </form>
        )}

        {/* Lista de contactos */}
        {emergencyContacts.length > 0 ? (
          <div className="contacts-list">
            {emergencyContacts.map((contact) => (
              <div key={contact.id} className="contact-card fade-in">
                <div className="contact-avatar">👤</div>
                <div className="contact-info">
                  <h3>{contact.name}</h3>
                  <p className="contact-relationship">{contact.relationship}</p>
                  <p className="contact-phone">{contact.phone}</p>
                </div>
                <div className="contact-actions">
                  <a href={`tel:${contact.phone}`} className="btn btn-small btn-primary">
                    📞
                  </a>
                  <button
                    className="btn btn-small btn-danger"
                    onClick={() => handleRemoveContact(contact.id)}
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">👥</div>
            <p>No hay contactos de emergencia registrados</p>
            <p className="empty-hint">Agrega al menos un contacto para usar el botón SOS</p>
          </div>
        )}
      </section>

      {/* Historial SOS */}
      {sosHistory.length > 0 && (
        <section className="history-section">
          <h2 className="section-title">🆘 Historial de SOS</h2>
          <div className="history-list">
            {sosHistory.slice(0, 5).map((event) => (
              <div key={event.id} className="history-item fade-in">
                <div className="history-time">
                  {new Date(event.timestamp).toLocaleString('es-ES')}
                </div>
                <div className="history-location">
                  📍 {event.location?.lat.toFixed(4)}, {event.location?.lng.toFixed(4)}
                </div>
                <div className="history-contacts">
                  Contactos notificados: {event.contacts?.length || 0}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Consejos de seguridad */}
      <section className="tips-section">
        <h2 className="section-title">💡 Consejos de Seguridad</h2>
        <div className="tips-grid">
          <div className="tip-card">
            <span className="tip-icon">🔋</span>
            <h3>Batería Cargada</h3>
            <p>Lleva tu teléfono completamente cargado</p>
          </div>
          <div className="tip-card">
            <span className="tip-icon">👥</span>
            <h3>Comparte Ubicación</h3>
            <p>Avisa a alguien dónde vas</p>
          </div>
          <div className="tip-card">
            <span className="tip-icon">💡</span>
            <h3>Zonas Iluminadas</h3>
            <p>Camina por calles bien iluminadas</p>
          </div>
          <div className="tip-card">
            <span className="tip-icon">🆘</span>
            <h3>Usa SOS</h3>
            <p>Un toque para alertar a tus familiares</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
