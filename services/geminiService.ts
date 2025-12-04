import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey });

export const askTheMagicBook = async (question: string): Promise<string> => {
  if (!apiKey) {
    return "Maaf, kunci ajaib (API Key) belum terpasang.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: question,
      config: {
        systemInstruction: "Kamu adalah 'Buku Ajaib' yang bijaksana dan inspiratif untuk siswa. Jawablah pertanyaan dengan bahasa Indonesia yang ramah, memotivasi, mudah dimengerti anak sekolah, dan edukatif. Jangan terlalu panjang, tapi padat akan ilmu. Akhiri dengan kata-kata penyemangat.",
        temperature: 0.7,
      },
    });

    return response.text || "Buku ajaib sedang berpikir keras... Coba tanya lagi nanti.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Maaf, kabut tebal menghalangi pandangan buku ajaib. Coba lagi nanti.";
  }
};