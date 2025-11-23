import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
// Note: In a real production app, you should handle the missing API key gracefully 
// or proxy requests through a backend. For this demo, we assume the environment is set up.

const ai = new GoogleGenAI({ apiKey });

export const generateListingDescription = async (title: string, category: string, features: string): Promise<string> => {
  if (!apiKey) {
    console.warn("API Key is missing. Returning mock description.");
    return "Deskripsyon otomatik pa disponib san kle API.";
  }

  try {
    const model = 'gemini-2.5-flash';
    const prompt = `
      Ou se yon ekspè nan maketing pou yon sit vann ak achte an Ayiti (Marketplace).
      Ekri yon deskripsyon ki atire moun, ki kout epi ki vann (anviwon 50-80 mo) pou yon atik.
      
      Tit: ${title}
      Kategori: ${category}
      Karakteristik kle: ${features}
      
      Reponn sèlman ak tèks deskripsyon an an Kreyòl Ayisyen.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    return response.text.trim();
  } catch (error) {
    console.error("Error generating description:", error);
    return "Gen yon erè ki pase pandan nou t ap eseye fè deskripsyon an.";
  }
};