import { Router } from 'express';
import { getAllClaims, createClaim } from '../controllers/claimController.js';

const router = Router();

router.get('/', getAllClaims);
router.post('/', createClaim);

export default router;
