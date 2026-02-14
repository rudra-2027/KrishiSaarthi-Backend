import express from "express";
import dotenv from "dotenv";
import cors from "cors";

// Routes
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import cropDiagnosisRoutes from "./routes/cropDiagnosisRoutes.js";
import adviceRoutes from "./routes/adviceRoutes.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// Routes mapping
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/crop", cropDiagnosisRoutes);
app.use("/api/advice", adviceRoutes);

app.get("/", (req, res) => {
  res.send(" Krishi Sarthi Backend is running!");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(` Server running on port ${PORT}`));
