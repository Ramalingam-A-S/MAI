'use client';

import React, { useEffect, useState } from 'react';
import { SyncManager, QueueItem } from '@/lib/syncManager';
import { Wifi, WifiOff, RefreshCw, MessageSquare, Database } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function OfflineQueue() {
    const [queue, setQueue] = useState<QueueItem[]>([]);
    const [isOnline, setIsOnline] = useState(true);
    const [isSyncing, setIsSyncing] = useState(false);

    const loadQueue = async () => {
        const items = await SyncManager.getQueue();
        setQueue(items);
    };

    useEffect(() => {
        loadQueue();

        // Network status listeners
        const handleOnline = () => setIsOnline(true);
        const handleOffline = () => setIsOnline(false);

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        // Initial check
        setIsOnline(navigator.onLine);

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);

    const handleSync = async () => {
        if (!isOnline) return;
        setIsSyncing(true);
        try {
            await SyncManager.syncItems(queue);
            await loadQueue();
        } catch (e) {
            console.error("Sync failed", e);
        } finally {
            setIsSyncing(false);
        }
    };

    if (queue.length === 0 && isOnline) return null; // Hide if nothing to sync and online

    return (
        <Card className="border-l-4 border-l-yellow-500">
            <div className="flex justify-between items-center mb-3">
                <h3 className="font-semibold flex items-center gap-2">
                    {isOnline ? <Wifi size={20} className="text-green-500" /> : <WifiOff size={20} className="text-red-500" />}
                    {isOnline ? 'Online' : 'Offline Mode'}
                </h3>
                <span className="text-xs font-mono bg-gray-800 px-2 py-1 rounded text-gray-400">
                    {queue.length} Pending
                </span>
            </div>

            <div className="space-y-2 mb-4 max-h-[150px] overflow-y-auto custom-scrollbar">
                {queue.map(item => (
                    <div key={item.id} className="text-sm p-2 bg-gray-800/50 rounded flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            {item.type === 'SMS_INBOUND' ? <MessageSquare size={14} className="text-blue-400" /> : <Database size={14} className="text-purple-400" />}
                            <span className="text-gray-300">
                                {item.type === 'SMS_INBOUND' ? 'SMS Data Entry' : 'Outbound Alert'}
                            </span>
                        </div>
                        <span className="text-xs text-gray-500">
                            {new Date(item.timestamp).toLocaleTimeString()}
                        </span>
                    </div>
                ))}
                {queue.length === 0 && (
                    <div className="text-xs text-gray-500 italic text-center py-2">Queue is empty</div>
                )}
            </div>

            <Button
                variant={isOnline && queue.length > 0 ? 'primary' : 'secondary'}
                onClick={handleSync}
                disabled={!isOnline || queue.length === 0 || isSyncing}
                className="w-full flex justify-center items-center gap-2"
            >
                <RefreshCw size={16} className={isSyncing ? 'animate-spin' : ''} />
                {isSyncing ? 'Syncing...' : 'Sync Now'}
            </Button>
        </Card>
    );
}
