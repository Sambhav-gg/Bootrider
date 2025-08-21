import mongoose from 'mongoose';

const transportRideSchema = new mongoose.Schema({
  // Company/Driver Info
  driver: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  companyName: { 
    type: String, 
    required: true 
  },
  
  // Vehicle Information
  vehicle: {
    name: { type: String, required: true }, // Tata 407, Ashok Leyland, etc.
    type: { 
      type: String, 
      enum: ['truck', 'tempo', 'container', 'trailer', 'mini_truck'], 
      required: true 
    },
    number: { 
      type: String, 
      required: true,
      uppercase: true 
    },
    capacity: { 
      type: Number, 
      required: true 
    }, // in tons
    photo: { type: String }, // Vehicle image URL
    
    // Vehicle Specifications
    length: Number, // in feet
    width: Number,  // in feet
    height: Number, // in feet
    features: [{
      type: String,
      enum: ['GPS_Tracking', 'Temperature_Control', 'Security_Lock', 'Hydraulic_Lift']
    }]
  },
  
  // Route Information
  route: {
    from: { 
      city: { type: String, required: true },
      state: String,
      coordinates: {
        latitude: Number,
        longitude: Number
      }
    },
    to: { 
      city: { type: String, required: true },
      state: String,
      coordinates: {
        latitude: Number,
        longitude: Number
      }
    },
    
    // Intermediate stops for flexible booking
    intermediateStops: [{
      city: { type: String, required: true },
      state: String,
      coordinates: {
        latitude: Number,
        longitude: Number
      },
      estimatedArrival: Date,
      stopDuration: Number // in minutes
    }],
    
    // Complete route path for search optimization
    routePath: [String], // ["Delhi", "Gurgaon", "Jaipur", "Ajmer"] for A->B->C->D
    totalDistance: Number, // in km
    estimatedDuration: Number // in hours
  },
  
  // Timing
  departureTime: { 
    type: Date, 
    required: true 
  },
  estimatedArrival: Date,
  actualDepartureTime: Date,
  actualArrivalTime: Date,
  
  // Capacity & Pricing
  totalCapacity: { 
    type: Number, 
    required: true 
  }, // in tons or cubic feet
  availableCapacity: { 
    type: Number, 
    required: true 
  },
  
  // Pricing Strategy
  pricing: {
    basePrice: { type: Number, required: true }, // minimum charge
    pricePerTon: Number,
    pricePerKm: Number,
    pricePerCubicFeet: Number,
    
    // Special rates for different cargo types
    specialRates: [{
      cargoType: {
        type: String,
        enum: ['fragile', 'hazardous', 'perishable', 'heavy_machinery', 'electronics']
      },
      rate: Number,
      unit: {
        type: String,
        enum: ['per_ton', 'per_km', 'fixed']
      }
    }]
  },
  
  // Cargo Restrictions
  allowedCargoTypes: [{
    type: String,
    enum: ['general', 'fragile', 'hazardous', 'perishable', 'heavy_machinery', 'electronics', 'furniture', 'construction_material']
  }],
  
  restrictedItems: [String], // ["liquids", "animals", "explosives"]
  
  // Load Status
  loadStatus: {
    type: String,
    enum: ['empty_return', 'partial_load', 'full_load', 'multi_stop'],
    default: 'empty_return'
  },
  
  // Booking and Status
  status: {
    type: String,
    enum: ['active', 'in_transit', 'completed', 'cancelled'],
    default: 'active'
  },
  
  // Additional Services
  services: [{
    type: String,
    enum: ['loading_unloading', 'packaging', 'insurance', 'tracking', 'door_to_door', 'express_delivery']
  }],
  
  // Business Information
  gstNumber: String,
  transportLicense: String,
  insuranceDetails: {
    policyNumber: String,
    coverage: Number,
    validTill: Date
  },
  
  // Performance Metrics
  views: { type: Number, default: 0 },
  bookings: { type: Number, default: 0 },
  completedTrips: { type: Number, default: 0 },
  
  // Special Instructions
  specialInstructions: String,
  driverNotes: String,
  
  // Recurring Ride
  isRecurring: { type: Boolean, default: false },
  recurringPattern: {
    frequency: {
      type: String,
      enum: ['daily', 'weekly', 'monthly']
    },
    days: [String], // ["monday", "wednesday", "friday"]
    endDate: Date
  }
  
}, { timestamps: true });

// Indexes for better search performance
transportRideSchema.index({ 'route.from.city': 1, 'route.to.city': 1 });
transportRideSchema.index({ 'route.routePath': 1 });
transportRideSchema.index({ departureTime: 1 });
transportRideSchema.index({ status: 1 });
transportRideSchema.index({ driver: 1 });
transportRideSchema.index({ 'vehicle.type': 1 });
transportRideSchema.index({ loadStatus: 1 });

// Virtual for route display
transportRideSchema.virtual('routeDisplay').get(function() {
  const stops = [this.route.from.city, ...this.route.intermediateStops.map(stop => stop.city), this.route.to.city];
  return stops.join(' → ');
});

// Method to check if route passes through a city
transportRideSchema.methods.passesThrough = function(city) {
  return this.route.routePath.includes(city.toLowerCase());
};

// Method to calculate pricing for a segment
transportRideSchema.methods.calculatePrice = function(fromCity, toCity, weight) {
  // Implement pricing logic based on distance and weight
  const basePrice = this.pricing.basePrice;
  const weightPrice = this.pricing.pricePerTon * weight;
  return basePrice + weightPrice;
};

export default mongoose.model('TransportRide', transportRideSchema);