import mongoose from 'mongoose';

const ClusterSchema = new mongoose.Schema(
  {
    clusterId: { type: String, required: true, unique: true, index: true },
    representativeText: { type: String, required: true },
    status: { type: String, enum: ['True', 'False', 'Mixed', 'Unverified'], default: 'Unverified', index: true },
    verifiedAt: { type: Date, default: null },
    sources: { type: [String], default: [] }
  },
  { timestamps: true }
);

export default mongoose.model('Cluster', ClusterSchema);
