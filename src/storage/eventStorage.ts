import AsyncStorage from '@react-native-async-storage/async-storage';

export interface CalendarEvent {
    id: string;
    title: string;
    description?: string;
    date: string;
    startTime: string;
    endTime: string;
    color?: string;
    createdAt: string;
}

const EVENTS_KEY = '@intellia_events';

export const eventStorage = {
    async getEvents(): Promise<CalendarEvent[]> {
        try {
            const data = await AsyncStorage.getItem(EVENTS_KEY);
            return data ? JSON.parse(data) : [];
        } catch { return []; }
    },

    async addEvent(event: Omit<CalendarEvent, 'id' | 'createdAt'>): Promise<CalendarEvent> {
        const events = await this.getEvents();
        const newEvent: CalendarEvent = {
            ...event,
            id: Date.now().toString(),
            createdAt: new Date().toISOString(),
        };
        events.push(newEvent);
        await AsyncStorage.setItem(EVENTS_KEY, JSON.stringify(events));
        return newEvent;
    },

    async updateEvent(id: string, updates: Partial<CalendarEvent>): Promise<CalendarEvent | null> {
        const events = await this.getEvents();
        const index = events.findIndex(e => e.id === id);
        if (index === -1) return null;
        events[index] = { ...events[index], ...updates };
        await AsyncStorage.setItem(EVENTS_KEY, JSON.stringify(events));
        return events[index];
    },

    async deleteEvent(id: string): Promise<boolean> {
        const events = await this.getEvents();
        const filtered = events.filter(e => e.id !== id);
        await AsyncStorage.setItem(EVENTS_KEY, JSON.stringify(filtered));
        return true;
    },
};

export default eventStorage;
