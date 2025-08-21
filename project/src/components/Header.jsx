// import React from 'react';
// import { Car, User, UserPlus } from 'lucide-react';
// import { useAuth } from '../providers/AuthProvider';
// import { useDispatch } from 'react-redux';
// import { setCredentials } from '../redux/slices/authSlice'; // adjust the path as needed
// import { useSelector } from 'react-redux';
// import axios from "axios"

// const Header = () => {
//   const { openAuthModal, openDriverModal } = useAuth();
//   const dispatch = useDispatch()

//   const scrollToSection = (sectionId) => {
//     const element = document.getElementById(sectionId);
//     if (element) {
//       element.scrollIntoView({ behavior: 'smooth' });
//     }
//   };
//   let isLoggedIn = false;
//   const user = useSelector((state) => state.auth.user);
//   // const logout = useSelector((state) => state.auth.logout);
//   if(user){
//     isLoggedIn = true;
//   }

//   const handleLogout = async () => {
//    try {
//     await axios.post('http://localhost:5000/api/auth/logout', {}, {
//       withCredentials: true,
//     });

//     // Clear user manually
//     dispatch(setCredentials(null));

//     // Optionally redirect
//     window.location.href = '/';
//   } catch (error) {
//     console.error('Logout failed:', error.response?.data?.message || error.message);
//     alert('Logout failed. Try again.');
//   }
// };



//   return (
//     <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center py-4">
//           <div className="flex items-center space-x-2">
//             <div className="bg-blue-600 p-2 rounded-lg">
//               <Car className="h-6 w-6 text-white" />
//             </div>
//             <span className="text-2xl font-bold text-gray-900">BootRider</span>
//           </div>
          
//           <nav className="hidden md:flex items-center space-x-8">
//             <button 
//               onClick={() => scrollToSection('search')}
//               className="text-gray-600 hover:text-blue-600 transition-colors"
//             >
//               Find a Ride
//             </button>
//             <button 
//               onClick={() => scrollToSection('features')}
//               className="text-gray-600 hover:text-blue-600 transition-colors"
//             >
//               Send Parcels
//             </button>
//             <button 
//               onClick={() => scrollToSection('features')}
//               className="text-gray-600 hover:text-blue-600 transition-colors"
//             >
//               How it Works
//             </button>
//           </nav>
          
//           <div className="flex items-center space-x-3">
//             {isLoggedIn ? (
//               <div className="flex items-center space-x-3">
//                 <div className="flex items-center space-x-2">
//                   <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
//                     <span className="text-blue-600 font-semibold text-sm">
//                       {user?.name.split(' ').map(n => n[0]).join('').toUpperCase()}
//                     </span>
//                   </div>
//                   <span className="hidden sm:inline text-gray-700">Hi, {user?.name.split(' ')[0]}</span>
//                 </div>
//                 <button
//                   onClick={handleLogout}
//                   className="text-gray-600 hover:text-red-600 transition-colors px-3 py-2"
//                 >
//                   Logout
//                 </button>
//               </div>
//             ) : (
//               <>
//                 <button
//                   onClick={() => openAuthModal('login')}
//                   className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:text-blue-600 transition-colors"
//                 >
//                   <User className="h-4 w-4" />
//                   <span className="hidden sm:inline">Log in</span>
//                 </button>
                
//                 <button
//                   onClick={openDriverModal}
//                   className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
//                 >
//                   <UserPlus className="h-4 w-4" />
//                   <span className="hidden sm:inline">Become a Driver</span>
//                 </button>
//               </>
//             )}
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;



// import React, { useState } from 'react';
// import { Car, User, UserPlus, Truck, Menu, X } from 'lucide-react';
// import { useAuth } from '../providers/AuthProvider';
// import { useDispatch } from 'react-redux';
// import { setCredentials } from '../redux/slices/authSlice';
// import { useSelector } from 'react-redux';
// import axios from "axios";

// const Header = ({ onSectionChange, activeSection }) => {
//   const { openAuthModal, openDriverModal } = useAuth();
//   const dispatch = useDispatch();
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

//   const scrollToSection = (sectionId) => {
//     const element = document.getElementById(sectionId);
//     if (element) {
//       element.scrollIntoView({ behavior: 'smooth' });
//     }
//     setMobileMenuOpen(false);
//   };

//   let isLoggedIn = false;
//   const user = useSelector((state) => state.auth.user);
//   if(user) {
//     isLoggedIn = true;
//   }

//   const handleLogout = async () => {
//     try {
//       await axios.post('http://localhost:5000/api/auth/logout', {}, {
//         withCredentials: true,
//       });

//       dispatch(setCredentials(null));
//       if (onSectionChange) onSectionChange('home');
//       window.location.href = '/';
//     } catch (error) {
//       console.error('Logout failed:', error.response?.data?.message || error.message);
//       alert('Logout failed. Try again.');
//     }
//   };

//   const handleSectionChange = (section) => {
//     if (onSectionChange) {
//       onSectionChange(section);
//     }
//     setMobileMenuOpen(false);
//   };

//   return (
//     <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center py-4">
//           {/* Logo */}
//           <div 
//             className="flex items-center space-x-2 cursor-pointer"
//             onClick={() => handleSectionChange('home')}
//           >
//             <div className="bg-blue-600 p-2 rounded-lg">
//               <Car className="h-6 w-6 text-white" />
//             </div>
//             <span className="text-2xl font-bold text-gray-900">BootRider</span>
//           </div>
          
//           {/* Desktop Navigation */}
//           <nav className="hidden lg:flex items-center space-x-8">
//             <button 
//               onClick={() => handleSectionChange('home')}
//               className={`transition-colors ${
//                 activeSection === 'home' 
//                   ? 'text-blue-600 font-semibold' 
//                   : 'text-gray-600 hover:text-blue-600'
//               }`}
//             >
//               Find a Ride
//             </button>
            
//             <button 
//               onClick={() => scrollToSection('features')}
//               className="text-gray-600 hover:text-blue-600 transition-colors"
//             >
//               Send Parcels
//             </button>
            
//             <button 
//               onClick={() => handleSectionChange('transport')}
//               className={`flex items-center space-x-2 transition-colors ${
//                 activeSection === 'transport' 
//                   ? 'text-blue-600 font-semibold' 
//                   : 'text-gray-600 hover:text-blue-600'
//               }`}
//             >
//               <Truck className="h-4 w-4" />
//               <span>Transport</span>
//             </button>
            
//             <button 
//               onClick={() => scrollToSection('features')}
//               className="text-gray-600 hover:text-blue-600 transition-colors"
//             >
//               How it Works
//             </button>
//           </nav>

//           {/* Mobile Menu Button */}
//           <div className="lg:hidden">
//             <button
//               onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//               className="text-gray-600 hover:text-blue-600 p-2"
//             >
//               {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
//             </button>
//           </div>
          
//           {/* Desktop Auth Section */}
//           <div className="hidden lg:flex items-center space-x-3">
//             {isLoggedIn ? (
//               <div className="flex items-center space-x-3">
//                 <div className="flex items-center space-x-2">
//                   <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
//                     <span className="text-blue-600 font-semibold text-sm">
//                       {user?.name.split(' ').map(n => n[0]).join('').toUpperCase()}
//                     </span>
//                   </div>
//                   <span className="hidden sm:inline text-gray-700">Hi, {user?.name.split(' ')[0]}</span>
//                 </div>
//                 <button
//                   onClick={handleLogout}
//                   className="text-gray-600 hover:text-red-600 transition-colors px-3 py-2"
//                 >
//                   Logout
//                 </button>
//               </div>
//             ) : (
//               <>
//                 <button
//                   onClick={() => openAuthModal('login')}
//                   className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:text-blue-600 transition-colors"
//                 >
//                   <User className="h-4 w-4" />
//                   <span>Log in</span>
//                 </button>
                
//                 <button
//                   onClick={openDriverModal}
//                   className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
//                 >
//                   <UserPlus className="h-4 w-4" />
//                   <span>Become a Driver</span>
//                 </button>
//               </>
//             )}
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         {mobileMenuOpen && (
//           <div className="lg:hidden border-t border-gray-100 py-4">
//             <div className="flex flex-col space-y-4">
//               {/* Mobile Navigation Links */}
//               <button 
//                 onClick={() => handleSectionChange('home')}
//                 className={`text-left transition-colors ${
//                   activeSection === 'home' 
//                     ? 'text-blue-600 font-semibold' 
//                     : 'text-gray-600'
//                 }`}
//               >
//                 Find a Ride
//               </button>
              
//               <button 
//                 onClick={() => scrollToSection('features')}
//                 className="text-left text-gray-600"
//               >
//                 Send Parcels
//               </button>
              
//               <button 
//                 onClick={() => handleSectionChange('transport')}
//                 className={`flex items-center space-x-2 text-left transition-colors ${
//                   activeSection === 'transport' 
//                     ? 'text-blue-600 font-semibold' 
//                     : 'text-gray-600'
//                 }`}
//               >
//                 <Truck className="h-4 w-4" />
//                 <span>Transport</span>
//               </button>
              
//               <button 
//                 onClick={() => scrollToSection('features')}
//                 className="text-left text-gray-600"
//               >
//                 How it Works
//               </button>

//               {/* Mobile Auth Section */}
//               <div className="pt-4 border-t border-gray-100">
//                 {isLoggedIn ? (
//                   <div className="flex flex-col space-y-3">
//                     <div className="flex items-center space-x-2">
//                       <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
//                         <span className="text-blue-600 font-semibold text-sm">
//                           {user?.name.split(' ').map(n => n[0]).join('').toUpperCase()}
//                         </span>
//                       </div>
//                       <span className="text-gray-700">Hi, {user?.name.split(' ')[0]}</span>
//                     </div>
//                     <button
//                       onClick={handleLogout}
//                       className="text-left text-red-600 hover:text-red-700"
//                     >
//                       Logout
//                     </button>
//                   </div>
//                 ) : (
//                   <div className="flex flex-col space-y-3">
//                     <button
//                       onClick={() => openAuthModal('login')}
//                       className="flex items-center space-x-2 text-gray-700"
//                     >
//                       <User className="h-4 w-4" />
//                       <span>Log in</span>
//                     </button>
                    
//                     <button
//                       onClick={openDriverModal}
//                       className="flex items-center space-x-2 text-blue-600"
//                     >
//                       <UserPlus className="h-4 w-4" />
//                       <span>Become a Driver</span>
//                     </button>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </header>
//   );
// };

// export default Header;




import React, { useState } from 'react';
import { Car, User, UserPlus, Truck, Menu, X } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../providers/AuthProvider';
import { useDispatch } from 'react-redux';
import { setCredentials } from '../redux/slices/authSlice';
import { useSelector } from 'react-redux';
import axios from "axios";

const Header = () => {
  const { openAuthModal, openDriverModal } = useAuth();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    // If not on home page, navigate to home first
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setMobileMenuOpen(false);
  };

  let isLoggedIn = false;
  const user = useSelector((state) => state.auth.user);
  if(user) {
    isLoggedIn = true;
  }

  const handleLogout = async () => {
    try {
      await axios.post('http://localhost:5000/api/auth/logout', {}, {
        withCredentials: true,
      });

      dispatch(setCredentials(null));
      navigate('/');
    } catch (error) {
      console.error('Logout failed:', error.response?.data?.message || error.message);
      alert('Logout failed. Try again.');
    }
  };

  const handleNavigation = (path) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div 
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => handleNavigation('/')}
          >
            <div className="bg-blue-600 p-2 rounded-lg">
              <Car className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">BootRider</span>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <button 
              onClick={() => handleNavigation('/')}
              className={`transition-colors ${
                location.pathname === '/' 
                  ? 'text-blue-600 font-semibold' 
                  : 'text-gray-600 hover:text-blue-600'
              }`}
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
              onClick={() => handleNavigation('/transport')}
              className={`flex items-center space-x-2 transition-colors ${
                location.pathname === '/transport' 
                  ? 'text-blue-600 font-semibold' 
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              <Truck className="h-4 w-4" />
              <span>Transport</span>
            </button>
            
            <button 
              onClick={() => scrollToSection('features')}
              className="text-gray-600 hover:text-blue-600 transition-colors"
            >
              How it Works
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-600 hover:text-blue-600 p-2"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
          
          {/* Desktop Auth Section */}
          <div className="hidden lg:flex items-center space-x-3">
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
                  <span>Log in</span>
                </button>
                
                <button
                  onClick={openDriverModal}
                  className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <UserPlus className="h-4 w-4" />
                  <span>Become a Driver</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-100 py-4">
            <div className="flex flex-col space-y-4">
              {/* Mobile Navigation Links */}
              <button 
                onClick={() => handleNavigation('/')}
                className={`text-left transition-colors ${
                  location.pathname === '/' 
                    ? 'text-blue-600 font-semibold' 
                    : 'text-gray-600'
                }`}
              >
                Find a Ride
              </button>
              
              <button 
                onClick={() => scrollToSection('features')}
                className="text-left text-gray-600"
              >
                Send Parcels
              </button>
              
              <button 
                onClick={() => handleNavigation('/transport')}
                className={`flex items-center space-x-2 text-left transition-colors ${
                  location.pathname === '/transport' 
                    ? 'text-blue-600 font-semibold' 
                    : 'text-gray-600'
                }`}
              >
                <Truck className="h-4 w-4" />
                <span>Transport</span>
              </button>
              
              <button 
                onClick={() => scrollToSection('features')}
                className="text-left text-gray-600"
              >
                How it Works
              </button>

              {/* Mobile Auth Section */}
              <div className="pt-4 border-t border-gray-100">
                {isLoggedIn ? (
                  <div className="flex flex-col space-y-3">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-600 font-semibold text-sm">
                          {user?.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                        </span>
                      </div>
                      <span className="text-gray-700">Hi, {user?.name.split(' ')[0]}</span>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="text-left text-red-600 hover:text-red-700"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col space-y-3">
                    <button
                      onClick={() => openAuthModal('login')}
                      className="flex items-center space-x-2 text-gray-700"
                    >
                      <User className="h-4 w-4" />
                      <span>Log in</span>
                    </button>
                    
                    <button
                      onClick={openDriverModal}
                      className="flex items-center space-x-2 text-blue-600"
                    >
                      <UserPlus className="h-4 w-4" />
                      <span>Become a Driver</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;