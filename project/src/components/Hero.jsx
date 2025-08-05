import React from 'react';
import { ArrowRight, Package, Users } from 'lucide-react';
import { useAuth } from '../providers/AuthProvider';

const Hero = () => {
  const { scrollToSearch } = useAuth();

  return (
    <section className="bg-gradient-to-br from-blue-50 via-white to-green-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Share Rides,
            <span className="text-blue-600"> Send Parcels</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            The smartest way to travel and deliver. Join thousands of riders sharing journeys 
            and making deliveries across the city.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <div className="flex items-center space-x-2 bg-white px-6 py-3 rounded-full shadow-md">
              <Users className="h-5 w-5 text-blue-600" />
              <span className="text-gray-700 font-medium">50,000+ Active Riders</span>
            </div>
            <div className="flex items-center space-x-2 bg-white px-6 py-3 rounded-full shadow-md">
              <Package className="h-5 w-5 text-green-600" />
              <span className="text-gray-700 font-medium">Parcel Delivery Available</span>
            </div>
          </div>
        </div>
        
        <div className="flex justify-center">
          <button 
            onClick={scrollToSearch}
            className="group bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Start Your Journey
            <ArrowRight className="inline-block ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;