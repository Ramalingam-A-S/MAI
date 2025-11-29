import Stock from '@/lib/models/Stock';
import Alert from '@/lib/models/Alert';
// import { Queue } from 'bullmq'; // Commented out to avoid runtime error if redis missing
// const checkQueue = new Queue('stock-check', { connection: ... });

// Inline version for demo/serverless environment
export async function checkStockLevel({ hospital_id, sku }: { hospital_id: string, sku: string }) {
    try {
        const stock = await Stock.findOne({ hospital_id, sku });
        if (!stock) return;

        let alertLevel = null;
        let message = '';

        if (stock.quantity <= stock.critical_threshold) {
            alertLevel = 'critical';
            message = `${stock.name} critically low: ${stock.quantity} ${stock.unit}`;
        } else if (stock.quantity <= stock.min_threshold) {
            alertLevel = 'warning';
            message = `${stock.name} low: ${stock.quantity} ${stock.unit}`;
        }

        if (alertLevel) {
            // Check if unhandled alert already exists
            const existing = await Alert.findOne({
                hospital_id,
                sku,
                level: alertLevel,
                handled: false
            });

            if (!existing) {
                await Alert.create({
                    hospital_id,
                    sku,
                    level: alertLevel,
                    message,
                    meta: {
                        current_quantity: stock.quantity,
                        threshold: alertLevel === 'critical' ? stock.critical_threshold : stock.min_threshold
                    }
                });
                console.log(`[Worker] Alert created: ${message}`);

                // Mock Notification
                if (alertLevel === 'critical') {
                    console.log(`[Notification] SENDING URGENT SMS to ${stock.preferred_supplier?.contact || 'Admin'}`);
                }
            }
        }
    } catch (e) {
        console.error('[Worker] Error checking stock:', e);
    }
}
