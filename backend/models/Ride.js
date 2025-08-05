import mongoose from 'mongoose';

const rideSchema = new mongoose.Schema({
  driver: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  from: { type: String, required: true },
  to: { type: String, required: true },
  date: { type: Date, required: true },
  availableCapacity: { type: Number, required: true }, // in kg
  passengersAllowed: { type: Boolean, default: true },
  parcelAllowed: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.model('Ride', rideSchema);

