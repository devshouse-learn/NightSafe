import React, { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [emergencyContacts, setEmergencyContacts] = useState([]);

  // Cargar usuario guardado
  useEffect(() => {
    const savedUser = localStorage.getItem('nightsafe_user');
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setUser(userData);
      
      const savedContacts = localStorage.getItem(`nightsafe_contacts_${userData.id}`);
      if (savedContacts) {
        setEmergencyContacts(JSON.parse(savedContacts));
      }
    }
    setLoading(false);
  }, []);

  const register = (email, password, name, phone) => {
    const newUser = {
      id: Date.now(),
      email,
      password: btoa(password), // Encriptación básica (NO usar en producción)
      name,
      phone,
      createdAt: new Date().toISOString(),
      isGuest: false,
    };

    localStorage.setItem('nightsafe_user', JSON.stringify(newUser));
    setUser(newUser);
    return newUser;
  };

  const login = (email, password) => {
    const savedUser = localStorage.getItem('nightsafe_user');
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      if (userData.email === email && userData.password === btoa(password)) {
        setUser(userData);
        
        const savedContacts = localStorage.getItem(`nightsafe_contacts_${userData.id}`);
        if (savedContacts) {
          setEmergencyContacts(JSON.parse(savedContacts));
        }
        
        return userData;
      }
    }
    return null;
  };

  const loginAsGuest = () => {
    const guestUser = {
      id: `guest_${Date.now()}`,
      email: 'guest@nightsafe.local',
      name: 'Invitado',
      phone: '',
      createdAt: new Date().toISOString(),
      isGuest: true,
    };

    setUser(guestUser);
    return guestUser;
  };

  const logout = () => {
    localStorage.removeItem('nightsafe_user');
    setUser(null);
    setEmergencyContacts([]);
  };

  const addEmergencyContact = (contact) => {
    if (!user) return null;

    const updatedContacts = [...emergencyContacts, { ...contact, id: Date.now() }];
    setEmergencyContacts(updatedContacts);
    localStorage.setItem(`nightsafe_contacts_${user.id}`, JSON.stringify(updatedContacts));
    
    return updatedContacts;
  };

  const removeEmergencyContact = (contactId) => {
    if (!user) return null;

    const updatedContacts = emergencyContacts.filter(c => c.id !== contactId);
    setEmergencyContacts(updatedContacts);
    localStorage.setItem(`nightsafe_contacts_${user.id}`, JSON.stringify(updatedContacts));
    
    return updatedContacts;
  };

  const value = {
    user,
    loading,
    emergencyContacts,
    register,
    login,
    loginAsGuest,
    logout,
    addEmergencyContact,
    removeEmergencyContact,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider');
  }
  return context;
};
