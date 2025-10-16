import Claim from '../models/Claim.js';

export async function getAllClaims(req, res, next) {
  try {
    const { status } = req.query;
    const filter = {};
    if (status) filter.status = status;
    const claims = await Claim.find(filter).sort({ timestamp: -1 }).lean();
    res.json(claims);
  } catch (err) {
    next(err);
  }
}

export async function createClaim(req, res, next) {
  try {
    const { text, timestamp, clusterId, status, sources } = req.body;
    const claim = await Claim.create({
      text,
      timestamp: timestamp ? new Date(timestamp) : new Date(),
      clusterId: clusterId || null,
      status: status || 'Unverified',
      sources: sources || []
    });
    res.status(201).json(claim);
  } catch (err) {
    next(err);
  }
}
