import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from '../context/LocationContext';
import { useSOS } from '../context/SOSContext';
import { policeStations, safeZones, dangerZones } from '../data/locations';
import './SafetyMap.css';

const SafetyMap = () => {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);
  const [setMap] = useState(null);
  const [setSelectedMarker] = useState(null);
  const [filterType, setFilterType] = useState('all');
  const [nearestPolice, setNearestPolice] = useState(null);
  const { currentLocation, calculateDistance } = useLocation();
  const { sosActive } = useSOS();

  // Inicializar mapa
  useEffect(() => {
    if (!mapRef.current) return;

    const defaultLocation = { lat: 4.4403, lng: -75.2338 }; // Centro de Ibagué
    const center = currentLocation || defaultLocation;

    const mapInstance = new window.google.maps.Map(mapRef.current, {
      zoom: 14,
      center: center,
      mapTypeControl: false,
      fullscreenControl: false,
      streetViewControl: false,
      zoomControl: true,
      zoomControlOptions: {
        position: window.google.maps.ControlPosition.RIGHT_BOTTOM,
      },
      styles: [
        {
          featureType: 'all',
          elementType: 'labels.text.fill',
          stylers: [{ color: '#333333' }],
        },
        {
          featureType: 'water',
          elementType: 'geometry.fill',
          stylers: [{ color: '#e6f3ff' }],
        },
        {
          featureType: 'road',
          elementType: 'geometry.stroke',
          stylers: [{ color: '#eee' }],
        },
      ],
    });

    mapInstanceRef.current = mapInstance;
    setMap(mapInstance);

    // Centrar en ubicación actual
    if (currentLocation) {
      mapInstance.setCenter(currentLocation);
    }
  }, []);

  // Actualizar ubicación en tiempo real
  useEffect(() => {
    if (!mapInstanceRef.current || !currentLocation) return;

    mapInstanceRef.current.setCenter(currentLocation);

    // Agregar marcador de ubicación actual
    clearMarkers();

    // Marcador de usuario actual (azul)
    new window.google.maps.Marker({
      position: currentLocation,
      map: mapInstanceRef.current,
      title: 'Mi ubicación',
      icon: {
        path: window.google.maps.SymbolPath.CIRCLE,
        scale: 8,
        fillColor: '#3b82f6',
        fillOpacity: 1,
        strokeColor: '#1e3a8a',
        strokeWeight: 2,
      },
    });

    // Dibujar círculo de precisión
    new window.google.maps.Circle({
      center: currentLocation,
      radius: currentLocation.accuracy,
      map: mapInstanceRef.current,
      fillColor: '#3b82f6',
      fillOpacity: 0.05,
      strokeColor: '#3b82f6',
      strokeOpacity: 0.3,
      strokeWeight: 1,
    });

    // Encontrar estación de policía más cercana
    if (policeStations.length > 0) {
      let nearest = null;
      let minDistance = Infinity;

      policeStations.forEach((station) => {
        const distance = calculateDistance(
          currentLocation.lat,
          currentLocation.lng,
          station.lat,
          station.lng
        );

        if (distance < minDistance) {
          minDistance = distance;
          nearest = { ...station, distance };
        }
      });

      setNearestPolice(nearest);
    }

    // Dibujar marcadores según el filtro
    drawMarkers();
  }, [currentLocation, filterType, calculateDistance]);

  const clearMarkers = () => {
    markersRef.current.forEach((marker) => marker.setMap(null));
    markersRef.current = [];
  };

  const drawMarkers = () => {
    if (!mapInstanceRef.current) return;

    clearMarkers();

    // Estaciones de policía
    if (filterType === 'all' || filterType === 'police') {
      policeStations.forEach((station) => {
        const distance = currentLocation
          ? calculateDistance(
              currentLocation.lat,
              currentLocation.lng,
              station.lat,
              station.lng
            )
          : null;

        const marker = new window.google.maps.Marker({
          position: { lat: station.lat, lng: station.lng },
          map: mapInstanceRef.current,
          title: station.name,
          icon: {
            url: 'data:image/svg+xml;charset=UTF-8,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"%3E%3Cpath fill="%23dc2626" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/%3E%3C/svg%3E',
            scaledSize: new window.google.maps.Size(32, 32),
          },
        });

        marker.addListener('click', () => {
          setSelectedMarker({
            ...station,
            distance: distance ? distance.toFixed(2) : 'N/A',
            type: 'police',
          });

          // Mostrar información
          new window.google.maps.InfoWindow({
            content: `
              <div class="info-window">
                <h3>${station.name}</h3>
                <p><strong>Dirección:</strong> ${station.address}</p>
                <p><strong>Teléfono:</strong> ${station.phone}</p>
                ${distance ? `<p><strong>Distancia:</strong> ${distance.toFixed(2)} km</p>` : ''}
                ${distance ? `<p><strong>Tiempo aprox.:</strong> ${Math.ceil(distance / 1.2)} min caminando</p>` : ''}
              </div>
            `,
          }).open(mapInstanceRef.current, marker);
        });

        markersRef.current.push(marker);
      });
    }

    // Zonas seguras
    if (filterType === 'all' || filterType === 'safe') {
      safeZones.forEach((zone) => {
        const distance = currentLocation
          ? calculateDistance(
              currentLocation.lat,
              currentLocation.lng,
              zone.lat,
              zone.lng
            )
          : null;

        const marker = new window.google.maps.Marker({
          position: { lat: zone.lat, lng: zone.lng },
          map: mapInstanceRef.current,
          title: zone.name,
          icon: {
            url: 'data:image/svg+xml;charset=UTF-8,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"%3E%3Cpath fill="%2316a34a" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/%3E%3C/svg%3E',
            scaledSize: new window.google.maps.Size(32, 32),
          },
        });

        marker.addListener('click', () => {
          setSelectedMarker({
            ...zone,
            distance: distance ? distance.toFixed(2) : 'N/A',
            type: 'safe',
          });

          new window.google.maps.InfoWindow({
            content: `
              <div class="info-window">
                <h3>${zone.name}</h3>
                <p><strong>Dirección:</strong> ${zone.address}</p>
                <p><strong>Tipo:</strong> ${zone.type}</p>
                <p><strong>Descripción:</strong> ${zone.description}</p>
                ${distance ? `<p><strong>Distancia:</strong> ${distance.toFixed(2)} km</p>` : ''}
              </div>
            `,
          }).open(mapInstanceRef.current, marker);
        });

        markersRef.current.push(marker);
      });
    }

    // Zonas de peligro (solo si está activo SOS)
    if (sosActive && (filterType === 'all' || filterType === 'danger')) {
      dangerZones.forEach((zone) => {
        new window.google.maps.Circle({
          center: { lat: zone.lat, lng: zone.lng },
          radius: 500,
          map: mapInstanceRef.current,
          fillColor: '#dc2626',
          fillOpacity: 0.1,
          strokeColor: '#dc2626',
          strokeOpacity: 0.5,
          strokeWeight: 2,
        });

        const marker = new window.google.maps.Marker({
          position: { lat: zone.lat, lng: zone.lng },
          map: mapInstanceRef.current,
          title: zone.name,
          icon: {
            url: 'data:image/svg+xml;charset=UTF-8,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"%3E%3Cpath fill="%23dc2626" d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/%3E%3C/svg%3E',
            scaledSize: new window.google.maps.Size(32, 32),
          },
        });

        markersRef.current.push(marker);
      });
    }
  };

  return (
    <div className="safety-map-container">
      {/* Mapa */}
      <div className="map-wrapper">
        <div ref={mapRef} className="map-canvas"></div>

        {/* Controles del mapa */}
        <div className="map-controls fade-in">
          <div className="filter-buttons">
            <button
              className={`filter-btn ${filterType === 'all' ? 'active' : ''}`}
              onClick={() => setFilterType('all')}
              title="Ver todos los marcadores"
            >
              🗺️ Todo
            </button>
            <button
              className={`filter-btn ${filterType === 'police' ? 'active' : ''}`}
              onClick={() => setFilterType('police')}
              title="Estaciones de policía"
            >
              🚓 Policía
            </button>
            <button
              className={`filter-btn ${filterType === 'safe' ? 'active' : ''}`}
              onClick={() => setFilterType('safe')}
              title="Zonas seguras"
            >
              ✓ Seguras
            </button>
            {sosActive && (
              <button
                className={`filter-btn ${filterType === 'danger' ? 'active' : ''}`}
                onClick={() => setFilterType('danger')}
                title="Zonas de riesgo"
              >
                ⚠️ Riesgo
              </button>
            )}
          </div>
        </div>

        {/* Panel de información - Policía más cercana */}
        {nearestPolice && (
          <div className="info-panel slide-in-left">
            <div className="panel-header">
              <span className="panel-icon">🚓</span>
              <span className="panel-title">Policía Más Cercana</span>
            </div>

            <div className="panel-content">
              <h3>{nearestPolice.name}</h3>
              <p className="address">📍 {nearestPolice.address}</p>
              <p className="phone">📞 {nearestPolice.phone}</p>

              <div className="distance-info">
                <div className="distance-item">
                  <span className="label">Distancia:</span>
                  <span className="value">{nearestPolice.distance} km</span>
                </div>
                <div className="distance-item">
                  <span className="label">Tiempo aprox.:</span>
                  <span className="value">
                    {Math.ceil((parseFloat(nearestPolice.distance) / 1.2) * 60)} min
                  </span>
                </div>
              </div>

              <a
                href={`tel:${nearestPolice.phone.replace(/\D/g, '')}`}
                className="btn btn-primary btn-block"
              >
                📞 Llamar
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Información actual de ubicación */}
      {currentLocation && (
        <div className="location-info">
          <div className="location-item">
            <span>📍 Latitud:</span>
            <span className="value">{currentLocation.lat.toFixed(6)}</span>
          </div>
          <div className="location-item">
            <span>📍 Longitud:</span>
            <span className="value">{currentLocation.lng.toFixed(6)}</span>
          </div>
          <div className="location-item">
            <span>📡 Precisión:</span>
            <span className="value">{currentLocation.accuracy.toFixed(1)}m</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default SafetyMap;
