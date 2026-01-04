
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const getBase64Data = (base64String: string): { mimeType: string; data: string } => {
    const match = base64String.match(/^data:(image\/\w+);base64,(.*)$/);
    if (!match || match.length !== 3) {
      throw new Error("Invalid base64 string format for image.");
    }
    return { mimeType: match[1], data: match[2] };
};

export const generatePromptFromImage = async (base64Image: string): Promise<string> => {
    try {
        const { mimeType, data } = getBase64Data(base64Image);

        const imagePart = {
            inlineData: {
                mimeType,
                data,
            },
        };
        const textPart = {
            text: "Analyze this image and create a detailed, descriptive prompt that could be used to generate a similar image with an AI image generator. Describe the subject, setting, style, lighting, and composition.",
        };

        const response: GenerateContentResponse = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: { parts: [imagePart, textPart] },
        });
        
        const text = response.text;
        if (!text) {
            throw new Error("Failed to generate prompt. The API returned no text.");
        }
        return text.trim();
    } catch (error) {
        console.error("Error generating prompt from image:", error);
        throw new Error("Could not generate a prompt from the image. Please try again.");
    }
};

export const generateImageFromPrompt = async (prompt: string): Promise<string> => {
    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [{ text: prompt }],
            },
            config: {
                imageConfig: {
                    aspectRatio: "1:1"
                }
            }
        });

        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                return part.inlineData.data;
            }
        }
        throw new Error("API response did not contain image data.");

    } catch (error) {
        console.error("Error generating image from prompt:", error);
        throw new Error("Could not generate an image from the prompt. Please try again.");
    }
};
