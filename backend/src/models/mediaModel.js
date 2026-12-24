const { mongoose } = require('../services/mongodb');

// Images uploaded from the admin. They are stored in MongoDB (not on disk) because the
// API also runs on serverless hosts such as Vercel, where uploaded files would not persist.
const mediaSchema = new mongoose.Schema({
  name: { type: String, trim: true, maxlength: 200 },
  contentType: { type: String, required: true },
  size: { type: Number, required: true },
  data: { type: Buffer, required: true },
}, { timestamps: true, collection: 'media' });

module.exports = mongoose.models.Media || mongoose.model('Media', mediaSchema);
