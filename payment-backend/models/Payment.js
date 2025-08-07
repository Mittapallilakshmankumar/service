const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  razorpayPaymentId: String,
  razorpayOrderId: String,
  razorpaySignature: String,
  amount: Number,
  currency: String,
  status: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Payment', paymentSchema);
