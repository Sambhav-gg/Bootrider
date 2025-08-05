import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import getDataUri from '../config/datauri.js';
import cloudinary from '../config/cloudinary.js';

dotenv.config();
const JWT_SECRET = process.env.JWT_SECRET;

// Register Sender
export const registerSender = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;
    let profilePic = '';

    if(req.file){
        const file = req.file;
        const fileUri = getDataUri(file);

        const cloudResponse= await cloudinary.uploader.upload(fileUri.content);
        profilePic = cloudResponse.secure_url;
    }

    const existingUser = await User.findOne({ 
      $or: [{ email }, { phone }] 
    });
    if (existingUser)
      return res.status(400).json({ message: 'User already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      phone,
      password: hashedPassword,
      role: 'sender',
      profilePic
    });

    await user.save();

    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, {
      expiresIn: '7d',
    });

    res.status(201).json({
      message: 'Sender registered successfully',
      token,
      user: { 
        id: user._id, 
        name: user.name, 
        email: user.email,
        phone: user.phone,
        role: user.role,
        profilePic: user.profilePic 
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Login Sender
export const loginSender = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ 
      email, 
    });
    if (!user)
      return res.status(400).json({ message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, {
      expiresIn: '7d',
    });

    res.cookie('token', token, {
  httpOnly: true,          // Prevents JavaScript access
  secure: process.env.NODE_ENV === 'production', // Send cookie only over HTTPS in prod
  sameSite: 'Strict',      // Prevents CSRF
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
});

// Optional: also send user info in response
res.json({
  message: 'Login successful',
  user: { 
    id: user._id, 
    name: user.name, 
    email: user.email,
    phone: user.phone,
    role: user.role,
    profilePic: user.profilePic,
    totalRides: user.totalRides,
    averageRating: user.averageRating
  },
});
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Register Driver
export const registerDriver = async (req, res) => {
  try {
    const { name, email, phone, password, licenseNumber } = req.body;
    let profilePic = '';

    // Validation
    if (!name || !email || !phone || !password || !licenseNumber) {
      return res.status(400).json({ 
        message: 'All fields including license number are required' 
      });
    }

    if(req.file){
        const file = req.file;
        const fileUri = getDataUri(file);

        const cloudResponse= await cloudinary.uploader.upload(fileUri.content);
        profilePic = cloudResponse.secure_url;
    }

    const existingUser = await User.findOne({ 
      $or: [{ email }, { phone }] 
    });
    if (existingUser)
      return res.status(400).json({ message: 'User already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      phone,
      password: hashedPassword,
      role: 'rider',
      licenseNumber,
      profilePic,
      isVerified: false // Drivers need verification
    });

    await user.save();

    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, {
      expiresIn: '7d',
    });

    res.status(201).json({
      message: 'Driver registered successfully! You can start creating rides.',
      token,
      user: { 
        id: user._id, 
        name: user.name, 
        email: user.email,
        phone: user.phone,
        role: user.role,
        licenseNumber: user.licenseNumber,
        profilePic: user.profilePic,
        isVerified: user.isVerified
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Login Driver
export const loginDriver = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ 
      email, 
      role: { $in: ['rider', 'both'] } 
    });
    if (!user)
      return res.status(400).json({ message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, {
      expiresIn: '7d',
    });

    res.json({
      message: 'Driver login successful',
      token,
      user: { 
        id: user._id, 
        name: user.name, 
        email: user.email,
        phone: user.phone,
        role: user.role,
        licenseNumber: user.licenseNumber,
        profilePic: user.profilePic,
        isVerified: user.isVerified,
        totalRides: user.totalRides,
        averageRating: user.averageRating
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Switch Role (Optional feature)
export const switchRole = async (req, res) => {
  try {
    const { newRole, licenseNumber } = req.body;
    const userId = req.user.id; // From auth middleware

    if (!['sender', 'rider', 'both'].includes(newRole)) {
      return res.status(400).json({ message: 'Invalid role' });
    }

    // If switching to rider, require license number
    if ((newRole === 'rider' || newRole === 'both') && !licenseNumber) {
      return res.status(400).json({ 
        message: 'License number required to become a driver' 
      });
    }

    const updateData = { role: newRole };
    if (licenseNumber) {
      updateData.licenseNumber = licenseNumber;
    }

    const user = await User.findByIdAndUpdate(
      userId,
      updateData,
      { new: true }
    ).select('-password');

    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, {
      expiresIn: '7d',
    });

    res.json({
      message: `Role updated to ${newRole} successfully`,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        licenseNumber: user.licenseNumber,
        profilePic: user.profilePic,
        isVerified: user.isVerified
      }
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Profile
export const getProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    
    const user = await User.findById(userId).select('-password');
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        licenseNumber: user.licenseNumber,
        profilePic: user.profilePic,
        isVerified: user.isVerified,
        totalRides: user.totalRides,
        averageRating: user.averageRating,
        createdAt: user.createdAt
      }
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Profile
export const updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, phone } = req.body;
    
    let profilePic = '';
    if(req.file){
        const file = req.file;
        const fileUri = getDataUri(file);
        const cloudResponse= await cloudinary.uploader.upload(fileUri.content);
        profilePic = cloudResponse.secure_url;
    }

    const updateData = {};
    if (name) updateData.name = name;
    if (phone) updateData.phone = phone;
    if (profilePic) updateData.profilePic = profilePic;

    const user = await User.findByIdAndUpdate(
      userId,
      updateData,
      { new: true }
    ).select('-password');

    res.json({
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        profilePic: user.profilePic,
        isVerified: user.isVerified
      }
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const logoutUser = (req, res) => {
  try {
    res.clearCookie('token', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production', // only use secure cookies in production
      sameSite: 'Lax', // or 'Strict' for stricter CSRF protection
    });

    res.status(200).json({ message: 'Logged out successfully' });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({ message: 'Logout failed' });
  }
};