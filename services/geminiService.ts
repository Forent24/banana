import { GoogleGenAI, Modality } from "@google/genai";
import type { ImageFile } from '../types';

if (!process.env.API_KEY) {
  throw new Error("La variable d'environnement API_KEY n'est pas définie");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateEditedImage = async (
  productImage: ImageFile,
  prompt: string,
  styleImage: ImageFile | null
): Promise<string> => {
  try {
    const parts: any[] = [
      {
        inlineData: {
          data: productImage.base64,
          mimeType: productImage.mimeType,
        },
      },
      { text: prompt },
    ];

    if (styleImage) {
      parts.push({
        inlineData: {
          data: styleImage.base64,
          mimeType: styleImage.mimeType,
        },
      });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image-preview',
      contents: { parts },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        const base64ImageBytes: string = part.inlineData.data;
        const mimeType = part.inlineData.mimeType;
        return `data:${mimeType};base64,${base64ImageBytes}`;
      }
    }
    
    throw new Error("Aucune image n'a été générée par l'API.");

  } catch (error) {
    console.error("Erreur lors de la génération de l'image avec l'API Gemini :", error);
    if (error instanceof Error) {
      throw new Error(`Erreur API : ${error.message}`);
    }
    throw new Error("Une erreur inconnue est survenue lors de la génération de l'image.");
  }
};