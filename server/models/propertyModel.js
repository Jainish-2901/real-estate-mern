import mongoose from 'mongoose';

const unitSchema = new mongoose.Schema({
  unitType: { type: String, required: true, trim: true },
  price: { type: Number, required: true },
  area: { type: Number, required: true },
  bedrooms: { type: Number, required: true },
  bathrooms: { type: Number, required: true },
  floorPlanImage: { type: String },
  isAvailable: { type: Boolean, default: true },
});

const propertySchema = mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  status: { 
    type: String, 
    enum: ['For Sale', 'For Rent', 'Sold', 'Rented'], 
    default: 'For Sale',
  },
  units: [unitSchema],
  images: [{ type: String }], // Main images for the property/unit
  projectGalleryImages: [{ type: String }], // Separate gallery for the whole project
  videoUrl: { type: String },
  videoUrl: { type: String }, // For UPLOADED video files
  youtubeUrl: { type: String }, // For YouTube links
  
  // --- ADDED BROCHURE FIELD ---
  brochureUrl: { type: String },

  yearBuilt: { type: Number },
  possessionDate: { type: Date },
  amenities: [{ type: String }],

  locationDetails: {
      address: { type: String },
      city: { type: String },
      state: { type: String },
      zipCode: { type: String },
      googleMapSrc: { type: String },
      coordinates: { lat: { type: Number }, lng: { type: Number } }
  },
  
  // --- ADDED PROJECT NAME FIELD ---
  projectName: { type: String, trim: true },

  agent: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  isFeatured: { type: Boolean, default: false },
  isNewListing: { type: Boolean, default: false },

  // --- REVIEW FIELDS ARE ALREADY HERE (from the last step) ---
  reviews: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Review' }],
  rating: { type: Number, default: 0 },
  numReviews: { type: Number, default: 0 },

}, { timestamps: true });

const Property = mongoose.model('Property', propertySchema);
export default Property;