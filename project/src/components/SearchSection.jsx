import React, { useState } from 'react';
import { Search, MapPin, Calendar, ArrowRight } from 'lucide-react';
import { useAuth } from '../providers/AuthProvider';

const SearchSection = () => {
  const { isLoggedIn, openAuthModal } = useAuth();

  const [searchData, setSearchData] = useState({
    from: '',
    to: '',
    date: '',
    passengers: 1,
    parcelSize: 'small', // 'small', 'medium', 'large'
    rideType: 'both' // 'carpool', 'parcel', 'both'
  });

  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    setIsSearching(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock search results
    const mockResults = [
      {
        id: 1,
        driver: 'Sarah Johnson',
        rating: 4.9,
        price: 25,
        departureTime: '09:00',
        arrivalTime: '11:30',
        availableSeats: 3,
        car: 'Honda Civic',
        canCarryParcels: true,
        type: 'carpool'
      },
      {
        id: 2,
        driver: 'Mike Chen',
        rating: 4.8,
        price: 22,
        departureTime: '14:15',
        arrivalTime: '16:45',
        availableSeats: 2,
        car: 'Toyota Corolla',
        canCarryParcels: false,
        type: 'carpool'
      },
      {
        id: 3,
        driver: 'Emma Wilson',
        rating: 5.0,
        price: 28,
        departureTime: '18:30',
        arrivalTime: '21:00',
        availableSeats: 4,
        car: 'Volkswagen Passat',
        canCarryParcels: true,
        type: 'carpool'
      },
      {
        id: 4,
        driver: 'Alex Rodriguez',
        rating: 4.7,
        price: 15,
        departureTime: '10:30',
        arrivalTime: '13:00',
        availableSeats: 0,
        car: 'Ford Transit',
        canCarryParcels: true,
        type: 'parcel',
        parcelCapacity: '50kg max'
      },
      {
        id: 5,
        driver: 'Lisa Park',
        rating: 4.9,
        price: 12,
        departureTime: '16:00',
        arrivalTime: '18:30',
        availableSeats: 0,
        car: 'Honda CR-V',
        canCarryParcels: true,
        type: 'parcel',
        parcelCapacity: '30kg max'
      }
    ];
    
    // Filter results based on ride type selection
    let filteredResults = mockResults;
    if (searchData.rideType === 'carpool') {
      filteredResults = mockResults.filter(ride => ride.type === 'carpool');
    } else if (searchData.rideType === 'parcel') {
      filteredResults = mockResults.filter(ride => ride.type === 'parcel');
    }
    
    setSearchResults(filteredResults);
    setIsSearching(false);
  };

  const handleInputChange = (field, value) => {
    setSearchData(prev => ({ ...prev, [field]: value }));
  };

  const handleBooking = (rideId) => {
    if (isLoggedIn) {
      alert(`Booking confirmed for ride ${rideId}! You'll receive a confirmation email shortly.`);
    } else {
      openAuthModal('signup');
    }
  };
  
  return (
    <section id="search" className="py-12 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Share the Journey,
            <span className="text-blue-600"> Share the Cost</span>
          </h2>
          <p className="text-xl text-gray-600 mb-4 max-w-3xl mx-auto leading-relaxed">
            Connect with verified drivers and fellow travelers. Split fuel costs, reduce emissions, 
            and make every trip more affordable and social.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm border">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-gray-700 font-medium text-sm">Live ride matching</span>
            </div>
            <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm border">
              <div className="text-green-600">💰</div>
              <span className="text-gray-700 font-medium text-sm">Save up to 70% on travel</span>
            </div>
            <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm border">
              <div className="text-blue-600">🌱</div>
              <span className="text-gray-700 font-medium text-sm">Eco-friendly travel</span>
            </div>
          </div>
          {!isLoggedIn && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-2xl mx-auto">
              <p className="text-blue-800 font-medium">
                ✨ No account needed to search • Sign up only when you're ready to book
              </p>
            </div>
          )}
        </div>
        
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <form onSubmit={handleSearch} className="space-y-6">
            {/* Ride Type Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">What are you looking for?</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="relative">
                  <input
                    type="radio"
                    name="rideType"
                    value="carpool"
                    checked={searchData.rideType === 'carpool'}
                    onChange={(e) => handleInputChange('rideType', e.target.value)}
                    className="sr-only peer"
                  />
                  <div className="p-4 border-2 border-gray-200 rounded-lg cursor-pointer peer-checked:border-blue-500 peer-checked:bg-blue-50 hover:border-gray-300 transition-all">
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">🚗</div>
                      <div>
                        <h3 className="font-semibold text-gray-900">Carpool Ride</h3>
                        <p className="text-sm text-gray-600">Share a ride with others</p>
                      </div>
                    </div>
                  </div>
                </label>
                
                <label className="relative">
                  <input
                    type="radio"
                    name="rideType"
                    value="parcel"
                    checked={searchData.rideType === 'parcel'}
                    onChange={(e) => handleInputChange('rideType', e.target.value)}
                    className="sr-only peer"
                  />
                  <div className="p-4 border-2 border-gray-200 rounded-lg cursor-pointer peer-checked:border-blue-500 peer-checked:bg-blue-50 hover:border-gray-300 transition-all">
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">📦</div>
                      <div>
                        <h3 className="font-semibold text-gray-900">Parcel Delivery</h3>
                        <p className="text-sm text-gray-600">Send packages only</p>
                      </div>
                    </div>
                  </div>
                </label>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-2">From</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    required
                    value={searchData.from}
                    onChange={(e) => handleInputChange('from', e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Departure city"
                  />
                </div>
              </div>
              
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-2">To</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    required
                    value={searchData.to}
                    onChange={(e) => handleInputChange('to', e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Destination city"
                  />
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <input
                    type="date"
                    required
                    value={searchData.date}
                    onChange={(e) => handleInputChange('date', e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>
              
              {searchData.rideType === 'parcel' ? (
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Parcel Size</label>
                  <div className="grid grid-cols-3 gap-2">
                    <label className="relative">
                      <input
                        type="radio"
                        name="parcelSize"
                        value="small"
                        checked={searchData.parcelSize === 'small'}
                        onChange={(e) => handleInputChange('parcelSize', e.target.value)}
                        className="sr-only peer"
                      />
                      <div className="p-3 border-2 border-gray-200 rounded-lg cursor-pointer peer-checked:border-blue-500 peer-checked:bg-blue-50 hover:border-gray-300 transition-all text-center">
                        <div className="text-2xl mb-1">📦</div>
                        <div className="text-sm font-medium text-gray-900">Small</div>
                        <div className="text-xs text-gray-600">Up to 5kg</div>
                      </div>
                    </label>
                    
                    <label className="relative">
                      <input
                        type="radio"
                        name="parcelSize"
                        value="medium"
                        checked={searchData.parcelSize === 'medium'}
                        onChange={(e) => handleInputChange('parcelSize', e.target.value)}
                        className="sr-only peer"
                      />
                      <div className="p-3 border-2 border-gray-200 rounded-lg cursor-pointer peer-checked:border-blue-500 peer-checked:bg-blue-50 hover:border-gray-300 transition-all text-center">
                        <div className="text-2xl mb-1">📦</div>
                        <div className="text-sm font-medium text-gray-900">Medium</div>
                        <div className="text-xs text-gray-600">5-20kg</div>
                      </div>
                    </label>
                    
                    <label className="relative">
                      <input
                        type="radio"
                        name="parcelSize"
                        value="large"
                        checked={searchData.parcelSize === 'large'}
                        onChange={(e) => handleInputChange('parcelSize', e.target.value)}
                        className="sr-only peer"
                      />
                      <div className="p-3 border-2 border-gray-200 rounded-lg cursor-pointer peer-checked:border-blue-500 peer-checked:bg-blue-50 hover:border-gray-300 transition-all text-center">
                        <div className="text-2xl mb-1">📦</div>
                        <div className="text-sm font-medium text-gray-900">Large</div>
                        <div className="text-xs text-gray-600">20-50kg</div>
                      </div>
                    </label>
                  </div>
                </div>
              ) : (
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Passengers</label>
                  <select
                    value={searchData.passengers}
                    onChange={(e) => handleInputChange('passengers', parseInt(e.target.value))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  >
                    {[1, 2, 3, 4, 5, 6].map(num => (
                      <option key={num} value={num}>{num} passenger{num > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>
            
            <button
              type="submit"
              disabled={isSearching}
              className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isSearching ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Searching...
                </div>
              ) : (
                <div className="flex items-center justify-center">
                  <Search className="h-5 w-5 mr-2" />
                  Search Rides
                </div>
              )}
            </button>
          </form>
        </div>
        
        {searchResults.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-gray-900">Available Rides</h3>
            {searchResults.map((ride) => (
              <div key={ride.id} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="flex flex-col md:flex-row md:items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-4 mb-3">
                      <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                        <span className="font-semibold text-gray-700">{ride.driver.split(' ').map(n => n[0]).join('')}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{ride.driver}</h4>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <span>⭐ {ride.rating}</span>
                          <span>•</span>
                          <span>{ride.car}</span>
                          <span>•</span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            ride.type === 'carpool' 
                              ? 'bg-blue-100 text-blue-800' 
                              : 'bg-green-100 text-green-800'
                          }`}>
                            {ride.type === 'carpool' ? '🚗 Carpool' : '📦 Parcel Only'}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                      <span>{ride.departureTime} → {ride.arrivalTime}</span>
                      {ride.type === 'carpool' && (
                        <>
                          <span>•</span>
                          <span>{ride.availableSeats} seats available</span>
                        </>
                      )}
                      {ride.type === 'parcel' && ride.parcelCapacity && (
                        <>
                          <span>•</span>
                          <span className="text-green-600 font-medium">{ride.parcelCapacity}</span>
                        </>
                      )}
                      {ride.canCarryParcels && (
                        <>
                          <span>•</span>
                          <span className="text-green-600 font-medium">📦 Parcel delivery</span>
                        </>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <div className="text-2xl font-bold text-gray-900">${ride.price}</div>
                      <div className="text-sm text-gray-500">
                        {ride.type === 'carpool' ? 'per person' : 'per delivery'}
                      </div>
                    </div>
                    <button
                      onClick={() => handleBooking(ride.id)}
                      className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center space-x-2"
                    >
                      <span>
                        {isLoggedIn 
                          ? (ride.type === 'carpool' ? 'Book Ride' : 'Book Delivery')
                          : 'Login to Book'
                        }
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default SearchSection;