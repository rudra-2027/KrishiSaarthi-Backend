import express from "express";
import { loginUser, signupUser } from "../controllers/authController.js";

const router = express.Router();

// Signup new user
router.post("/signup", signupUser);

// Login existing user
router.post("/login", loginUser);

export default router;
