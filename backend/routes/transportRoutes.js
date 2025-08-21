// import express from 'express';
// import {
//   createTransportRide,
//   getTransportRides,
//   getTransportRideById,
//   bookTransportRide,
//   getMyPostedRides,
//   getMyBookings,
//   getMyRideBookings,
//   updateTransportRide,
//   deleteTransportRide,
//   getTransportStats
// } from '../controllers/transportController.js';
// import isAuthenticated from "../midddlewares/isAuthenticated.js"
// import { singleUpload } from '../midddlewares/multer.js';

// const router = express.Router();

// // ========== PUBLIC ROUTES ==========
// // Search and browse transport rides (no auth required)
// router.get('/rides', getTransportRides); // Search transport rides with filters
// router.get('/rides/:id', getTransportRideById); // Get specific ride details
// router.get('/stats', getTransportStats); // Get transport platform statistics

// // ========== PROTECTED ROUTES (Authentication Required) ==========

// // ===== TRANSPORT RIDE MANAGEMENT =====
// // Create new transport ride (for transporters)
// router.post('/rides', isAuthenticated, singleUpload, createTransportRide);

// // Update existing transport ride (only ride owner)
// router.put('/rides/:id', isAuthenticated, singleUpload, updateTransportRide);

// // Delete transport ride (only ride owner)
// router.delete('/rides/:id', isAuthenticated, deleteTransportRide);

// // ===== BOOKING MANAGEMENT =====
// // Book space on a transport ride (for customers)
// router.post('/rides/:rideId/book', isAuthenticated, bookTransportRide);

// // ===== USER DATA ROUTES =====
// // Get user's posted transport rides (for drivers/transporters)
// router.get('/my-rides', isAuthenticated, getMyPostedRides);

// // Get user's transport bookings (for customers)
// router.get('/my-bookings', isAuthenticated, getMyBookings);

// // Get bookings made on user's transport rides (for drivers/transporters)
// router.get('/ride-bookings', isAuthenticated, getMyRideBookings);

// // ===== ADDITIONAL UTILITY ROUTES =====
// // Get available vehicle types (for dropdowns)
// router.get('/vehicle-types', (req, res) => {
//   const vehicleTypes = [
//     { value: 'truck', label: 'Truck', capacity: '10-25 tons' },
//     { value: 'tempo', label: 'Tempo', capacity: '1-5 tons' },
//     { value: 'container', label: 'Container', capacity: '20-40 tons' },
//     { value: 'trailer', label: 'Trailer', capacity: '30-50 tons' },
//     { value: 'mini_truck', label: 'Mini Truck', capacity: '0.5-3 tons' }
//   ];
//   res.json({ vehicleTypes });
// });

// // Get cargo types (for dropdowns)
// router.get('/cargo-types', (req, res) => {
//   const cargoTypes = [
//     { value: 'general', label: 'General Cargo' },
//     { value: 'fragile', label: 'Fragile Items' },
//     { value: 'hazardous', label: 'Hazardous Materials' },
//     { value: 'perishable', label: 'Perishable Goods' },
//     { value: 'heavy_machinery', label: 'Heavy Machinery' },
//     { value: 'electronics', label: 'Electronics' },
//     { value: 'furniture', label: 'Furniture' },
//     { value: 'construction_material', label: 'Construction Material' }
//   ];
//   res.json({ cargoTypes });
// });

// // Get popular routes (for suggestions)
// router.get('/popular-routes', async (req, res) => {
//   try {
//     // This would typically come from aggregating your transport data
//     const popularRoutes = [
//       { from: 'Delhi', to: 'Mumbai', count: 145 },
//       { from: 'Chennai', to: 'Bangalore', count: 98 },
//       { from: 'Kolkata', to: 'Delhi', count: 76 },
//       { from: 'Mumbai', to: 'Pune', count: 65 },
//       { from: 'Hyderabad', to: 'Chennai', count: 54 }
//     ];
//     res.json({ popularRoutes });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// export default router;



import express from 'express';
import {
  createTransportRide,
  getTransportRides,
  getTransportRideById,
  bookTransportRide,
  getMyPostedRides,
  getMyBookings,
  getMyRideBookings,
  updateTransportRide,
  deleteTransportRide,
  getTransportStats
} from '../controllers/transportController.js';
import isAuthenticated from '../middlewares/isAuthenticated.js';
import { singleUpload } from '../middlewares/multer.js';

const router = express.Router();

// ========== PUBLIC ROUTES ==========
router.get('/stats', getTransportStats);
router.get('/rides', getTransportRides);
router.get('/rides/:id', getTransportRideById);

// ========== PROTECTED ROUTES ==========
router.post('/rides', isAuthenticated, singleUpload, createTransportRide);
router.put('/rides/:id', isAuthenticated, singleUpload, updateTransportRide);
router.delete('/rides/:id', isAuthenticated, deleteTransportRide);

// Booking routes
router.post('/rides/:rideId/book', isAuthenticated, bookTransportRide);

// User data routes
router.get('/my-rides', isAuthenticated, getMyPostedRides);
router.get('/my-bookings', isAuthenticated, getMyBookings);
router.get('/ride-bookings', isAuthenticated, getMyRideBookings);

// Utility routes
router.get('/vehicle-types', (req, res) => {
  const vehicleTypes = [
    { value: 'truck', label: 'Truck', capacity: '10-25 tons' },
    { value: 'tempo', label: 'Tempo', capacity: '1-5 tons' },
    { value: 'container', label: 'Container', capacity: '20-40 tons' },
    { value: 'trailer', label: 'Trailer', capacity: '30-50 tons' },
    { value: 'mini_truck', label: 'Mini Truck', capacity: '0.5-3 tons' }
  ];
  res.json({ vehicleTypes });
});

router.get('/cargo-types', (req, res) => {
  const cargoTypes = [
    { value: 'general', label: 'General Cargo' },
    { value: 'fragile', label: 'Fragile Items' },
    { value: 'hazardous', label: 'Hazardous Materials' },
    { value: 'perishable', label: 'Perishable Goods' },
    { value: 'heavy_machinery', label: 'Heavy Machinery' },
    { value: 'electronics', label: 'Electronics' },
    { value: 'furniture', label: 'Furniture' },
    { value: 'construction_material', label: 'Construction Material' }
  ];
  res.json({ cargoTypes });
});

export default router;