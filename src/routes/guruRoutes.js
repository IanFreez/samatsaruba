import { Router } from "express";
import { createGuru, getGuruMapel, setGuruJabatan, getAllGuru, countGuru } from "../controllers/guruController.js";
import { firebaseAuth } from "../middleware/firebaseAuth.js";

const router = Router();
router.get("/mapel", firebaseAuth, getGuruMapel);

router.get("/setJabatan", setGuruJabatan);

router.post("/add", createGuru);

router.get("/", getAllGuru);

router.get("/count", countGuru);

export default router;
