import localforage from 'localforage';

export interface QueueItem {
    id: string;
    type: 'SNAPSHOT' | 'ALERT' | 'SMS_INBOUND';
    payload: any;
    timestamp: number;
    status: 'queued' | 'synced' | 'failed';
}

const STORE_NAME = 'mai_offline_queue';

// Initialize localforage
const store = localforage.createInstance({
    name: 'MedCentricAI',
    storeName: STORE_NAME
});

export const SyncManager = {
    async enqueue(type: QueueItem['type'], payload: any) {
        const item: QueueItem = {
            id: crypto.randomUUID(),
            type,
            payload,
            timestamp: Date.now(),
            status: 'queued'
        };
        await store.setItem(item.id, item);
        return item;
    },

    async getQueue(): Promise<QueueItem[]> {
        const items: QueueItem[] = [];
        await store.iterate((value: QueueItem, key, iterationNumber) => {
            if (value.status === 'queued') {
                items.push(value);
            }
        });
        return items.sort((a, b) => b.timestamp - a.timestamp);
    },

    async syncItems(items: QueueItem[]) {
        // Mock sync process
        for (const item of items) {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 500));

            // Update status
            item.status = 'synced';
            await store.setItem(item.id, item);
        }
        return items.length;
    },

    async clearSynced() {
        const keysToRemove: string[] = [];
        await store.iterate((value: QueueItem, key) => {
            if (value.status === 'synced') {
                keysToRemove.push(key);
            }
        });
        for (const key of keysToRemove) {
            await store.removeItem(key);
        }
    }
};
