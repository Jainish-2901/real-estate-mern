import mongoose from 'mongoose';

const bookingSchema = mongoose.Schema({
  property: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'Property',
  },
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  bookingDate: { type: Date, required: true },
  message: { type: String },
}, { timestamps: true });

const Booking = mongoose.model('Booking', bookingSchema);
export default Booking;