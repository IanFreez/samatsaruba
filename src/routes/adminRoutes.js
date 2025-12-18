import { Router } from "express";
import { uploadCsv } from '../middleware/uploadMiddleware.js';
import { createAdmin , exportTableCsv, importCsvGeneric } from "../controllers/adminController.js";

const router = Router();

router.post("/add", createAdmin);
router.get('/export/:table', exportTableCsv);
router.post('/import/:table', uploadCsv, importCsvGeneric);

export default router;
