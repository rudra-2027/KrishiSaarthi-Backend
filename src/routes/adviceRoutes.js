import express from "express";
import { getAdvice, fetchAdviceHistory, chatWithAdvice } from "../controllers/adviceController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();


router.post("/get", authMiddleware, getAdvice);


router.post("/chat", authMiddleware, chatWithAdvice);

router.get("/history", authMiddleware, fetchAdviceHistory);

export default router;
