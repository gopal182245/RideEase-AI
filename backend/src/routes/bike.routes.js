import { Router } from "express";
import { listBikes, getBike, createBike, updateBike, deleteBike } from "../controllers/bike.controller.js";
import { authRequired, adminOnly } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";

const router = Router();
router.get("/", listBikes);
router.get("/:id", getBike);
router.post("/", authRequired, adminOnly, upload.single("image"), createBike);
router.patch("/:id", authRequired, adminOnly, upload.single("image"), updateBike);
router.delete("/:id", authRequired, adminOnly, deleteBike);
export default router;
