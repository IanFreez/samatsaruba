import { Router } from "express";
import { createAccount, getRole, updatePassword, updateRoles, deleteAccount , getAcc} from "../controllers/accController.js";
import { firebaseAuth } from "../middleware/firebaseAuth.js";

const router = Router();

router.get("/role", firebaseAuth, getRole);
router.get("/", firebaseAuth, getAcc);
router.post("/create-account", firebaseAuth, createAccount);
router.put("/reset-pass", firebaseAuth, updatePassword);
router.put("/changerole", firebaseAuth, updateRoles);
router.delete("/delete-account", firebaseAuth, deleteAccount);

export default router;
