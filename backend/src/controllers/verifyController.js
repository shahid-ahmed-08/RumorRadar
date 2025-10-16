import axios from 'axios';
import Cluster from '../models/Cluster.js';
import Claim from '../models/Claim.js';

const ML_BASE_URL = process.env.ML_SERVICE_URL || 'http://127.0.0.1:8000';

export async function verifyClusters(req, res, next) {
  try {
    const { clusters } = req.body; // allow sending clusters payload or pull from DB
    let payload = clusters;
    if (!payload) {
      const dbClusters = await Cluster.find({}).lean();
      payload = dbClusters.map((c) => ({ clusterId: c.clusterId, text: c.representativeText }));
    }
    const response = await axios.post(`${ML_BASE_URL}/ml/verify`, { clusters: payload });
    const results = response.data?.results || [];

    // Persist results
    const updates = [];
    for (const r of results) {
      const { clusterId, status, sources } = r;
      const updated = await Cluster.findOneAndUpdate(
        { clusterId },
        { status, verifiedAt: new Date(), sources: sources || [] },
        { new: true }
      ).lean();
      updates.push(updated);
      if (updated) {
        await Claim.updateMany({ clusterId }, { $set: { status } });
      }
    }
    res.json({ results: updates });
  } catch (err) {
    next(err);
  }
}
