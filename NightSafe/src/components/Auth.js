import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register, login, loginAsGuest } = useAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isLogin) {
        if (!formData.email || !formData.password) {
          setError('Por favor completa todos los campos');
          setLoading(false);
          return;
        }

        const user = login(formData.email, formData.password);
        if (!user) {
          setError('Email o contraseña incorrectos');
          setLoading(false);
          return;
        }
      } else {
        if (!formData.name || !formData.email || !formData.password || !formData.phone) {
          setError('Por favor completa todos los campos');
          setLoading(false);
          return;
        }

        if (formData.password !== formData.confirmPassword) {
          setError('Las contraseñas no coinciden');
          setLoading(false);
          return;
        }

        if (formData.password.length < 6) {
          setError('La contraseña debe tener al menos 6 caracteres');
          setLoading(false);
          return;
        }

        register(formData.email, formData.password, formData.name, formData.phone);
      }

      // Limpiar formulario
      setFormData({
        name: '',
        email: '',
        password: '',
        phone: '',
        confirmPassword: '',
      });
    } catch (err) {
      setError('Error al procesar tu solicitud');
    } finally {
      setLoading(false);
    }
  };

  const handleGuestLogin = () => {
    setLoading(true);
    loginAsGuest();
    setLoading(false);
  };

  return (
    <div className="auth-container">
      <div className="auth-card fade-in">
        {/* Logo */}
        <div className="auth-header">
          <div className="auth-logo">🌙</div>
          <h1 className="auth-title">NightSafe</h1>
          <p className="auth-subtitle">Tu seguridad nocturna es nuestra prioridad</p>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="auth-form">
          {isLogin ? (
            <>
              {/* Login */}
              <div className="form-group">
                <label htmlFor="email">📧 Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="tu@email.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">🔐 Contraseña</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                />
              </div>
            </>
          ) : (
            <>
              {/* Registro */}
              <div className="form-group">
                <label htmlFor="name">👤 Nombre completo</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Tu nombre"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">📧 Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="tu@email.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">📱 Teléfono</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+57 300 000 0000"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">🔐 Contraseña</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="confirmPassword">🔐 Confirmar contraseña</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                />
              </div>
            </>
          )}

          {/* Mensajes de error */}
          {error && <div className="auth-error">{error}</div>}

          {/* Botones */}
          <button
            type="submit"
            className="btn btn-primary auth-submit"
            disabled={loading}
          >
            {loading ? '⏳ Procesando...' : isLogin ? '🔓 Iniciar Sesión' : '✍️ Registrarse'}
          </button>
        </form>

        {/* Divider */}
        <div className="auth-divider">
          <span>O</span>
        </div>

        {/* Guest Login */}
        <button
          onClick={handleGuestLogin}
          className="btn btn-secondary btn-block"
          disabled={loading}
        >
          👤 Continuar como Invitado
        </button>

        {/* Toggle */}
        <div className="auth-toggle">
          {isLogin ? (
            <>
              ¿No tienes cuenta?{' '}
              <button
                type="button"
                className="toggle-link"
                onClick={() => setIsLogin(false)}
              >
                Regístrate aquí
              </button>
            </>
          ) : (
            <>
              ¿Ya tienes cuenta?{' '}
              <button
                type="button"
                className="toggle-link"
                onClick={() => setIsLogin(true)}
              >
                Inicia sesión aquí
              </button>
            </>
          )}
        </div>
      </div>

      {/* Información */}
      <div className="auth-info fade-in">
        <div className="info-item">
          <div className="info-icon">📍</div>
          <h3>Ubicación en Tiempo Real</h3>
          <p>Compartimos tu ubicación exacta con tus contactos de emergencia</p>
        </div>

        <div className="info-item">
          <div className="info-icon">🆘</div>
          <h3>Botón SOS</h3>
          <p>Un solo toque para activar alarma y notificar a tus familiares</p>
        </div>

        <div className="info-item">
          <div className="info-icon">🎥</div>
          <h3>Grabación Automática</h3>
          <p>Audio y video se registran automáticamente en caso de emergencia</p>
        </div>

        <div className="info-item">
          <div className="info-icon">🗺️</div>
          <h3>Mapa de Seguridad</h3>
          <p>Estaciones de policía y zonas seguras en tu mapa interactivo</p>
        </div>
      </div>
    </div>
  );
};

export default Auth;
