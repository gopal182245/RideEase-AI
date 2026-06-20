import { Router } from "express";
import { body } from "express-validator";
import { register, login, me, updateProfile } from "../controllers/auth.controller.js";
import { authRequired } from "../middleware/auth.js";

const router = Router();

router.post("/register",
  body("name").trim().isLength({ min: 2 }).withMessage("Name is required"),
  body("email").isEmail().withMessage("Valid email required").normalizeEmail(),
  body("password").isLength({ min: 6 }).withMessage("Password must be 6+ characters"),
  register
);

router.post("/login",
  body("email").isEmail().withMessage("Valid email required").normalizeEmail(),
  body("password").notEmpty().withMessage("Password required"),
  login
);

router.get("/me", authRequired, me);
router.patch("/me", authRequired, updateProfile);

export default router;
