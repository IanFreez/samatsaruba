import { Router } from "express";
import { createTu } from "../controllers/tuController.js";

const router = Router();

router.post("/add", createTu);

export default router;
