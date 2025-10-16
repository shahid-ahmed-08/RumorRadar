import mongoose from 'mongoose';

const ClaimSchema = new mongoose.Schema(
  {
    text: { type: String, required: true, index: true },
    timestamp: { type: Date, required: true, index: true },
    clusterId: { type: String, default: null, index: true },
    status: { type: String, enum: ['True', 'False', 'Mixed', 'Unverified'], default: 'Unverified', index: true },
    sources: { type: [String], default: [] }
  },
  { timestamps: true }
);

export default mongoose.model('Claim', ClaimSchema);
