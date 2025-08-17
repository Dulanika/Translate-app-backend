import axios from "axios";
import { TranslationRepository } from "../repositories/translationRepository.js";
const translationRepo = new TranslationRepository();
const OPENAI_KEY = process.env.OPENAI_API_KEY;

export class TranslationService {
  // simple
  async translate({ userId, text, targetLang }) {
    
    if (!text || !targetLang) throw new Error("Missing parameters");

    
    const messages = [
      { role: "system", content: "You are a helpful translator. Only produce the translation text." },
      { role: "user", content: `Translate the following text to ${targetLang}:\n\n${text}` }
    ];

    
    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-3.5-turbo",
        messages,
        max_tokens: 2000,
        temperature: 0.2
      },
      {
        headers: {
          "Authorization": `Bearer ${OPENAI_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

  
    const translatedText = response.data?.choices?.[0]?.message?.content?.trim();
    if (!translatedText) throw new Error("Translation failed");

    // Store in DB
    const record = await translationRepo.create({
      userId,
      sourceText: text,
      translatedText,
      targetLang
    });

    return { translatedText, record };
  }

  async history(userId, limit = 20) {
    return translationRepo.findByUser(userId, limit);
  }
}
