import localforage from 'localforage';
import { SnapshotInput } from './validation';

const OFFLINE_QUEUE_KEY = 'offline_snapshot_queue';

// Configure localforage
localforage.config({
    name: 'MedCentricAI',
    storeName: 'snapshots',
});

export async function saveSnapshotOffline(data: SnapshotInput) {
    try {
        const queue: SnapshotInput[] = (await localforage.getItem(OFFLINE_QUEUE_KEY)) || [];
        queue.push(data);
        await localforage.setItem(OFFLINE_QUEUE_KEY, queue);
        console.log('Snapshot saved offline. Queue size:', queue.length);
        return true;
    } catch (error) {
        console.error('Failed to save offline:', error);
        return false;
    }
}

export async function syncOfflineSnapshots() {
    if (!navigator.onLine) return;

    try {
        const queue: SnapshotInput[] = (await localforage.getItem(OFFLINE_QUEUE_KEY)) || [];

        if (queue.length === 0) return;

        console.log(`Syncing ${queue.length} offline snapshots...`);

        const remaining: SnapshotInput[] = [];

        for (const snapshot of queue) {
            try {
                const res = await fetch('/api/analyze', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(snapshot),
                });

                if (!res.ok) {
                    throw new Error('API Error');
                }
            } catch (e) {
                console.error('Sync failed for item, keeping in queue', e);
                remaining.push(snapshot);
            }
        }

        await localforage.setItem(OFFLINE_QUEUE_KEY, remaining);
        console.log('Sync complete. Remaining items:', remaining.length);

    } catch (error) {
        console.error('Sync process failed:', error);
    }
}

// Auto-sync when coming online
if (typeof window !== 'undefined') {
    window.addEventListener('online', syncOfflineSnapshots);
}
