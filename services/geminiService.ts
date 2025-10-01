
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd have better error handling or a check at app startup.
  console.warn("Gemini API key not found. AI features will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const riskFactorsSchema = {
  type: Type.OBJECT,
  properties: {
    risks: {
      type: Type.ARRAY,
      description: "A list of identified potential pregnancy risk factors.",
      items: {
        type: Type.OBJECT,
        properties: {
          id: {
            type: Type.STRING,
            description: "A machine-readable ID for the risk factor (e.g., 'anemia', 'high_bp', 'diabetes').",
          },
          label: {
            type: Type.STRING,
            description: "A human-readable name for the risk factor (e.g., 'Anemia', 'High Blood Pressure').",
          },
          isPresent: {
            type: Type.BOOLEAN,
            description: "True if the notes suggest this risk is present.",
          },
          reasoning: {
            type: Type.STRING,
            description: "A brief quote or explanation from the notes justifying the conclusion.",
          },
        },
        required: ["id", "label", "isPresent", "reasoning"],
      },
    },
  },
  required: ["risks"],
};


export interface AiRiskFactor {
    id: string;
    label: string;
    isPresent: boolean;
    reasoning: string;
}

export interface AiRiskAnalysisResponse {
    risks: AiRiskFactor[];
}


export const analyzePregnancyRisks = async (notes: string): Promise<AiRiskAnalysisResponse | null> => {
    if (!API_KEY) return null;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Analyze the following health worker's notes about a pregnant woman and identify potential risks. Notes: "${notes}"`,
            config: {
                systemInstruction: "You are a helpful medical assistant for community health workers in India. Your task is to analyze notes and identify potential pregnancy risk factors from the following list: previous C-section, anemia, high blood pressure, diabetes, bleeding, severe headaches, swelling. Respond ONLY with a valid JSON object matching the provided schema.",
                responseMimeType: "application/json",
                responseSchema: riskFactorsSchema,
            }
        });

        // FIX: The response.text already contains the JSON string. No need for trim().
        const parsedJson = JSON.parse(response.text);
        return parsedJson as AiRiskAnalysisResponse;

    } catch (error) {
        console.error("Error analyzing pregnancy risks with Gemini API:", error);
        throw new Error("Failed to get AI analysis. Please check the notes and try again.");
    }
};
