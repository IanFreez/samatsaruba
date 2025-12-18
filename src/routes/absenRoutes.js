import { Router } from "express";
import { getAbsenSiswa, saveAbsenSiswa, getAbsenGuruHistory, saveAbsenGuru } from "../controllers/absenController.js";

const router = Router();

router.get("/siswa", getAbsenSiswa);
router.post("/siswa", saveAbsenSiswa);
router.get("/guru", getAbsenGuruHistory);
router.post("/guru", saveAbsenGuru);

export default router;
