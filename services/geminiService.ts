
import { GoogleGenAI, Type, Chat } from "@google/genai";
import { ChatMessage, AspectRatio, Language } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const campaignResponseSchema = {
    type: Type.OBJECT,
    properties: {
        subjects: {
            type: Type.ARRAY,
            items: {
                type: Type.STRING,
            },
            description: '3 creative and engaging subject lines for the email.',
        },
        body: {
            type: Type.STRING,
            description: 'The full body content of the email, formatted with paragraphs.',
        },
        imagePrompt: {
            type: Type.STRING,
            description: 'A concise and descriptive prompt for an AI image generator to create a relevant visual for the email.'
        }
    },
    required: ['subjects', 'body', 'imagePrompt']
};

const campaignPrompts = {
    en: (prompt: string) => `Generate a complete email marketing campaign based on this prompt: "${prompt}". Provide 3 subject lines, the email body, and a prompt for an image generator. The entire response must be in English.`,
    ar: (prompt: string) => `أنشئ حملة تسويق عبر البريد الإلكتروني كاملة بناءً على هذا الوصف: "${prompt}". قدم 3 عناوين للموضوع، ومحتوى البريد الإلكتروني، ووصفًا لإنشاء صورة. يجب أن تكون الإجابة بأكملها باللغة العربية.`
};


export const generateCampaignContent = async (prompt: string, language: Language = 'en'): Promise<{ subjects: string[]; body: string; imagePrompt: string }> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: campaignPrompts[language](prompt),
            config: {
                responseMimeType: "application/json",
                responseSchema: campaignResponseSchema,
            },
        });
        
        const jsonText = response.text.trim();
        return JSON.parse(jsonText);

    } catch (error) {
        console.error("Error generating campaign content:", error);
        throw new Error("Failed to generate campaign content. Please check the console for details.");
    }
};

export const generateImage = async (prompt: string, aspectRatio: AspectRatio = '16:9'): Promise<string> => {
    try {
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: prompt,
            config: {
                numberOfImages: 1,
                aspectRatio: aspectRatio,
            },
        });

        if (response.generatedImages && response.generatedImages.length > 0) {
            const base64ImageBytes = response.generatedImages[0].image.imageBytes;
            return `data:image/png;base64,${base64ImageBytes}`;
        } else {
            throw new Error("No image was generated.");
        }
    } catch (error) {
        console.error("Error generating image:", error);
        throw new Error("Failed to generate image. Please check the console for details.");
    }
};

const systemInstructions = {
    en: 'You are a helpful and friendly marketing assistant chatbot. Provide concise and useful advice.',
    ar: 'أنت مساعد تسويق آلي مفيد وودود. قدم نصائح موجزة ومفيدة باللغة العربية.'
};

export const createChat = (language: Language = 'en'): Chat => {
    return ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
             systemInstruction: systemInstructions[language],
        }
    });
};
