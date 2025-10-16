import { Router } from 'express';
import { verifyClusters } from '../controllers/verifyController.js';

const router = Router();

router.post('/', verifyClusters);

export default router;
