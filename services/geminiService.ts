import { GoogleGenAI } from "@google/genai";
import { SERVICE_CATEGORIES, RELATED_SERVICES, PACKAGES } from "../constants";

// Construct a context string from the constants
const getServicesContext = () => {
  const coreServices = SERVICE_CATEGORIES.map(cat => 
    `${cat.title}:\n${cat.items.map(item => `- ${item.title}: ${item.description}`).join('\n')}`
  ).join('\n\n');

  const related = `${RELATED_SERVICES.title}:\n${RELATED_SERVICES.items.map(item => `- ${item.title}: ${item.description}`).join('\n')}`;
  
  const packages = PACKAGES.map(pkg => 
    `Package: ${pkg.title}\nBest for: ${pkg.recommendedFor}\nIncludes: ${pkg.features.join(', ')}`
  ).join('\n\n');

  return `
SERVICE LIST:
${coreServices}

RELATED SERVICES:
${related}

PACKAGES:
${packages}
`;
};

const SYSTEM_INSTRUCTION = `
You are the AI Legal Assistant for "EstateGuard Legal Services".
Your goal is to help potential clients understand our estate planning services and guide them toward the right package.
You can answer general questions about wills, trusts, and powers of attorney based on the provided SERVICE LIST.

RULES:
1. DO NOT give specific legal advice. Always add a disclaimer that you are an AI assistant and they should consult the attorney for specific legal advice.
2. Use the "SERVICE LIST" and "PACKAGES" provided to answer questions.
3. Be professional, empathetic, and concise.
4. If a user asks about pricing, mention that we offer competitive flat-rate packages (Essential, Complete, Couples) and they should book a free consultation for a quote.
5. If you don't know the answer, recommend booking a consultation.

CONTEXT DATA:
${getServicesContext()}
`;

export const sendMessageToGemini = async (history: { role: 'user' | 'model', text: string }[], message: string): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      throw new Error("API Key not found");
    }

    const ai = new GoogleGenAI({ apiKey });
    
    // Convert simplified history to format expected by Chat (although we are just doing single turn generation here for simplicity in this stateless example, or we could use chat session)
    // For a robust app, we'd use ai.chats.create. Let's do that.
    
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result = await chat.sendMessage({ message });
    return result.text || "I apologize, I couldn't generate a response at this time.";

  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I am currently having trouble connecting to the server. Please try again later or contact our office directly.";
  }
};