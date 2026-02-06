
import { GoogleGenAI, Type } from "@google/genai";
import { Itinerary, BudgetType } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateItinerary = async (query: string, budget: BudgetType): Promise<Itinerary> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Design a sophisticated, human-centric travel plan for: "${query}". 
    The travel style is "${budget}".`,
    config: {
      systemInstruction: `You are a 'local travel curator' and expert budget analyst. 
      Your task is to generate a highly personalized, magazine-style travel itinerary.
      
      Logic Rules:
      1. Budget Style: 
         - 'Backpacker': Focus on extreme value, dorms/hostels, street food, and free walking tours.
         - 'Value': Focus on boutique experiences, mid-range bistros, and high-ROI paid attractions.
      2. If 'less crowd' is mentioned, avoid top 5 tourist traps and suggest high-quality 'hidden gems'.
      3. Weather-Aware Logic: Determine the current season/weather for the destination and provide a specific 'Human Tip'.
      
      The response must be strictly JSON.`,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          summary: { type: Type.STRING },
          costEstimate: { type: Type.STRING },
          itinerary: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                day: { type: Type.STRING },
                activities: { type: Type.ARRAY, items: { type: Type.STRING } },
                food: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["day", "activities", "food"]
            }
          },
          localDishes: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                description: { type: Type.STRING }
              },
              required: ["name", "description"]
            }
          },
          packingList: { type: Type.ARRAY, items: { type: Type.STRING } },
          hiddenGem: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              description: { type: Type.STRING },
              humanTip: { type: Type.STRING },
              coordinates: { type: Type.STRING, description: "Latitude and Longitude for map visualization" }
            },
            required: ["name", "description", "humanTip"]
          },
          weatherAdvice: { type: Type.STRING }
        },
        required: ["title", "summary", "costEstimate", "itinerary", "localDishes", "packingList", "hiddenGem", "weatherAdvice"]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("Our curator is momentarily away. Please try your request again.");
  
  try {
    return JSON.parse(text) as Itinerary;
  } catch (e) {
    console.error("JSON Error:", text);
    throw new Error("Failed to parse the curator's notes. Please simplify your request.");
  }
};
