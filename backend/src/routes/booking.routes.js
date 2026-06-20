import { Router } from "express";
import { createBooking, myBookings, cancelBooking, listAllBookings } from "../controllers/booking.controller.js";
import { authRequired, adminOnly } from "../middleware/auth.js";

const router = Router();
router.post("/", authRequired, createBooking);
router.get("/mine", authRequired, myBookings);
router.patch("/:id/cancel", authRequired, cancelBooking);
router.get("/", authRequired, adminOnly, listAllBookings);
export default router;
