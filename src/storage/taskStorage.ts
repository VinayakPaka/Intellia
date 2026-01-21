import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Task {
    id: string;
    title: string;
    description?: string;
    priority: 'low' | 'medium' | 'high';
    status: 'pending' | 'in_progress' | 'completed';
    dueDate?: string;
    createdAt: string;
    updatedAt: string;
}

const TASKS_KEY = '@intellia_tasks';

export const taskStorage = {
    async getTasks(): Promise<Task[]> {
        try {
            const data = await AsyncStorage.getItem(TASKS_KEY);
            return data ? JSON.parse(data) : [];
        } catch { return []; }
    },

    async addTask(task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<Task> {
        const tasks = await this.getTasks();
        const newTask: Task = {
            ...task,
            id: Date.now().toString(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
        tasks.push(newTask);
        await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
        return newTask;
    },

    async updateTask(id: string, updates: Partial<Task>): Promise<Task | null> {
        const tasks = await this.getTasks();
        const index = tasks.findIndex(t => t.id === id);
        if (index === -1) return null;
        tasks[index] = { ...tasks[index], ...updates, updatedAt: new Date().toISOString() };
        await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
        return tasks[index];
    },

    async deleteTask(id: string): Promise<boolean> {
        const tasks = await this.getTasks();
        const filtered = tasks.filter(t => t.id !== id);
        await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(filtered));
        return true;
    },
};

export default taskStorage;
