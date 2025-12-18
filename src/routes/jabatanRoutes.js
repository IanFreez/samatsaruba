import { Router } from 'express';
import { getAllJabatan } from '../controllers/jabatanController.js';

const router = Router();

router.get("/", getAllJabatan);

export default router;