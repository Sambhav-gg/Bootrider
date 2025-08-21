// import express from "express";
// import cookieParser from "cookie-parser";
// import cors from "cors";
// import dotenv from "dotenv";
// import connectDB from "./config/db.js";
// import authRoutes from "./routes/authRoutes.js";
// import rideRoutes from "./routes/rideRoutes.js"
// dotenv.config();
// const app = express();
// app.use(cors({
//   origin: 'http://localhost:5173',  // Your React frontend URL
//   credentials: true,                // Allow cookies
// }));
// app.use(express.json());
// app.use(cookieParser());

// // Connect DB
// connectDB();

// app.use('/api/auth', authRoutes);
// app.use('/api/rides', rideRoutes);

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));






// import express from "express";
// import cookieParser from "cookie-parser";
// import cors from "cors";
// import dotenv from "dotenv";
// import connectDB from "./config/db.js";

// // Import all route files
// import authRoutes from "./routes/authRoutes.js";
// import rideRoutes from "./routes/rideRoutes.js";
// import transportRoutes from "./routes/transportRoutes.js"; // New transport routes

// // Load environment variables
// dotenv.config();

// // Verify environment variables are loaded
// console.log('Environment Variables Check:');
// console.log('MONGO_URI exists:', !!process.env.MONGO_URI);
// console.log('JWT_SECRET exists:', !!process.env.JWT_SECRET);
// console.log('PORT:', process.env.PORT);

// const app = express();

// // CORS Configuration
// app.use(cors({
//   origin: [
//     'http://localhost:3000',  // React default
//     'http://localhost:5173',  // Vite default
//     'http://localhost:3001'   // Alternative port
//   ],
//   credentials: true,          // Allow cookies
//   methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
//   allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
// }));

// // Middleware
// app.use(express.json({ limit: '10mb' })); // Increased limit for file uploads
// app.use(express.urlencoded({ extended: true, limit: '10mb' }));
// app.use(cookieParser());

// // Request logging middleware (for development)
// if (process.env.NODE_ENV !== 'production') {
//   app.use((req, res, next) => {
//     console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
//     next();
//   });
// }

// // Connect to Database
// connectDB();

// // Health check endpoint
// app.get('/api/health', (req, res) => {
//   res.json({ 
//     status: 'OK', 
//     timestamp: new Date().toISOString(),
//     environment: process.env.NODE_ENV || 'development'
//   });
// });

// // API Routes
// app.use('/api/auth', authRoutes);           // Authentication routes
// app.use('/api/rides', rideRoutes);          // Regular ride routes (passenger carpooling)
// app.use('/api/transport', transportRoutes); // Transport routes (goods/commercial)

// // API Documentation endpoint
// app.get('/api', (req, res) => {
//   res.json({
//     message: 'BootRider API v1.0',
//     endpoints: {
//       auth: {
//         'POST /api/auth/register-sender': 'Register as passenger',
//         'POST /api/auth/login-sender': 'Login as passenger',
//         'POST /api/auth/register-driver': 'Register as driver',
//         'POST /api/auth/login-driver': 'Login as driver',
//         'POST /api/auth/logout': 'Logout user',
//         'GET /api/auth/profile': 'Get user profile',
//       },
//       rides: {
//         'GET /api/rides': 'Search passenger rides',
//         'POST /api/rides': 'Create passenger ride',
//         'GET /api/rides/:id': 'Get ride details',
//         'POST /api/rides/:id/book': 'Book a ride',
//       },
//       transport: {
//         'GET /api/transport/rides': 'Search transport rides',
//         'POST /api/transport/rides': 'Create transport ride',
//         'GET /api/transport/rides/:id': 'Get transport details',
//         'POST /api/transport/rides/:id/book': 'Book transport space',
//         'GET /api/transport/my-rides': 'Get user\'s posted transport rides',
//         'GET /api/transport/my-bookings': 'Get user\'s transport bookings',
//         'GET /api/transport/stats': 'Get transport platform statistics',
//       }
//     },
//     features: [
//       'Passenger Carpooling',
//       'Goods Transportation',
//       'Commercial Transport Network',
//       'Real-time Booking',
//       'Route Optimization',
//       'Multi-modal Transport Support'
//     ]
//   });
// });

// // 404 handler for API routes
// app.use('/api/*', (req, res) => {
//   res.status(404).json({
//     error: 'API endpoint not found',
//     message: `The requested endpoint ${req.method} ${req.originalUrl} does not exist`,
//     availableEndpoints: '/api'
//   });
// });

// // Global error handler
// app.use((error, req, res, next) => {
//   console.error('Global Error Handler:', error);
  
//   // Mongoose validation error
//   if (error.name === 'ValidationError') {
//     return res.status(400).json({
//       message: 'Validation Error',
//       details: Object.values(error.errors).map(e => e.message)
//     });
//   }
  
//   // Mongoose duplicate key error
//   if (error.code === 11000) {
//     const field = Object.keys(error.keyPattern)[0];
//     return res.status(400).json({
//       message: `${field} already exists`,
//       field: field
//     });
//   }
  
//   // JWT errors
//   if (error.name === 'JsonWebTokenError') {
//     return res.status(401).json({
//       message: 'Invalid token'
//     });
//   }
  
//   if (error.name === 'TokenExpiredError') {
//     return res.status(401).json({
//       message: 'Token expired'
//     });
//   }
  
//   // Default error
//   res.status(error.statusCode || 500).json({
//     message: error.message || 'Internal Server Error',
//     ...(process.env.NODE_ENV !== 'production' && { stack: error.stack })
//   });
// });

// // Start server
// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log('🚀 BootRider Server Started Successfully!');
//   console.log(`📍 Server running on port ${PORT}`);
//   console.log(`🌐 API Base URL: http://localhost:${PORT}/api`);
//   console.log(`📚 API Documentation: http://localhost:${PORT}/api`);
//   console.log(`❤️  Health Check: http://localhost:${PORT}/api/health`);
//   console.log('🚛 Features Available:');
//   console.log('   ✅ Passenger Carpooling');
//   console.log('   ✅ Driver Registration');
//   console.log('   ✅ Transport Network');
//   console.log('   ✅ Goods Transportation');
//   console.log('   ✅ Commercial Logistics');
// });

// export default app;




import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import rideRoutes from "./routes/rideRoutes.js";

// Load environment variables
dotenv.config();

console.log('Environment Variables Check:');
console.log('MONGO_URI exists:', !!process.env.MONGO_URI);
console.log('JWT_SECRET exists:', !!process.env.JWT_SECRET);
console.log('PORT:', process.env.PORT);

const app = express();

// CORS Configuration
app.use(cors({
  origin: [
    'http://localhost:3000',
    'http://localhost:5173',
  ],
  credentials: true,
}));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Connect to Database
connectDB();

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Basic Routes (working ones first)
app.use('/api/auth', authRoutes);
app.use('/api/rides', rideRoutes);

// Test Transport Route (simple first)
app.get('/api/transport/test', (req, res) => {
  res.json({ message: 'Transport test route working!' });
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log('🚀 BootRider Server Started!');
  console.log(`📍 Server running on port ${PORT}`);
  console.log(`🌐 Test URL: http://localhost:${PORT}/api/health`);
});

export default app;