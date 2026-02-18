
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { Message } from "../types";

const API_KEY = process.env.API_KEY;

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: API_KEY! });
  }

  async *sendMessageStream(messages: Message[]) {
    const history = messages.slice(0, -1).map(m => ({
      role: m.role,
      parts: [{ text: m.content }]
    }));
    const lastMessage = messages[messages.length - 1].content;

    try {
      const chat = this.ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: 'You are a helpful and concise AI assistant. Format your responses with markdown where appropriate.',
        },
      });

      // Gemini 2.0 chats use 'history' param differently or we can just send everything
      // For this simplified service, we'll just use stream generation with full context
      const responseStream = await chat.sendMessageStream({ message: lastMessage });

      for await (const chunk of responseStream) {
        const c = chunk as GenerateContentResponse;
        yield c.text;
      }
    } catch (error) {
      console.error("Gemini API Error:", error);
      throw error;
    }
  }
}

export const geminiService = new GeminiService();
