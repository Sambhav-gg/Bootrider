import TransportRide from '../models/TransportRide.js';
import TransportBooking from '../models/TransportBooking.js';
import User from '../models/User.js';
import getDataUri from '../config/datauri.js';
import cloudinary from '../config/cloudinary.js';

// Create Transport Ride
export const createTransportRide = async (req, res) => {
  try {
    const {
      companyName,
      vehicleName,
      vehicleType,
      vehicleNumber,
      capacity,
      fromCity,
      fromState,
      toCity,
      toState,
      intermediateStops,
      departureTime,
      totalCapacity,
      basePrice,
      pricePerTon,
      allowedCargoTypes,
      services,
      specialInstructions,
      gstNumber,
      transportLicense
    } = req.body;

    const userId = req.user.id;

    // Upload vehicle photo if provided
    let vehiclePhoto = '';
    if (req.file) {
      const fileUri = getDataUri(req.file);
      const cloudResponse = await cloudinary.uploader.upload(fileUri.content);
      vehiclePhoto = cloudResponse.secure_url;
    }

    // Parse intermediate stops if provided
    const stops = intermediateStops ? JSON.parse(intermediateStops) : [];
    
    // Create route path for search optimization
    const routePath = [
      fromCity.toLowerCase(),
      ...stops.map(stop => stop.city.toLowerCase()),
      toCity.toLowerCase()
    ];

    const transportRide = new TransportRide({
      driver: userId,
      companyName,
      vehicle: {
        name: vehicleName,
        type: vehicleType,
        number: vehicleNumber.toUpperCase(),
        capacity: parseFloat(capacity),
        photo: vehiclePhoto
      },
      route: {
        from: {
          city: fromCity,
          state: fromState
        },
        to: {
          city: toCity,
          state: toState
        },
        intermediateStops: stops,
        routePath
      },
      departureTime: new Date(departureTime),
      totalCapacity: parseFloat(totalCapacity),
      availableCapacity: parseFloat(totalCapacity),
      pricing: {
        basePrice: parseFloat(basePrice),
        pricePerTon: parseFloat(pricePerTon)
      },
      allowedCargoTypes: allowedCargoTypes ? JSON.parse(allowedCargoTypes) : ['general'],
      services: services ? JSON.parse(services) : [],
      specialInstructions,
      gstNumber,
      transportLicense,
      loadStatus: 'empty_return'
    });

    await transportRide.save();

    res.status(201).json({
      message: 'Transport ride created successfully!',
      ride: transportRide
    });

  } catch (error) {
    console.error('Create transport ride error:', error);
    res.status(500).json({ message: error.message });
  }
};

// Get All Transport Rides (with search and filters)
export const getTransportRides = async (req, res) => {
  try {
    const {
      from,
      to,
      vehicleType,
      minCapacity,
      maxPrice,
      departureDate,
      page = 1,
      limit = 10
    } = req.query;

    // Build search query
    const searchQuery = { status: 'active' };

    // Route-based search (supports intermediate stops)
    if (from && to) {
      searchQuery.$and = [
        { 'route.routePath': from.toLowerCase() },
        { 'route.routePath': to.toLowerCase() }
      ];
    } else if (from) {
      searchQuery['route.routePath'] = from.toLowerCase();
    }

    // Vehicle type filter
    if (vehicleType) {
      searchQuery['vehicle.type'] = vehicleType;
    }

    // Capacity filter
    if (minCapacity) {
      searchQuery.availableCapacity = { $gte: parseFloat(minCapacity) };
    }

    // Price filter
    if (maxPrice) {
      searchQuery['pricing.pricePerTon'] = { $lte: parseFloat(maxPrice) };
    }

    // Date filter
    if (departureDate) {
      const startDate = new Date(departureDate);
      const endDate = new Date(startDate);
      endDate.setDate(endDate.getDate() + 1);
      
      searchQuery.departureTime = {
        $gte: startDate,
        $lt: endDate
      };
    }

    const rides = await TransportRide.find(searchQuery)
      .populate('driver', 'name phone email averageRating totalRides')
      .sort({ departureTime: 1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await TransportRide.countDocuments(searchQuery);

    res.json({
      rides,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      totalRides: total
    });

  } catch (error) {
    console.error('Get transport rides error:', error);
    res.status(500).json({ message: error.message });
  }
};

// Get Transport Ride by ID
export const getTransportRideById = async (req, res) => {
  try {
    const { id } = req.params;

    const ride = await TransportRide.findById(id)
      .populate('driver', 'name phone email profilePic averageRating totalRides isVerified');

    if (!ride) {
      return res.status(404).json({ message: 'Transport ride not found' });
    }

    // Increment view count
    ride.views += 1;
    await ride.save();

    res.json({ ride });

  } catch (error) {
    console.error('Get transport ride error:', error);
    res.status(500).json({ message: error.message });
  }
};

// Book Transport Ride
export const bookTransportRide = async (req, res) => {
  try {
    const { rideId } = req.params;
    const {
      fromCity,
      toCity,
      pickupAddress,
      deliveryAddress,
      cargoDescription,
      cargoType,
      weight,
      pickupContact,
      deliveryContact,
      servicesBooked
    } = req.body;

    const customerId = req.user.id;

    // Find the transport ride
    const transportRide = await TransportRide.findById(rideId);
    if (!transportRide) {
      return res.status(404).json({ message: 'Transport ride not found' });
    }

    // Check if customer is not the driver
    if (transportRide.driver.toString() === customerId) {
      return res.status(400).json({ message: 'Cannot book your own ride' });
    }

    // Check availability
    if (transportRide.availableCapacity < parseFloat(weight)) {
      return res.status(400).json({ message: 'Insufficient capacity available' });
    }

    // Verify route (ensure pickup and delivery cities are in route path)
    if (!transportRide.passesThrough(fromCity) || !transportRide.passesThrough(toCity)) {
      return res.status(400).json({ message: 'Selected route is not covered by this transport' });
    }

    // Calculate pricing
    const baseAmount = transportRide.pricing.basePrice;
    const weightCharges = transportRide.pricing.pricePerTon * parseFloat(weight);
    const serviceCharges = (servicesBooked?.length || 0) * 500; // Rs. 500 per service
    const gst = (baseAmount + weightCharges + serviceCharges) * 0.18;
    const totalAmount = baseAmount + weightCharges + serviceCharges + gst;

    // Create booking
    const booking = new TransportBooking({
      transportRide: rideId,
      customer: customerId,
      transporter: transportRide.driver,
      bookedRoute: {
        from: {
          city: fromCity,
          address: pickupAddress
        },
        to: {
          city: toCity,
          address: deliveryAddress
        }
      },
      cargo: {
        description: cargoDescription,
        type: cargoType,
        weight: parseFloat(weight)
      },
      pickup: {
        contactPerson: pickupContact.name,
        phone: pickupContact.phone,
        address: pickupAddress
      },
      delivery: {
        contactPerson: deliveryContact.name,
        phone: deliveryContact.phone,
        address: deliveryAddress
      },
      pricing: {
        baseAmount,
        weightCharges,
        serviceCharges,
        gst,
        totalAmount
      },
      servicesBooked: servicesBooked || []
    });

    await booking.save();

    // Update ride capacity
    transportRide.availableCapacity -= parseFloat(weight);
    transportRide.bookings += 1;
    await transportRide.save();

    res.status(201).json({
      message: 'Transport booked successfully!',
      booking,
      bookingId: booking.bookingId
    });

  } catch (error) {
    console.error('Book transport error:', error);
    res.status(500).json({ message: error.message });
  }
};

// Get Driver's Posted Rides
export const getMyPostedRides = async (req, res) => {
  try {
    const userId = req.user.id;

    const rides = await TransportRide.find({ driver: userId })
      .sort({ createdAt: -1 });

    res.json({ rides });

  } catch (error) {
    console.error('Get posted rides error:', error);
    res.status(500).json({ message: error.message });
  }
};

// Get User's Booked Rides
export const getMyBookings = async (req, res) => {
  try {
    const userId = req.user.id;

    const bookings = await TransportBooking.find({ customer: userId })
      .populate('transportRide')
      .populate('transporter', 'name phone email')
      .sort({ createdAt: -1 });

    res.json({ bookings });

  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({ message: error.message });
  }
};

// Get Bookings for Driver's Rides
export const getMyRideBookings = async (req, res) => {
  try {
    const userId = req.user.id;

    const bookings = await TransportBooking.find({ transporter: userId })
      .populate('transportRide')
      .populate('customer', 'name phone email')
      .sort({ createdAt: -1 });

    res.json({ bookings });

  } catch (error) {
    console.error('Get ride bookings error:', error);
    res.status(500).json({ message: error.message });
  }
};

// Update Transport Ride
export const updateTransportRide = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const ride = await TransportRide.findById(id);
    
    if (!ride) {
      return res.status(404).json({ message: 'Transport ride not found' });
    }

    if (ride.driver.toString() !== userId) {
      return res.status(403).json({ message: 'Not authorized to update this ride' });
    }

    const updateData = req.body;
    
    // Handle file upload if provided
    if (req.file) {
      const fileUri = getDataUri(req.file);
      const cloudResponse = await cloudinary.uploader.upload(fileUri.content);
      updateData['vehicle.photo'] = cloudResponse.secure_url;
    }

    const updatedRide = await TransportRide.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );

    res.json({
      message: 'Transport ride updated successfully',
      ride: updatedRide
    });

  } catch (error) {
    console.error('Update transport ride error:', error);
    res.status(500).json({ message: error.message });
  }
};

// Delete Transport Ride
export const deleteTransportRide = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const ride = await TransportRide.findById(id);
    
    if (!ride) {
      return res.status(404).json({ message: 'Transport ride not found' });
    }

    if (ride.driver.toString() !== userId) {
      return res.status(403).json({ message: 'Not authorized to delete this ride' });
    }

    // Check if there are any active bookings
    const activeBookings = await TransportBooking.countDocuments({
      transportRide: id,
      status: { $in: ['pending', 'confirmed', 'pickup_scheduled', 'in_transit'] }
    });

    if (activeBookings > 0) {
      return res.status(400).json({ 
        message: 'Cannot delete ride with active bookings' 
      });
    }

    await TransportRide.findByIdAndDelete(id);

    res.json({ message: 'Transport ride deleted successfully' });

  } catch (error) {
    console.error('Delete transport ride error:', error);
    res.status(500).json({ message: error.message });
  }
};

// Get Transport Statistics
export const getTransportStats = async (req, res) => {
  try {
    const totalRides = await TransportRide.countDocuments();
    const activeRides = await TransportRide.countDocuments({ status: 'active' });
    const totalBookings = await TransportBooking.countDocuments();
    const completedBookings = await TransportBooking.countDocuments({ status: 'delivered' });

    res.json({
      totalRides,
      activeRides,
      totalBookings,
      completedBookings,
      completionRate: totalBookings > 0 ? (completedBookings / totalBookings * 100).toFixed(2) : 0
    });

  } catch (error) {
    console.error('Get transport stats error:', error);
    res.status(500).json({ message: error.message });
  }
};