import express from "express";
import { signup, signin, forgotPassword, resetPassword, generateOtp, checkmail } from "../controllers/authController.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/signin", signin);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);
router.post("/generate-otp", generateOtp);
router.post("/checkmail", checkmail);

export default router;
