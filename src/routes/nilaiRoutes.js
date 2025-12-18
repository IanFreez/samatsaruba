import { Router } from "express";
import { getNilaiBySiswaSemester, getRekapNilaiByKelas, updateNilai, createNilai } from "../controllers/nilaiController.js"

const router = Router();

router.get('/siswa/:nis', getNilaiBySiswaSemester);
router.get('/rekap', getRekapNilaiByKelas);
router.put('/:id_nilai', updateNilai);
router.post('/add', createNilai);

export default router;