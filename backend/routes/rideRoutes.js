// routes/rideRoutes.js
import express from 'express';
import { createRide, getAllRides } from '../controllers/rideController.js';
import isAuthenticated from "../midddlewares/isAuthenticated.js"
const router = express.Router();

router.get("/getrides",getAllRides)        // GET /api/rides
router.post("/createride",isAuthenticated, createRide); // POST /api/rides (authenticated)

export default router;
