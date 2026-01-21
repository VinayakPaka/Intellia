import * as SecureStore from 'expo-secure-store';

export interface VaultItem {
    id: string;
    title: string;
    username?: string;
    password: string;
    url?: string;
    notes?: string;
    category: 'app' | 'website' | 'note' | 'other';
    createdAt: string;
    updatedAt: string;
}

const VAULT_KEY = 'intellia_vault';

export const vaultStorage = {
    async getItems(): Promise<VaultItem[]> {
        try {
            const data = await SecureStore.getItemAsync(VAULT_KEY);
            return data ? JSON.parse(data) : [];
        } catch { return []; }
    },

    async addItem(item: Omit<VaultItem, 'id' | 'createdAt' | 'updatedAt'>): Promise<VaultItem> {
        const items = await this.getItems();
        const newItem: VaultItem = {
            ...item,
            id: Date.now().toString(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
        items.push(newItem);
        await SecureStore.setItemAsync(VAULT_KEY, JSON.stringify(items));
        return newItem;
    },

    async updateItem(id: string, updates: Partial<VaultItem>): Promise<VaultItem | null> {
        const items = await this.getItems();
        const index = items.findIndex(i => i.id === id);
        if (index === -1) return null;
        items[index] = { ...items[index], ...updates, updatedAt: new Date().toISOString() };
        await SecureStore.setItemAsync(VAULT_KEY, JSON.stringify(items));
        return items[index];
    },

    async deleteItem(id: string): Promise<boolean> {
        const items = await this.getItems();
        const filtered = items.filter(i => i.id !== id);
        await SecureStore.setItemAsync(VAULT_KEY, JSON.stringify(filtered));
        return true;
    },
};

export default vaultStorage;
