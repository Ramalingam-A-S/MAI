import { SyncManager } from './syncManager';

export const SMSHandler = {
    // Format: "HOSPITAL_ID BEDS_FREE OXYGEN_LEVEL"
    // Example: "H123 15 85"
    async parseInboundSMS(text: string, sender: string) {
        const parts = text.trim().split(/\s+/);

        if (parts.length < 3) {
            throw new Error("Invalid SMS format. Expected: ID BEDS OXYGEN");
        }

        const [hospitalId, beds, oxygen] = parts;

        const snapshot = {
            hospital_id: hospitalId,
            beds_free: parseInt(beds),
            oxygen_level: parseInt(oxygen),
            source: 'SMS',
            sender: sender,
            timestamp: new Date().toISOString()
        };

        // Queue this snapshot
        await SyncManager.enqueue('SMS_INBOUND', snapshot);
        return snapshot;
    },

    async sendOutboundAlert(to: string, message: string) {
        // In a real app, this would call Twilio/SNS
        // For offline-first, we queue it

        const alert = {
            to,
            message,
            timestamp: new Date().toISOString()
        };

        await SyncManager.enqueue('ALERT', alert);
        return alert;
    }
};
