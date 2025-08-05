import mongoose from 'mongoose';

const parcelSchema = new mongoose.Schema({
  sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  ride: { type: mongoose.Schema.Types.ObjectId, ref: 'Ride' }, // optional until matched
  weight: { type: Number, required: true },
  dimensions: { type: String },
  pickupAddress: { type: String, required: true },
  dropAddress: { type: String, required: true },
  status: { type: String, enum: ['pending', 'assigned', 'in-transit', 'delivered'], default: 'pending' },
  paymentStatus: { type: String, enum: ['pending', 'paid'], default: 'pending' },
}, { timestamps: true });

export default mongoose.model('Parcel', parcelSchema);

