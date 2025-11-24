import React, { createContext, useContext, useEffect, useState, useRef } from 'react';

const LocationContext = createContext();

export const LocationProvider = ({ children }) => {
  const [currentLocation, setCurrentLocation] = useState(null);
  const [locationHistory, setLocationHistory] = useState([]);
  const [isTracking, setIsTracking] = useState(false);
  const [error, setError] = useState(null);
  const watchIdRef = useRef(null);

  // Cargar historial guardado
  useEffect(() => {
    const savedHistory = localStorage.getItem('nightsafe_location_history');
    if (savedHistory) {
      setLocationHistory(JSON.parse(savedHistory));
    }
  }, []);

  const startTracking = () => {
    if (!navigator.geolocation) {
      setError('Geolocalización no disponible en tu dispositivo');
      return;
    }

    setIsTracking(true);
    setError(null);

    // Obtener ubicación actual
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        const location = {
          lat: latitude,
          lng: longitude,
          accuracy,
          timestamp: new Date().toISOString(),
        };
        
        setCurrentLocation(location);
      },
      (err) => {
        setError(`Error de geolocalización: ${err.message}`);
      }
    );

    // Seguimiento continuo cada 5 segundos
    watchIdRef.current = navigator.geolocation.watchPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        const location = {
          lat: latitude,
          lng: longitude,
          accuracy,
          timestamp: new Date().toISOString(),
        };
        
        setCurrentLocation(location);

        // Guardar en historial
        setLocationHistory((prev) => {
          const updated = [...prev, location];
          localStorage.setItem('nightsafe_location_history', JSON.stringify(updated.slice(-100))); // Mantener últimas 100
          return updated;
        });
      },
      (err) => {
        console.error('Error en seguimiento:', err);
      },
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0,
      }
    );
  };

  const stopTracking = () => {
    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
    setIsTracking(false);
  };

  const clearHistory = () => {
    setLocationHistory([]);
    localStorage.removeItem('nightsafe_location_history');
  };

  const getLocationRoute = () => {
    return locationHistory;
  };

  const calculateDistance = (lat1, lng1, lat2, lng2) => {
    const R = 6371; // Radio de la tierra en km
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLng = ((lng2 - lng1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;
    return distance;
  };

  const value = {
    currentLocation,
    locationHistory,
    isTracking,
    error,
    startTracking,
    stopTracking,
    clearHistory,
    getLocationRoute,
    calculateDistance,
  };

  return <LocationContext.Provider value={value}>{children}</LocationContext.Provider>;
};

export const useLocation = () => {
  const context = useContext(LocationContext);
  if (!context) {
    throw new Error('useLocation debe usarse dentro de LocationProvider');
  }
  return context;
};
