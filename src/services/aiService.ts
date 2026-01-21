import axios from 'axios';

const GEMINI_API_KEY = 'YOUR_GEMINI_API_KEY'; // Replace with actual API key
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

type AIAction = 'rephrase' | 'meaning' | 'translate' | 'simplify';

const prompts: Record<AIAction, (text: string) => string> = {
    meaning: (text) => `Explain the meaning of the following text in simple, clear terms. Provide context and break down any complex concepts:\n\n"${text}"`,
    rephrase: (text) => `Rephrase the following text in a different way while keeping the same meaning. Make it clear and professional:\n\n"${text}"`,
    translate: (text) => `Translate the following text to English. If it's already in English, translate it to Hindi. Provide the translation only:\n\n"${text}"`,
    simplify: (text) => `Simplify the following text to make it easier to understand. Use simple words and short sentences. Keep the core meaning intact:\n\n"${text}"`,
};

export const aiService = {
    async processText(text: string, action: AIAction): Promise<string> {
        try {
            // If no API key, return mock response for testing
            if (GEMINI_API_KEY === 'YOUR_GEMINI_API_KEY') {
                return this.getMockResponse(text, action);
            }

            const response = await axios.post(
                `${GEMINI_API_URL}?key=${GEMINI_API_KEY}`,
                {
                    contents: [{ parts: [{ text: prompts[action](text) }] }],
                    generationConfig: {
                        temperature: 0.7,
                        maxOutputTokens: 1024,
                    },
                },
                { headers: { 'Content-Type': 'application/json' } }
            );

            const result = response.data?.candidates?.[0]?.content?.parts?.[0]?.text;
            return result || 'No response generated. Please try again.';
        } catch (error: any) {
            console.error('AI Service Error:', error?.response?.data || error.message);
            throw new Error('Failed to process text. Please check your connection and try again.');
        }
    },

    getMockResponse(text: string, action: AIAction): string {
        const responses: Record<AIAction, string> = {
            meaning: `**Meaning:** The text "${text.substring(0, 50)}..." refers to a concept or idea. It essentially means that the content conveys information about a specific topic or subject matter. The key points include understanding the context and the underlying message being communicated.`,
            rephrase: `**Rephrased:** ${text.split(' ').reverse().join(' ').substring(0, 100)}... (This is a mock rephrase. Connect with Gemini API for actual results.)`,
            translate: `**Translation:** This is a demonstration translation. To get actual translations, please configure your Gemini API key in the aiService.ts file.`,
            simplify: `**Simplified:** ${text.substring(0, 50)}... In simple words: The text talks about something. It means a thing. Easy to understand now! (Mock response - connect Gemini API for real results)`,
        };
        return responses[action];
    },
};

export default aiService;
