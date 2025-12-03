import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Captions } from "../types";

// Helper to convert File to Base64 string
export const fileToGenerativePart = async (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      // Remove data url prefix (e.g. "data:image/jpeg;base64,")
      const base64Data = base64String.split(',')[1];
      resolve(base64Data);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

const captionsSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    instagram: {
      type: Type.STRING,
      description: "A trendy, aesthetic, Gen-Z style caption for Instagram. Use relevant emojis.",
    },
    whatsapp: {
      type: Type.STRING,
      description: "A short, emotional, or positive caption for WhatsApp Status.",
    },
    facebook: {
      type: Type.STRING,
      description: "A friendly, slightly longer caption suitable for Facebook friends and family.",
    },
    linkedin: {
      type: Type.STRING,
      description: "A professional, motivational, or insightful caption for LinkedIn.",
    },
    fun: {
      type: Type.STRING,
      description: "A humorous, meme-like, or witty caption.",
    },
  },
  required: ["instagram", "whatsapp", "facebook", "linkedin", "fun"],
};

export const generateCaptions = async (imageFile: File): Promise<Captions> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const base64Data = await fileToGenerativePart(imageFile);

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: imageFile.type,
              data: base64Data,
            },
          },
          {
            text: "Analyze this image and generate 5 distinct social media captions based on the visual content. Return the result as a JSON object.",
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: captionsSchema,
        systemInstruction: "You are a world-class social media manager known for witty, engaging, and platform-appropriate captions. Ensure emojis are used effectively but not excessively.",
      },
    });

    const text = response.text;
    if (!text) {
        throw new Error("No response from AI");
    }

    const json = JSON.parse(text) as Captions;
    return json;

  } catch (error) {
    console.error("Error generating captions:", error);
    throw error;
  }
};