import { AuthService } from "../services/authService.js";
const authService = new AuthService();

export class AuthController {
  async signup(req, res) {
    try {
      const { name, email, password } = req.body;
      const data = await authService.signup({ name, email, password });
      res.json({ success: true, ...data });
    } catch (err) {
      res.status(400).json({ success: false, message: err.message });
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;
      const data = await authService.login({ email, password });
      res.json({ success: true, ...data });
    } catch (err) {
      res.status(400).json({ success: false, message: err.message });
    }
  }
}
