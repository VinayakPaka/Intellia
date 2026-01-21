import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_URL } from '../config/api';

export interface CalendarEvent {
    id: string; // MongoDB _id
    title: string;
    description?: string;
    date: string;
    startTime: string;
    endTime: string;
    color?: string;
    createdAt: string;
}

const getAuthHeader = async () => {
    const token = await AsyncStorage.getItem('token');
    return { headers: { Authorization: `Bearer ${token}` } };
};

export const eventStorage = {
    async getEvents(): Promise<CalendarEvent[]> {
        try {
            const config = await getAuthHeader();
            const response = await axios.get(`${API_URL}/events`, config);
            return response.data.map((e: any) => ({ ...e, id: e._id }));
        } catch (error) {
            console.error('Error fetching events:', error);
            return [];
        }
    },

    async addEvent(event: Omit<CalendarEvent, 'id' | 'createdAt'>): Promise<CalendarEvent> {
        try {
            const config = await getAuthHeader();
            const response = await axios.post(`${API_URL}/events`, event, config);
            const newEvent = response.data;
            return { ...newEvent, id: newEvent._id };
        } catch (error) {
            console.error('Error adding event:', error);
            throw error;
        }
    },

    async updateEvent(id: string, updates: Partial<CalendarEvent>): Promise<CalendarEvent | null> {
        try {
            const config = await getAuthHeader();
            const response = await axios.put(`${API_URL}/events/${id}`, updates, config);
            const updatedEvent = response.data;
            return { ...updatedEvent, id: updatedEvent._id };
        } catch (error) {
            console.error('Error updating event:', error);
            return null;
        }
    },

    async deleteEvent(id: string): Promise<boolean> {
        try {
            const config = await getAuthHeader();
            await axios.delete(`${API_URL}/events/${id}`, config);
            return true;
        } catch (error) {
            console.error('Error deleting event:', error);
            return false;
        }
    },
};

export default eventStorage;
