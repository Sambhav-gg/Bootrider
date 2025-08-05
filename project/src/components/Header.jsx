import React from 'react';
import { Car, User, UserPlus } from 'lucide-react';
import { useAuth } from '../providers/AuthProvider';
import { useDispatch } from 'react-redux';
import { setCredentials } from '../redux/slices/authSlice'; // adjust the path as needed
import { useSelector } from 'react-redux';
import axios from "axios"

const Header = () => {
  const { openAuthModal, openDriverModal } = useAuth();
  const dispatch = useDispatch()

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
  let isLoggedIn = false;
  const user = useSelector((state) => state.auth.user);
  // const logout = useSelector((state) => state.auth.logout);
  if(user){
    isLoggedIn = true;
  }

  const handleLogout = async () => {
   try {
    await axios.post('http://localhost:5000/api/auth/logout', {}, {
      withCredentials: true,
    });

    // Clear user manually
    dispatch(setCredentials(null));

    // Optionally redirect
    window.location.href = '/';
  } catch (error) {
    console.error('Logout failed:', error.response?.data?.message || error.message);
    alert('Logout failed. Try again.');
  }
};



  return (
    <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Car className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">BootRider</span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('search')}
              className="text-gray-600 hover:text-blue-600 transition-colors"
            >
              Find a Ride
            </button>
            <button 
              onClick={() => scrollToSection('features')}
              className="text-gray-600 hover:text-blue-600 transition-colors"
            >
              Send Parcels
            </button>
            <button 
              onClick={() => scrollToSection('features')}
              className="text-gray-600 hover:text-blue-600 transition-colors"
            >
              How it Works
            </button>
          </nav>
          
          <div className="flex items-center space-x-3">
            {isLoggedIn ? (
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 font-semibold text-sm">
                      {user?.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                    </span>
                  </div>
                  <span className="hidden sm:inline text-gray-700">Hi, {user?.name.split(' ')[0]}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="text-gray-600 hover:text-red-600 transition-colors px-3 py-2"
                >
                  Logout
                </button>
              </div>
            ) : (
              <>
                <button
                  onClick={() => openAuthModal('login')}
                  className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:text-blue-600 transition-colors"
                >
                  <User className="h-4 w-4" />
                  <span className="hidden sm:inline">Log in</span>
                </button>
                
                <button
                  onClick={openDriverModal}
                  className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <UserPlus className="h-4 w-4" />
                  <span className="hidden sm:inline">Become a Driver</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;