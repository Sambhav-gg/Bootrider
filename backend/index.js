import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import rideRoutes from "./routes/rideRoutes.js"
dotenv.config();
const app = express();
app.use(cors({
  origin: 'http://localhost:5173',  // Your React frontend URL
  credentials: true,                // Allow cookies
}));
app.use(express.json());
app.use(cookieParser());

// Connect DB
connectDB();

app.use('/api/auth', authRoutes);
app.use('/api/rides', rideRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
