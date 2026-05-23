import mongoose from 'mongoose';

const reviewSchema = mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    name: { type: String, required: true },
    rating: { type: Number, required: true }, // e.g., 1-5 stars
    comment: { type: String, required: true },
    property: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Property' },
}, { timestamps: true });

const Review = mongoose.model('Review', reviewSchema);
export default Review;