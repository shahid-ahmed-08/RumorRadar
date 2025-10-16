import Cluster from '../models/Cluster.js';

export async function getAllClusters(_req, res, next) {
  try {
    const clusters = await Cluster.find({}).sort({ updatedAt: -1 }).lean();
    res.json(clusters);
  } catch (err) {
    next(err);
  }
}

export async function upsertClusters(req, res, next) {
  try {
    const { clusters } = req.body; // [{clusterId, representativeText, status, sources}]
    if (!Array.isArray(clusters)) return res.status(400).json({ error: 'clusters must be an array' });
    const results = [];
    for (const c of clusters) {
      const updated = await Cluster.findOneAndUpdate(
        { clusterId: c.clusterId },
        {
          clusterId: c.clusterId,
          representativeText: c.representativeText,
          status: c.status || 'Unverified',
          verifiedAt: c.verifiedAt || null,
          sources: c.sources || []
        },
        { new: true, upsert: true }
      ).lean();
      results.push(updated);
    }
    res.json(results);
  } catch (err) {
    next(err);
  }
}
