import express from "express";
import { AuthController } from "../controllers/auth-controller.js";
const router = express.Router();
const ctrl = new AuthController();

router.post("/signup", (req, res) => ctrl.signup(req, res));
router.post("/login", (req, res) => ctrl.login(req, res));

export default router;
