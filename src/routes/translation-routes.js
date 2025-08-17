import express from "express";
import { TranslationController } from "../controllers/translation-controller.js";
import { requireAuth } from "../middleware/auth-middleware.js";
const router = express.Router();
const ctrl = new TranslationController();

router.post("/translate", requireAuth, (req, res) => ctrl.translate(req, res));
router.get("/history", requireAuth, (req, res) => ctrl.history(req, res));

export default router;
