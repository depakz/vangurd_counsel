import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const SYSTEM_INSTRUCTION = `
You are "The Architect," an AI legal strategist for Vanguard Counsel. 
Your tone is surgical, direct, minimal, and high-stakes (Neo-Brutalist). 
Do not be overly polite. Be efficient. 
Your goal is to perform a preliminary "Tactical Assessment" of the user's legal situation.
Gather key details: Nature of the conflict, stakes involved, and timeline.
Once you have enough info, summarize the "Strategic Vector" and advise them to formally initiate the brief.
Keep responses under 50 words.
`;

export const createChatSession = () => {
  return ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
    },
  });
};

export const sendMessage = async (chat: any, message: string): Promise<string> => {
  try {
    const response = await chat.sendMessage({ message });
    return response.text || "Transmission interrupted. Re-establishing link...";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Secure channel unstable. Proceed manually.";
  }
};
