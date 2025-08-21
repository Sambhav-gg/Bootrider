import mongoose from 'mongoose';

const transportBookingSchema = new mongoose.Schema({
  // Booking Reference
  bookingId: {
    type: String,
    unique: true,
    required: true,
    default: function() {
      return 'TRP' + Date.now() + Math.random().toString(36).substr(2, 5).toUpperCase();
    }
  },
  
  // Related Models
  transportRide: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'TransportRide',
    required: true
  },
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  transporter: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  // Route Segment (if different from full route)
  bookedRoute: {
    from: {
      city: { type: String, required: true },
      address: String,
      coordinates: {
        latitude: Number,
        longitude: Number
      }
    },
    to: {
      city: { type: String, required: true },
      address: String,
      coordinates: {
        latitude: Number,
        longitude: Number
      }
    },
    distance: Number // calculated distance for this segment
  },
  
  // Cargo Details
  cargo: {
    description: { type: String, required: true },
    type: {
      type: String,
      enum: ['general', 'fragile', 'hazardous', 'perishable', 'heavy_machinery', 'electronics', 'furniture', 'construction_material'],
      required: true
    },
    weight: { type: Number, required: true }, // in tons
    volume: Number, // cubic feet
    dimensions: {
      length: Number,
      width: Number,
      height: Number
    },
    value: Number, // cargo value for insurance
    
    // Special requirements
    requiresInsurance: { type: Boolean, default: false },
    temperatureControlled: { type: Boolean, default: false },
    fragileHandling: { type: Boolean, default: false },
    
    // Packaging info
    packagingType: {
      type: String,
      enum: ['loose', 'boxed', 'palletized', 'containerized']
    },
    numberOfPackages: Number
  },
  
  // Pickup & Delivery Details
  pickup: {
    contactPerson: { type: String, required: true },
    phone: { type: String, required: true },
    email: String,
    address: { type: String, required: true },
    instructions: String,
    preferredTime: Date,
    actualTime: Date,
    completed: { type: Boolean, default: false },
    
    // Proof of pickup
    photos: [String],
    signature: String,
    pickupOTP: String
  },
  
  delivery: {
    contactPerson: { type: String, required: true },
    phone: { type: String, required: true },
    email: String,
    address: { type: String, required: true },
    instructions: String,
    preferredTime: Date,
    actualTime: Date,
    completed: { type: Boolean, default: false },
    
    // Proof of delivery
    photos: [String],
    signature: String,
    deliveryOTP: String,
    recipientName: String
  },
  
  // Pricing & Payment
  pricing: {
    baseAmount: { type: Number, required: true },
    weightCharges: Number,
    distanceCharges: Number,
    serviceCharges: Number,
    gst: Number,
    totalAmount: { type: Number, required: true },
    
    // Additional charges
    loadingCharges: { type: Number, default: 0 },
    unloadingCharges: { type: Number, default: 0 },
    insuranceCharges: { type: Number, default: 0 },
    expressDeliveryCharges: { type: Number, default: 0 }
  },
  
  // Payment Information
  payment: {
    method: {
      type: String,
      enum: ['cash', 'online', 'cheque', 'credit'],
      default: 'cash'
    },
    status: {
      type: String,
      enum: ['pending', 'paid', 'partial', 'refunded'],
      default: 'pending'
    },
    paidAmount: { type: Number, default: 0 },
    paymentDate: Date,
    transactionId: String,
    
    // For credit bookings
    creditDays: Number,
    dueDate: Date
  },
  
  // Booking Status
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'pickup_scheduled', 'in_transit', 'delivered', 'cancelled'],
    default: 'pending'
  },
  
  // Tracking Information
  tracking: [{
    status: String,
    location: String,
    timestamp: { type: Date, default: Date.now },
    notes: String,
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  }],
  
  // Services Booked
  servicesBooked: [{
    type: String,
    enum: ['loading_unloading', 'packaging', 'insurance', 'tracking', 'door_to_door', 'express_delivery']
  }],
  
  // Documents
  documents: {
    invoice: String, // PDF URL
    lrNumber: String, // Lorry Receipt Number
    ewayBill: String,
    packingList: String,
    photos: [String]
  },
  
  // Ratings & Reviews
  rating: {
    customerRating: {
      stars: { type: Number, min: 1, max: 5 },
      review: String,
      ratedAt: Date
    },
    transporterRating: {
      stars: { type: Number, min: 1, max: 5 },
      review: String,
      ratedAt: Date
    }
  },
  
  // Special Instructions
  specialInstructions: String,
  
  // Cancellation
  cancellation: {
    cancelledBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    reason: String,
    cancelledAt: Date,
    refundAmount: Number
  }
  
}, { timestamps: true });

// Indexes
transportBookingSchema.index({ customer: 1 });
transportBookingSchema.index({ transporter: 1 });
transportBookingSchema.index({ transportRide: 1 });
transportBookingSchema.index({ status: 1 });
transportBookingSchema.index({ bookingId: 1 });
transportBookingSchema.index({ createdAt: -1 });

// Virtual for full route display
transportBookingSchema.virtual('routeDisplay').get(function() {
  return `${this.bookedRoute.from.city} → ${this.bookedRoute.to.city}`;
});

// Method to calculate estimated delivery time
transportBookingSchema.methods.calculateDeliveryTime = function() {
  // Implement logic based on distance and vehicle type
  const baseHours = Math.ceil(this.bookedRoute.distance / 50); // assuming 50km/h average
  return new Date(this.pickup.preferredTime.getTime() + (baseHours * 60 * 60 * 1000));
};

// Method to generate tracking updates
transportBookingSchema.methods.addTrackingUpdate = function(status, location, notes, updatedBy) {
  this.tracking.push({
    status,
    location,
    notes,
    updatedBy,
    timestamp: new Date()
  });
  return this.save();
};

export default mongoose.model('TransportBooking', transportBookingSchema);