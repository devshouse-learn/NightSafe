import React, { useState, useEffect } from 'react';
import { useSOS } from '../context/SOSContext';
import { useLocation } from '../context/LocationContext';
import { useAuth } from '../context/AuthContext';
import './SOSButton.css';

const SOSButton = () => {
  const { sosActive, activateSOS, deactivateSOS, getSOSDuration } = useSOS();
  const { currentLocation, startTracking, stopTracking } = useLocation();
  const { emergencyContacts } = useAuth();
  const [duration, setDuration] = useState(0);
  const [showConfirm, setShowConfirm] = useState(false);
  const [alertSent, setAlertSent] = useState(false);

  // Actualizar duración del SOS
  useEffect(() => {
    let interval;
    if (sosActive) {
      interval = setInterval(() => {
        setDuration(getSOSDuration());
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [sosActive, getSOSDuration]);

  const handleSOSClick = () => {
    if (sosActive) {
      deactivateSOS();
      stopTracking();
      setDuration(0);
      setAlertSent(false);
    } else {
      setShowConfirm(true);
    }
  };

  const confirmSOS = () => {
    setShowConfirm(false);
    activateSOS();
    startTracking();
    setAlertSent(true);

    // Reproducir sonido de alerta
    playAlertSound();

    // Vibración
    if (navigator.vibrate) {
      navigator.vibrate([200, 100, 200, 100, 200]);
    }
  };

  const playAlertSound = () => {
    // Crear un sonido de alerta con Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
  };

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <>
      {/* Modal de confirmación */}
      {showConfirm && (
        <div className="sos-modal-overlay">
          <div className="sos-confirmation-modal">
            <div className="confirmation-header">
              <div className="confirmation-icon">⚠️</div>
              <h2>¿Activar SOS?</h2>
            </div>

            <div className="confirmation-content">
              <p className="confirmation-title">Esto enviará una alerta a:</p>
              
              {emergencyContacts.length > 0 ? (
                <div className="contacts-list">
                  {emergencyContacts.map((contact) => (
                    <div key={contact.id} className="contact-item">
                      <span className="contact-icon">👤</span>
                      <span className="contact-name">{contact.name}</span>
                      <span className="contact-phone">{contact.phone}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="no-contacts-warning">
                  ⚠️ No hay contactos de emergencia registrados
                </div>
              )}

              <div className="confirmation-features">
                <div className="feature">
                  <span className="feature-icon">📍</span>
                  <span>Tu ubicación en tiempo real</span>
                </div>
                <div className="feature">
                  <span className="feature-icon">🎥</span>
                  <span>Grabación de audio/video</span>
                </div>
                <div className="feature">
                  <span className="feature-icon">🚨</span>
                  <span>Alerta sonora activada</span>
                </div>
              </div>
            </div>

            <div className="confirmation-actions">
              <button
                className="btn btn-secondary"
                onClick={() => setShowConfirm(false)}
              >
                Cancelar
              </button>
              <button
                className="btn btn-danger"
                onClick={confirmSOS}
              >
                ✓ Sí, Activar SOS
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Botón SOS flotante */}
      <div className={`sos-button-container ${sosActive ? 'active' : ''}`}>
        {sosActive && (
          <div className="sos-active-indicator">
            <div className="pulse-ring"></div>
            <div className="pulse-ring" style={{ animationDelay: '0.3s' }}></div>
            <div className="pulse-ring" style={{ animationDelay: '0.6s' }}></div>
          </div>
        )}

        <button
          className={`sos-button ${sosActive ? 'sos-active' : ''}`}
          onClick={handleSOSClick}
          title={sosActive ? 'Desactivar SOS' : 'Activar SOS de emergencia'}
        >
          <span className="sos-icon">🆘</span>
          <span className="sos-text">SOS</span>
        </button>

        {sosActive && (
          <div className="sos-info">
            <div className="sos-status">
              <span className="status-badge">🔴 EN VIVO</span>
              <span className="duration-timer">{formatDuration(duration)}</span>
            </div>

            <div className="sos-tracking">
              <div className="tracking-item">
                <span className="tracking-label">📍 Ubicación:</span>
                {currentLocation ? (
                  <span className="tracking-value">
                    {currentLocation.lat.toFixed(4)}, {currentLocation.lng.toFixed(4)}
                  </span>
                ) : (
                  <span className="tracking-value tracking-loading">Obteniendo...</span>
                )}
              </div>

              <div className="tracking-item">
                <span className="tracking-label">📡 Precisión:</span>
                {currentLocation ? (
                  <span className="tracking-value">{currentLocation.accuracy.toFixed(1)}m</span>
                ) : (
                  <span className="tracking-value tracking-loading">-</span>
                )}
              </div>

              <div className="tracking-item">
                <span className="tracking-label">👥 Contactos:</span>
                <span className="tracking-value">{emergencyContacts.length} notificados</span>
              </div>

              <div className="tracking-item">
                <span className="tracking-label">🎥 Grabación:</span>
                <span className="tracking-value recording">En progreso...</span>
              </div>
            </div>

            <button
              className="btn btn-secondary btn-block sos-cancel"
              onClick={handleSOSClick}
            >
              Desactivar SOS (Toca para terminar)
            </button>
          </div>
        )}
      </div>

      {/* Notificación de alerta enviada */}
      {alertSent && sosActive && (
        <div className="alert-notification slide-in-right">
          <div className="alert-content">
            <div className="alert-icon">✓</div>
            <div className="alert-text">
              <p className="alert-title">¡Alerta enviada!</p>
              <p className="alert-message">Tus contactos han sido notificados</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SOSButton;
