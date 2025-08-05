import React, { createContext, useContext, useState } from 'react';
import AuthModal from '../components/AuthModal';
import DriverModal from '../components/DriverModal';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

const AuthProvider = ({ children }) => {
  const [authModal, setAuthModal] = useState({
    isOpen: false,
    mode: 'login'
  });
  const [driverModal, setDriverModal] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  const openAuthModal = (mode) => {
    setAuthModal({ isOpen: true, mode });
  };

  const closeAuthModal = () => {
    setAuthModal({ isOpen: false, mode: 'login' });
  };

  const openDriverModal = () => {
    setDriverModal(true);
  };

  const closeDriverModal = () => {
    setDriverModal(false);
  };

  const handleAuthSuccess = (userData) => {
    setIsLoggedIn(true);
    setUser(userData);
    closeAuthModal();
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
  };

  const scrollToSearch = () => {
    const searchElement = document.getElementById('search');
    if (searchElement) {
      searchElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const value = {
    isLoggedIn,
    user,
    openAuthModal,
    closeAuthModal,
    openDriverModal,
    closeDriverModal,
    handleAuthSuccess,
    handleLogout,
    scrollToSearch
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
      
      <AuthModal 
        isOpen={authModal.isOpen}
        mode={authModal.mode}
        onClose={closeAuthModal}
        onSwitchMode={(mode) => setAuthModal({ isOpen: true, mode })}
        onAuthSuccess={handleAuthSuccess}
      />
      
      <DriverModal 
        isOpen={driverModal}
        onClose={closeDriverModal}
      />
    </AuthContext.Provider>
  );
};

export default AuthProvider;