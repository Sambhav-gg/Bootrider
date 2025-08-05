import React from 'react';
import { Shield, Clock, Package, Users, Star, CreditCard } from 'lucide-react';
import { useAuth } from '../providers/AuthProvider';

const Features = () => {
  const { scrollToSearch, openDriverModal } = useAuth();

  const features = [
    {
      icon: <Shield className="h-8 w-8" />,
      title: 'Safe & Secure',
      description: 'All drivers are verified with background checks and rating systems for your safety.'
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: 'Real-time Tracking',
      description: 'Track your ride in real-time and get updates on arrival times and route changes.'
    },
    {
      icon: <Package className="h-8 w-8" />,
      title: 'Parcel Delivery',
      description: 'Send parcels with riders going your way. Eco-friendly and cost-effective delivery.'
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: 'Community Driven',
      description: 'Join a community of verified riders sharing journeys and reducing carbon footprint.'
    },
    {
      icon: <Star className="h-8 w-8" />,
      title: 'Rated Drivers',
      description: 'Choose from highly-rated drivers with detailed profiles and passenger reviews.'
    },
    {
      icon: <CreditCard className="h-8 w-8" />,
      title: 'Easy Payments',
      description: 'Secure online payments with multiple options. Split costs automatically.'
    }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose BootRider?</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the future of shared mobility with our innovative features designed for modern travelers
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="group p-8 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              <div className="text-blue-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-4">Ready to Start Your Journey?</h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Join thousands of riders who save money, meet new people, and help the environment
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={scrollToSearch}
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Find a Ride
            </button>
            <button 
              onClick={openDriverModal}
              className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
            >
              Become a Driver
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;