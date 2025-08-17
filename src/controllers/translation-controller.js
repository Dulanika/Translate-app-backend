import { TranslationService } from "../services/translationService.js";
const translationService = new TranslationService();

export class TranslationController {
  async translate(req, res) {
    try {
      const userId = req.user.userId; 
      const { text, targetLang } = req.body;
      const result = await translationService.translate({ userId, text, targetLang });
      res.json({ success: true, translated: result.translatedText, record: result.record });
    } catch (err) {
      res.status(400).json({ success: false, message: err.message });
    }
  }

  async history(req, res) {
    try {
      const userId = req.user.userId;
      const list = await translationService.history(userId);
      res.json({ success: true, list });
    } catch (err) {
      res.status(400).json({ success: false, message: err.message });
    }
  }
}
