import React, { createContext, useContext, useState, useRef } from 'react';
import { useLocation } from './LocationContext';
import { useAuth } from './AuthContext';

const SOSContext = createContext();

export const SOSProvider = ({ children }) => {
  const [sosActive, setSosActive] = useState(false);
  const [sosStartTime, setSosStartTime] = useState(null);
  const [sosHistory, setSosHistory] = useState([]);
  const { currentLocation } = useLocation();
  const { user, emergencyContacts } = useAuth();
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const videoStreamRef = useRef(null);

  // Cargar historial de SOS
  React.useEffect(() => {
    const savedHistory = localStorage.getItem('nightsafe_sos_history');
    if (savedHistory) {
      setSosHistory(JSON.parse(savedHistory));
    }
  }, []);

  const activateSOS = async () => {
    if (sosActive) return;

    setSosActive(true);
    setSosStartTime(new Date());

    try {
      // Iniciar grabación de audio/video
      await startRecording();

      // Crear evento de SOS
      const sosEvent = {
        id: Date.now(),
        userId: user?.id,
        location: currentLocation,
        timestamp: new Date().toISOString(),
        contacts: emergencyContacts,
        recordingUrl: null,
      };

      // Guardar en historial
      const updatedHistory = [sosEvent, ...sosHistory];
      setSosHistory(updatedHistory);
      localStorage.setItem('nightsafe_sos_history', JSON.stringify(updatedHistory));

      // Enviar notificaciones a contactos
      await sendAlertsToContacts(sosEvent);
    } catch (error) {
      console.error('Error activando SOS:', error);
    }
  };

  const deactivateSOS = async () => {
    if (!sosActive) return;

    setSosActive(false);
    setSosStartTime(null);

    try {
      // Detener grabación
      await stopRecording();
    } catch (error) {
      console.error('Error desactivando SOS:', error);
    }
  };

  const startRecording = async () => {
    try {
      // Solicitar acceso a micrófono y cámara
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: { facingMode: 'environment' },
      });

      videoStreamRef.current = stream;
      audioChunksRef.current = [];

      const mediaRecorder = new MediaRecorder(stream);

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const audioUrl = URL.createObjectURL(audioBlob);
        console.log('Grabación completada:', audioUrl);

        // Guardar grabación
        localStorage.setItem(
          `nightsafe_recording_${sosStartTime?.getTime()}`,
          audioUrl
        );
      };

      mediaRecorder.start();
      mediaRecorderRef.current = mediaRecorder;
    } catch (error) {
      console.error('Error iniciando grabación:', error);
    }
  };

  const stopRecording = async () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }

    if (videoStreamRef.current) {
      videoStreamRef.current.getTracks().forEach((track) => track.stop());
      videoStreamRef.current = null;
    }
  };

  const sendAlertsToContacts = async (sosEvent) => {
    // Simular envío de alertas (en producción, usar backend)
    const alert = {
      id: Date.now(),
      sosEventId: sosEvent.id,
      message: `⚠️ ALERTA SOS ACTIVADA - ${sosEvent.timestamp}`,
      location: sosEvent.location,
      contacts: emergencyContacts,
      sent: true,
      timestamp: new Date().toISOString(),
    };

    // Guardar alerta
    const savedAlerts = localStorage.getItem('nightsafe_alerts') || '[]';
    const alerts = JSON.parse(savedAlerts);
    alerts.push(alert);
    localStorage.setItem('nightsafe_alerts', JSON.stringify(alerts));

    // En producción, aquí enviaríamos SMS/WhatsApp/Email a los contactos
    console.log('Alertas enviadas a:', emergencyContacts);
  };

  const getSOSDuration = () => {
    if (!sosActive || !sosStartTime) return 0;
    return Math.floor((new Date() - sosStartTime) / 1000);
  };

  const clearSOSHistory = () => {
    setSosHistory([]);
    localStorage.removeItem('nightsafe_sos_history');
  };

  const value = {
    sosActive,
    sosStartTime,
    sosHistory,
    activateSOS,
    deactivateSOS,
    getSOSDuration,
    clearSOSHistory,
  };

  return <SOSContext.Provider value={value}>{children}</SOSContext.Provider>;
};

export const useSOS = () => {
  const context = useContext(SOSContext);
  if (!context) {
    throw new Error('useSOS debe usarse dentro de SOSProvider');
  }
  return context;
};
