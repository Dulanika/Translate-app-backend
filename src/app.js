import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth-routes.js";
import translationRoutes from "./routes/translation-routes.js";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api", translationRoutes);

app.get("/", (req, res) => res.json({ ok: true }));
export default app;
