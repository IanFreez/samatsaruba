import { Router } from 'express';
import { countSiswaByGender, getAllSiswa, countSiswaAktif } from '../controllers/siswaController.js';

const router = Router();

router.get("/", getAllSiswa);

router.get("/gender", countSiswaByGender);

router.get("/count-active", countSiswaAktif);

export default router;