import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  password: { type: String, required: true },

  // Rider, Sender or Both
  role: {
    type: String,
    enum: ['rider', 'sender', 'both'],
    default: 'sender'
  },
  licenseNumber: {type: String},
  // Optional: profile photo, ID proof, etc.
  profilePic: { type: String },
  isVerified: { type: Boolean, default: false },

  totalRides: {type:Number, default: 0},
  averageRating: {type: Number, default: 0}

}, { timestamps: true });

export default mongoose.model('User', userSchema);
