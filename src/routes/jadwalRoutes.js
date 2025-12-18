import { Router } from "express";
import { getJadwalByGuru, getJadwalByKelas} from "../controllers/jadwalController.js";

const router = Router();

router.get('/kelas/:kode_kelas', getJadwalByKelas);
router.get('/guru/:id_guru', getJadwalByGuru);

export default router;