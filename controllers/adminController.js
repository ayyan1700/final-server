const User = require("../models/User");
const Subscription = require("../models/Subscription");
const SystemLog = require("../models/SystemLog");

// Manage Doctors & Reception
exports.getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find({ role: { $in: ["DOCTOR", "RECEPTION"] } }).select("-password");
    res.json(users);
  } catch (error) {
    next(error);
  }
};

exports.updateUserStatus = async (req, res, next) => {
  try {
    const { userId, isActive } = req.body;
    const user = await User.findByIdAndUpdate(userId, { isActive }, { new: true }).select("-password");
    res.json(user);
  } catch (error) {
    next(error);
  }
};

// Subscription Plans
exports.getAllSubscriptions = async (req, res, next) => {
  try {
    const plans = await Subscription.find();
    res.json(plans);
  } catch (error) {
    next(error);
  }
};

exports.createSubscription = async (req, res, next) => {
  try {
    const plan = await Subscription.create(req.body);
    res.status(201).json(plan);
  } catch (error) {
    next(error);
  }
};

// Monitor System Usage
exports.getSystemLogs = async (req, res, next) => {
  try {
    const logs = await SystemLog.find().populate("user", "name email role").sort({ createdAt: -1 });
    res.json(logs);
  } catch (error) {
    next(error);
  }
};