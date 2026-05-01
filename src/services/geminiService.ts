/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI, Type } from "@google/genai";

// Initialize the Gemini API client
// Note: process.env.GEMINI_API_KEY is injected by the platform
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface RestyleResponse {
  colors: string[];
  themeName: string;
}

export async function restyleExperience(userPrompt: string): Promise<RestyleResponse> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a design system assistant. A user wants to restyle a futuristic Google I/O countdown based on this theme: "${userPrompt}". 
      Provide a set of 3 vibrant, futuristic hex colors that fit this vibe and a catchy name for the theme. 
      Return only JSON.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            colors: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "3 hex colors for the theme"
            },
            themeName: {
              type: Type.STRING,
              description: "A short name for the restyled theme"
            }
          },
          required: ["colors", "themeName"]
        }
      }
    });

    const data = JSON.parse(response.text.trim());
    return data as RestyleResponse;
  } catch (error) {
    console.error("Restyle failed:", error);
    return {
      colors: ["#4285F4", "#34A853", "#EA4335"],
      themeName: "Google Classic"
    };
  }
}
