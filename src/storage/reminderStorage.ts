import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_URL } from '../config/api';

export interface Reminder {
    id: string; // MongoDB _id
    title: string;
    date: string;
    time: string;
    isCompleted: boolean;
    repeat?: 'daily' | 'weekly' | 'monthly';
    createdAt: string;
}

const getAuthHeader = async () => {
    const token = await AsyncStorage.getItem('token');
    return { headers: { Authorization: `Bearer ${token}` } };
};

export const reminderStorage = {
    async getReminders(): Promise<Reminder[]> {
        try {
            const config = await getAuthHeader();
            const response = await axios.get(`${API_URL}/reminders`, config);
            return response.data.map((r: any) => ({ ...r, id: r._id }));
        } catch (error) {
            console.error('Error fetching reminders:', error);
            return [];
        }
    },

    async addReminder(reminder: Omit<Reminder, 'id' | 'createdAt'>): Promise<Reminder> {
        try {
            const config = await getAuthHeader();
            const response = await axios.post(`${API_URL}/reminders`, reminder, config);
            const newReminder = response.data;
            return { ...newReminder, id: newReminder._id };
        } catch (error) {
            console.error('Error adding reminder:', error);
            throw error;
        }
    },

    async updateReminder(id: string, updates: Partial<Reminder>): Promise<Reminder | null> {
        try {
            const config = await getAuthHeader();
            const response = await axios.put(`${API_URL}/reminders/${id}`, updates, config);
            const updatedReminder = response.data;
            return { ...updatedReminder, id: updatedReminder._id };
        } catch (error) {
            console.error('Error updating reminder:', error);
            return null;
        }
    },

    async deleteReminder(id: string): Promise<boolean> {
        try {
            const config = await getAuthHeader();
            await axios.delete(`${API_URL}/reminders/${id}`, config);
            return true;
        } catch (error) {
            console.error('Error deleting reminder:', error);
            return false;
        }
    },
};

export default reminderStorage;
