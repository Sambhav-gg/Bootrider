import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import SearchSection from '../components/SearchSection';
import Features from '../components/Features';
import AuthProvider from '../providers/AuthProvider';

const HomePage = () => {
  return (
    <AuthProvider>
      <Header />
      <SearchSection />
      <Hero />
      <Features />
    </AuthProvider>
  );
};

export default HomePage;