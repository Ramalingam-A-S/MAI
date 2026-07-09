import { z } from 'zod';

export const StockInput = z.object({
    hospital_id: z.string(),
    sku: z.string(),
    name: z.string(),
    batch_no: z.string().optional(),
    quantity: z.number().int(),
    unit: z.string().optional(),
    min_threshold: z.number().int().optional(),
    critical_threshold: z.number().int().optional(),
    preferred_supplier: z.object({
        id: z.string().optional(),
        name: z.string().optional(),
        contact: z.string().optional()
    }).optional(),
    metadata: z.record(z.string(), z.any()).optional()
});

export const TransactionInput = z.object({
    hospital_id: z.string(),
    sku: z.string(),
    change: z.number().int(),
    reason: z.string(),
    user_id: z.string().optional()
});
