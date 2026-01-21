import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Reminder {
    id: string;
    title: string;
    date: string;
    time: string;
    isCompleted: boolean;
    repeat?: 'daily' | 'weekly' | 'monthly';
    createdAt: string;
}

const REMINDERS_KEY = '@intellia_reminders';

export const reminderStorage = {
    async getReminders(): Promise<Reminder[]> {
        try {
            const data = await AsyncStorage.getItem(REMINDERS_KEY);
            return data ? JSON.parse(data) : [];
        } catch { return []; }
    },

    async addReminder(reminder: Omit<Reminder, 'id' | 'createdAt'>): Promise<Reminder> {
        const reminders = await this.getReminders();
        const newReminder: Reminder = {
            ...reminder,
            id: Date.now().toString(),
            createdAt: new Date().toISOString(),
        };
        reminders.push(newReminder);
        await AsyncStorage.setItem(REMINDERS_KEY, JSON.stringify(reminders));
        return newReminder;
    },

    async updateReminder(id: string, updates: Partial<Reminder>): Promise<Reminder | null> {
        const reminders = await this.getReminders();
        const index = reminders.findIndex(r => r.id === id);
        if (index === -1) return null;
        reminders[index] = { ...reminders[index], ...updates };
        await AsyncStorage.setItem(REMINDERS_KEY, JSON.stringify(reminders));
        return reminders[index];
    },

    async deleteReminder(id: string): Promise<boolean> {
        const reminders = await this.getReminders();
        const filtered = reminders.filter(r => r.id !== id);
        await AsyncStorage.setItem(REMINDERS_KEY, JSON.stringify(filtered));
        return true;
    },
};

export default reminderStorage;
