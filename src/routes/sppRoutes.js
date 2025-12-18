import { Router } from 'express';
import { getSppByBulanTahun, getSppByUnpaid, countSppByUnpaid } from '../controllers/sppController.js';

const router = Router();

router.get("/specific", getSppByBulanTahun);
router.get("/unpaid", getSppByUnpaid);
router.get("/count-unpaid", countSppByUnpaid);

export default router;
