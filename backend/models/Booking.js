import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
  ride: { type: mongoose.Schema.Types.ObjectId, ref: 'Ride', required: true },
  parcel: { type: mongoose.Schema.Types.ObjectId, ref: 'Parcel', required: true },
  status: { type: String, enum: ['confirmed', 'cancelled', 'completed'], default: 'confirmed' },
  price: { type: Number },
}, { timestamps: true });

export default mongoose.model('Booking', bookingSchema);

