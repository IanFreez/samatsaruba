import { Router } from 'express';
import { getAllMapel } from '../controllers/mapelController.js';

const router = Router();

router.get("/", getAllMapel);

export default router;