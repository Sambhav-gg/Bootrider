import React from 'react';
import Header from '../components/Header';
import TransportSection from '../components/TransportSection';
import AuthProvider from '../providers/AuthProvider';
import { useSelector } from 'react-redux';

const TransportPage = () => {
  const user = useSelector((state) => state.auth.user);

  return (
    <AuthProvider>
      <Header />
      <TransportSection user={user} />
    </AuthProvider>
  );
};

export default TransportPage;