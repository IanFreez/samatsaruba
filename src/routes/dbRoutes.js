import { Router } from "express";
import { testDb } from "../controllers/dbController.js";

const router = Router();

router.get("/test-db", testDb);

export default router;
