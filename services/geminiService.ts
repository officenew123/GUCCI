import { GoogleGenAI, Type, Schema } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateParticipantList = async (topic: string): Promise<string[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Buatkan daftar 20 nama atau item untuk lucky draw yang berkaitan dengan topik: "${topic}". Berikan nama-nama yang kreatif dan menarik.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.STRING
          }
        } as Schema
      }
    });

    if (response.text) {
      return JSON.parse(response.text);
    }
    return [];
  } catch (error) {
    console.error("Error generating list:", error);
    throw error;
  }
};

export const generateWinnerMessage = async (winnerName: string, topic: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Seseorang bernama "${winnerName}" baru saja memenangkan undian lucky draw (topik: ${topic || 'Umum'}). 
      Berikan ucapan selamat yang pendek, lucu, dan antusias (maksimal 1-2 kalimat). 
      Gunakan Bahasa Indonesia yang gaul dan seru.`,
      config: {
        temperature: 0.9,
      }
    });

    return response.text || "Selamat! Kamu menang!";
  } catch (error) {
    console.error("Error generating message:", error);
    return `Selamat kepada ${winnerName}!`;
  }
};