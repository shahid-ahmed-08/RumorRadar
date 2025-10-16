import { Router } from 'express';
import { getAllClusters, upsertClusters } from '../controllers/clusterController.js';

const router = Router();

router.get('/', getAllClusters);
router.post('/', upsertClusters);

export default router;
