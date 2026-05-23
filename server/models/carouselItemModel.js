import mongoose from 'mongoose';

const carouselItemSchema = mongoose.Schema({
  // title and caption are now removed
  mediaUrl: { type: String, required: true },
  // mediaType is no longer needed, but can be kept if you might add videos back later
  mediaType: {
    type: String,
    required: true,
    default: 'image',
  },
  isActive: { type: Boolean, required: true, default: true },
  sortOrder: { type: Number, default: 0 },
}, { timestamps: true });

const CarouselItem = mongoose.model('CarouselItem', carouselItemSchema);
export default CarouselItem;