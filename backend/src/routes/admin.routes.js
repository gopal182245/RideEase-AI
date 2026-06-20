import { Router } from "express";
import { stats, listUsers, deleteUser } from "../controllers/admin.controller.js";
import { authRequired, adminOnly } from "../middleware/auth.js";

const router = Router();
router.get("/stats", authRequired, adminOnly, stats);
router.get("/users", authRequired, adminOnly, listUsers);
router.delete("/users/:id", authRequired, adminOnly, deleteUser);
export default router;
