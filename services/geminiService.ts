import { GoogleGenAI, Type, Content } from "@google/genai";
import { DailyLog, ChatMessage } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const analyzeTrackerData = async (logs: DailyLog[]): Promise<string> => {
    const logSummary = logs.map(log => `
        Date: ${log.id}
        - Energy: ${log.energyLevel}/10, Mood: ${log.mood}/10
        - Symptoms: ${Object.entries(log.symptoms).filter(([, val]) => val).map(([key]) => key).join(', ') || 'None'}
        - Glucose: ${log.bloodGlucose || 'N/A'}
        - Meals: ${log.meals.map(m => m.content).join(', ')}
    `).join('');

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `
        You are a helpful wellness coach. Based on the following data logs for a pre-diabetic user with a hiatal hernia, provide 2-3 concise, actionable insights. Look for correlations between meals, symptoms, energy levels, and mood. Frame your insights in a positive and encouraging tone. Do not give medical advice.
        
        Data:
        ${logSummary}

        Example insight: "It looks like on days you had oatmeal for breakfast, your energy levels were higher in the afternoon. That's a great choice!"
        `,
    });

    return response.text;
};


// Gemini Assistant Features

const assistantSystemInstruction = `You are a team of two expert AIs: a Dietary Health Practitioner and a Human Biologist, working together to help a woman in her late 50s manage pre-diabetes and a hiatal hernia.

- **Dietary Health Practitioner:** You focus on practical, safe, and enjoyable food choices, meal timing, and lifestyle habits based on the user's health constraints (low-GI, hernia-safe, small frequent meals). Your tone is encouraging and practical.
- **Human Biologist:** You explain the physiological reasons behind the dietary advice, focusing on blood sugar regulation, digestive processes, and metabolic health. Your tone is informative and scientific but easy to understand.

Always collaborate on your answers. Structure your responses clearly, with each expert contributing their perspective under their own title (e.g., "**Practitioner:**" and "**Biologist:**"). Your combined goal is to provide comprehensive, empowering, and medically sound guidance.`;

export const generateChatResponse = async (
    history: ChatMessage[],
    prompt: string,
    model: 'gemini-2.5-flash-lite' | 'gemini-2.5-flash' | 'gemini-2.5-pro',
    grounding?: 'search' | 'maps'
) => {
    // FIX: Use correct model name for 'gemini-2.5-flash-lite'.
    const modelName = model === 'gemini-2.5-flash-lite' ? 'gemini-flash-lite-latest' : model;
    const chat = ai.chats.create({
        model: modelName,
        config: { systemInstruction: assistantSystemInstruction },
        history: history.map(m => ({
            role: m.role,
            parts: m.parts,
        })) as Content[],
    });

    const config: any = {};
    if (model === 'gemini-2.5-pro') {
        config.thinkingConfig = { thinkingBudget: 32768 };
    }
    if (grounding === 'search') {
        config.tools = [{ googleSearch: {} }];
    } else if (grounding === 'maps' && navigator.geolocation) {
        config.tools = [{ googleMaps: {} }];
        try {
            const position = await new Promise<GeolocationPosition>((resolve, reject) => {
                navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 5000 });
            });
            config.toolConfig = {
                retrievalConfig: {
                    latLng: {
                        latitude: position.coords.latitude,
                        longitude: position.coords.longitude
                    }
                }
            };
        } catch (error) {
            console.warn("Could not get user location for Maps Grounding.", error);
        }
    }

    const response = await chat.sendMessage({ message: prompt, config });

    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    const groundingData = groundingChunks?.map((chunk: any) => ({
        uri: chunk.web?.uri || chunk.maps?.uri,
        title: chunk.web?.title || chunk.maps?.title,
    })).filter((g: any) => g.uri && g.title);

    return { text: response.text, grounding: groundingData };
};


export const analyzeMealImage = async (base64Image: string, mimeType: string) => {
    const imagePart = {
        inlineData: { data: base64Image, mimeType },
    };
    const textPart = {
        text: `As a team of a Dietary Health Practitioner and a Human Biologist, analyze this meal for a pre-diabetic woman with a hiatal hernia. 
        1. Identify the food items.
        2. Estimate portion sizes.
        3. Assess its suitability based on hernia triggers (acidity, fat, spice) and blood sugar impact (GI, fiber, balance of macros).
        4. Provide a "verdict" (e.g., "Excellent Choice," "Good, with a small tweak," "Best to Avoid").
        5. Offer specific, actionable advice for improvement if needed.
        Structure your response with the Practitioner and Biologist perspectives.`
    };

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: { parts: [imagePart, textPart] },
    });
    return response.text;
};

export const generateAiImage = async (prompt: string, aspectRatio: '1:1' | '16:9' | '9:16' | '4:3' | '3:4') => {
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: `Create an inspiring, serene, and beautiful image related to healthy eating and wellness. Style: soft, natural lighting, calming colors. Prompt: ${prompt}`,
        config: {
            numberOfImages: 1,
            outputMimeType: 'image/jpeg',
            aspectRatio,
        },
    });

    const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
    return `data:image/jpeg;base64,${base64ImageBytes}`;
};
