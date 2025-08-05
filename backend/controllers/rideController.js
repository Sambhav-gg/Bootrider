// controllers/rideController.js
import Ride from '../models/Ride.js';

export const createRide = async (req, res) => {
  try {
    console.log(req.user.role);
    // Check if user is a driver
    if (req.user.role !== 'rider') {
      return res.status(403).json({ message: 'Only rider can create rides.' });
    }

    const {
      from,
      to,
      date,
      availableCapacity,
      passengersAllowed,
      parcelAllowed,
    } = req.body;

    const ride = await Ride.create({
      driver: req.user.id,
      from,
      to,
      date,
      availableCapacity,
      passengersAllowed,
      parcelAllowed,
    });

    res.status(201).json(ride);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Failed to create ride.' });
  }
};


export const getAllRides = async (req, res) => {
  try {
    const rides = await Ride.find().populate('driver', 'name email');
    res.status(200).json(rides);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Failed to fetch rides.' });
  }
};
