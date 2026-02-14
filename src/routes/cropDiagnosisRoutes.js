import express from "express";
import multer from "multer";
import path from "path";
import { diagnoseCrop } from "../controllers/cropDiagnosisController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

// Configure Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname); // get extension (.png/.jpg)
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

// Route
router.post(
  "/crop-diagnosis",
  authMiddleware,
  upload.single("image"),
  diagnoseCrop
);

export default router;
