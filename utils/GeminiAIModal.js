import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY);

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
});

export const chatSession = model.startChat({
  generationConfig: {
    temperature: 0.7,
    topP: 1,
    maxOutputTokens: 16384, // Increased to maximum
  },
  history: [],
});
