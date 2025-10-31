import { GoogleGenAI, Type } from "@google/genai";
import { Place, Language } from "../types";
import { getPrompt } from "../translations";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY is not defined in environment variables");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

// Fix: Add latitude and longitude to the response schema to get coordinates from the Gemini API for map display.
const responseSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      name: {
        type: Type.STRING,
        description: "場所や店の名前",
      },
      description: {
        type: Type.STRING,
        description: "その場所の簡単な説明（1-2文程度）",
      },
      feature: {
        type: Type.STRING,
        description: "その場所の最も魅力的な特徴やおすすめポイント",
      },
      latitude: {
        type: Type.NUMBER,
        description: "場所の緯度",
      },
      longitude: {
        type: Type.NUMBER,
        description: "場所の経度",
      },
    },
    required: ["name", "description", "feature", "latitude", "longitude"],
  },
};

export const fetchPlaces = async (region: string, placeType: string, keyword: string, language: Language): Promise<Place[]> => {
  try {
    const prompt = getPrompt(language, region, placeType, keyword);

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.7,
      },
    });

    const responseText = response.text.trim();
    if (!responseText) {
      console.error("Gemini API returned an empty response.");
      return [];
    }
    
    const parsedResponse = JSON.parse(responseText);
    
    if (!Array.isArray(parsedResponse)) {
        console.error("Parsed response is not an array:", parsedResponse);
        throw new Error("APIからのレスポンス形式が不正です。");
    }

    // Validate structure of each item
    // Fix: Update validation to include latitude and longitude properties.
    return parsedResponse.filter(item => 
        typeof item === 'object' && 
        item !== null && 
        'name' in item && 
        'description' in item && 
        'feature' in item &&
        'latitude' in item &&
        'longitude' in item
    );

  } catch (error) {
    console.error("Error fetching places from Gemini API:", error);
    throw new Error("Failed to fetch places from Gemini API.");
  }
};
