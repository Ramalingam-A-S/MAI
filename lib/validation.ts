import { z } from 'zod';

export const SnapshotSchema = z.object({
    hospital_id: z.string().min(1),
    beds_total: z.number().min(0),
    beds_free: z.number().min(0),
    oxygen_cylinders: z.number().min(0),
    ventilators: z.number().min(0),
    doctors_on_shift: z.number().min(0),
    nurses_on_shift: z.number().min(0),
    incoming_emergencies: z.number().min(0),
    aqi: z.number().min(0),
    festival: z.boolean().optional().default(false),
    news_summary: z.string().optional(),
});

export type SnapshotInput = z.infer<typeof SnapshotSchema>;
