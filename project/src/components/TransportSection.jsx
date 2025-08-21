import React, { useState, useEffect } from 'react';
import { 
  Truck, 
  Search, 
  Plus, 
  MapPin, 
  Calendar, 
  Weight, 
  DollarSign,
  Eye,
  Package,
  Clock,
  Shield,
  TrendingUp
} from 'lucide-react';
import axios from 'axios';

const TransportSection = ({ user }) => {
  const [activeTab, setActiveTab] = useState('search');
  const [searchResults, setSearchResults] = useState([]);
  const [myRides, setMyRides] = useState([]);
  const [myBookings, setMyBookings] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(false);

  // Search form state
  const [searchForm, setSearchForm] = useState({
    from: '',
    to: '',
    vehicleType: '',
    minCapacity: '',
    departureDate: ''
  });

  // Load initial data
  useEffect(() => {
    loadTransportStats();
    if (user) {
      loadMyData();
    }
  }, [user]);

  const loadTransportStats = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/transport/stats');
      setStats(data);
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  const loadMyData = async () => {
    try {
      const token = localStorage.getItem('token');
      const headers = { Authorization: `Bearer ${token}` };
      
      // Load posted rides and bookings
      const [ridesRes, bookingsRes] = await Promise.all([
        axios.get('http://localhost:5000/api/transport/my-rides', { headers }),
        axios.get('http://localhost:5000/api/transport/my-bookings', { headers })
      ]);
      
      setMyRides(ridesRes.data.rides);
      setMyBookings(bookingsRes.data.bookings);
    } catch (error) {
      console.error('Error loading my data:', error);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const params = new URLSearchParams();
      Object.keys(searchForm).forEach(key => {
        if (searchForm[key]) {
          params.append(key, searchForm[key]);
        }
      });
      
      const { data } = await axios.get(
        `http://localhost:5000/api/transport/rides?${params}`
      );
      setSearchResults(data.rides);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="flex justify-center items-center mb-6">
            <div className="bg-blue-100 p-4 rounded-full mr-4">
              <Truck className="h-12 w-12 text-blue-600" />
            </div>
            <div className="text-left">
              <h1 className="text-4xl font-bold text-gray-900">Transport Network</h1>
              <p className="text-xl text-gray-600">Optimize your logistics with shared transportation</p>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">How It Works</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-green-100 p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Truck className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Post Your Route</h3>
                <p className="text-gray-600 text-sm">Companies post their truck routes with available space</p>
              </div>
              
              <div className="text-center">
                <div className="bg-blue-100 p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Package className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Book Space</h3>
                <p className="text-gray-600 text-sm">Other businesses book cargo space on existing routes</p>
              </div>
              
              <div className="text-center">
                <div className="bg-purple-100 p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <TrendingUp className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Save Costs</h3>
                <p className="text-gray-600 text-sm">Reduce empty return trips and transportation costs</p>
              </div>
            </div>
          </div>

          {/* Stats Display */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="text-2xl font-bold text-blue-600">{stats.activeRides || 0}</div>
              <div className="text-gray-600">Active Routes</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="text-2xl font-bold text-green-600">{stats.totalBookings || 0}</div>
              <div className="text-gray-600">Total Bookings</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="text-2xl font-bold text-purple-600">{stats.completionRate || 0}%</div>
              <div className="text-gray-600">Success Rate</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="text-2xl font-bold text-orange-600">{stats.totalRides || 0}</div>
              <div className="text-gray-600">Total Routes</div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-lg shadow-lg mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6" aria-label="Tabs">
              <button
                onClick={() => setActiveTab('search')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'search'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Search className="inline h-5 w-5 mr-2" />
                Search Vehicles
              </button>

              {user && (
                <>
                  <button
                    onClick={() => setActiveTab('create')}
                    className={`py-4 px-1 border-b-2 font-medium text-sm ${
                      activeTab === 'create'
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Plus className="inline h-5 w-5 mr-2" />
                    Register Route
                  </button>

                  <button
                    onClick={() => setActiveTab('my-rides')}
                    className={`py-4 px-1 border-b-2 font-medium text-sm ${
                      activeTab === 'my-rides'
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Truck className="inline h-5 w-5 mr-2" />
                    My Routes ({myRides.length})
                  </button>

                  <button
                    onClick={() => setActiveTab('my-bookings')}
                    className={`py-4 px-1 border-b-2 font-medium text-sm ${
                      activeTab === 'my-bookings'
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Package className="inline h-5 w-5 mr-2" />
                    My Bookings ({myBookings.length})
                  </button>
                </>
              )}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'search' && (
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-6">Find Available Vehicles</h3>
                
                {/* Search Form */}
                <form onSubmit={handleSearch} className="bg-gray-50 p-6 rounded-lg mb-8">
                  <div className="grid md:grid-cols-5 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">From</label>
                      <input
                        type="text"
                        value={searchForm.from}
                        onChange={(e) => setSearchForm({...searchForm, from: e.target.value})}
                        placeholder="Origin city"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">To</label>
                      <input
                        type="text"
                        value={searchForm.to}
                        onChange={(e) => setSearchForm({...searchForm, to: e.target.value})}
                        placeholder="Destination city"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Vehicle Type</label>
                      <select
                        value={searchForm.vehicleType}
                        onChange={(e) => setSearchForm({...searchForm, vehicleType: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">All Types</option>
                        <option value="truck">Truck</option>
                        <option value="tempo">Tempo</option>
                        <option value="container">Container</option>
                        <option value="trailer">Trailer</option>
                        <option value="mini_truck">Mini Truck</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Min Capacity (tons)</label>
                      <input
                        type="number"
                        value={searchForm.minCapacity}
                        onChange={(e) => setSearchForm({...searchForm, minCapacity: e.target.value})}
                        placeholder="Min tons"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div className="flex items-end">
                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50"
                      >
                        {loading ? 'Searching...' : 'Search'}
                      </button>
                    </div>
                  </div>
                </form>

                {/* Search Results */}
                <div className="space-y-4">
                  {searchResults.map((ride) => (
                    <TransportRideCard key={ride._id} ride={ride} user={user} />
                  ))}
                  
                  {searchResults.length === 0 && (
                    <div className="text-center py-12">
                      <Truck className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500">No transport routes found. Try adjusting your search criteria.</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'create' && user && (
              <CreateTransportForm onSuccess={loadMyData} />
            )}

            {activeTab === 'my-rides' && user && (
              <MyTransportRides rides={myRides} onUpdate={loadMyData} />
            )}

            {activeTab === 'my-bookings' && user && (
              <MyTransportBookings bookings={myBookings} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Transport Ride Card Component
const TransportRideCard = ({ ride, user }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-800">{ride.companyName}</h3>
          <p className="text-gray-600">{ride.vehicle.name} • {ride.vehicle.number}</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-blue-600">₹{ride.pricing.pricePerTon}/ton</div>
          <div className="text-sm text-gray-500">Base: ₹{ride.pricing.basePrice}</div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-4">
        <div className="flex items-center">
          <MapPin className="h-5 w-5 text-gray-400 mr-2" />
          <span className="text-sm text-gray-600">{ride.routeDisplay}</span>
        </div>
        
        <div className="flex items-center">
          <Calendar className="h-5 w-5 text-gray-400 mr-2" />
          <span className="text-sm text-gray-600">
            {new Date(ride.departureTime).toLocaleDateString()}
          </span>
        </div>
        
        <div className="flex items-center">
          <Weight className="h-5 w-5 text-gray-400 mr-2" />
          <span className="text-sm text-gray-600">
            {ride.availableCapacity}/{ride.totalCapacity} tons
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <span className="text-sm text-gray-500">
            <Eye className="inline h-4 w-4 mr-1" />
            {ride.views} views
          </span>
          <span className="text-sm text-gray-500">
            <Package className="inline h-4 w-4 mr-1" />
            {ride.bookings} bookings
          </span>
        </div>

        {user && (
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            Book Now
          </button>
        )}
      </div>
    </div>
  );
};

// Create Transport Form Component (placeholder)
const CreateTransportForm = ({ onSuccess }) => {
  return (
    <div className="bg-gray-50 p-8 rounded-lg">
      <h3 className="text-xl font-semibold mb-4">Register Your Transport Route</h3>
      <p className="text-gray-600 mb-4">Transport route registration form will be implemented here.</p>
      <button 
        onClick={onSuccess}
        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
      >
        Create Route (Coming Soon)
      </button>
    </div>
  );
};

// My Transport Rides Component (placeholder)
const MyTransportRides = ({ rides, onUpdate }) => {
  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">Your Posted Routes</h3>
      {rides.length === 0 ? (
        <p className="text-gray-600">No routes posted yet.</p>
      ) : (
        <div className="space-y-4">
          {rides.map(ride => (
            <div key={ride._id} className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold">{ride.companyName}</h4>
              <p className="text-gray-600">{ride.routeDisplay}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// My Transport Bookings Component (placeholder)
const MyTransportBookings = ({ bookings }) => {
  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">Your Bookings</h3>
      {bookings.length === 0 ? (
        <p className="text-gray-600">No bookings yet.</p>
      ) : (
        <div className="space-y-4">
          {bookings.map(booking => (
            <div key={booking._id} className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold">Booking #{booking.bookingId}</h4>
              <p className="text-gray-600">{booking.routeDisplay}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TransportSection;