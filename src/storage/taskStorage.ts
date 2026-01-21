import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_URL } from '../config/api';

export interface Task {
    id: string; // MongoDB _id
    title: string;
    description?: string;
    priority: 'low' | 'medium' | 'high';
    status: 'pending' | 'in_progress' | 'completed';
    dueDate?: string;
    createdAt: string;
    updatedAt: string;
}

const getAuthHeader = async () => {
    const token = await AsyncStorage.getItem('token');
    return { headers: { Authorization: `Bearer ${token}` } };
};

export const taskStorage = {
    async getTasks(): Promise<Task[]> {
        try {
            const config = await getAuthHeader();
            const response = await axios.get(`${API_URL}/tasks`, config);
            // Map _id to id for frontend compatibility
            return response.data.map((task: any) => ({ ...task, id: task._id }));
        } catch (error) {
            console.error('Error fetching tasks:', error);
            return [];
        }
    },

    async addTask(task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<Task> {
        try {
            const config = await getAuthHeader();
            const response = await axios.post(`${API_URL}/tasks`, task, config);
            const newTask = response.data;
            return { ...newTask, id: newTask._id };
        } catch (error) {
            console.error('Error adding task:', error);
            throw error;
        }
    },

    async updateTask(id: string, updates: Partial<Task>): Promise<Task | null> {
        try {
            const config = await getAuthHeader();
            const response = await axios.put(`${API_URL}/tasks/${id}`, updates, config);
            const updatedTask = response.data;
            return { ...updatedTask, id: updatedTask._id };
        } catch (error) {
            console.error('Error updating task:', error);
            return null;
        }
    },

    async deleteTask(id: string): Promise<boolean> {
        try {
            const config = await getAuthHeader();
            await axios.delete(`${API_URL}/tasks/${id}`, config);
            return true;
        } catch (error) {
            console.error('Error deleting task:', error);
            return false;
        }
    },
};

export default taskStorage;
