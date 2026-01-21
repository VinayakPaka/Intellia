import axios from 'axios';
import { Platform } from 'react-native';

import { API_URL } from '../config/api';

type AIAction = 'rephrase' | 'meaning' | 'translate' | 'simplify';

export const aiService = {
    async processText(text: string, action: AIAction): Promise<string> {
        try {
            console.log(`Sending request to ${API_URL}/ai/process`, { text, action });
            const response = await axios.post(`${API_URL}/ai/process`, {
                text,
                action
            });

            return response.data.result;
        } catch (error: any) {
            console.error('AI Service Error:', error);
            if (error.response) {
                console.error('Data:', error.response.data);
                console.error('Status:', error.response.status);
            } else if (error.request) {
                console.error('No response received:', error.request);
            } else {
                console.error('Error message:', error.message);
            }
            throw new Error('Failed to process text. Is the backend server running?');
        }
    },
};

export default aiService;
