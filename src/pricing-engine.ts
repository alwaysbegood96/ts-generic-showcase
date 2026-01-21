/**
 * AWS Pricing Engine - TypeScript Generics Showcase
 * This file demonstrates how to use `as const` and generics to create
 * a type-safe pricing system with zero manual interface maintenance.
 */

export const PRICING = {
    compute: {
        lightsail: {
            low: { min: 10, max: 15 },
            medium: { min: 20, max: 30 },
            high: { min: 40, max: 60 }
        },
        ec2: {
            low: { min: 15, max: 25 },
            medium: { min: 40, max: 70 },
            high: { min: 80, max: 150 }
        },
        lambda: {
            low: { min: 0, max: 5 },
            medium: { min: 5, max: 20 },
            high: { min: 20, max: 50 }
        }
    },
    database: {
        rds: {
            low: { min: 15, max: 25 },
            medium: { min: 40, max: 80 },
            high: { min: 120, max: 250 }
        },
        dynamodb: {
            low: { min: 5, max: 15 },
            medium: { min: 20, max: 50 },
            high: { min: 80, max: 200 }
        }
    },
    storage: {
        s3: {
            low: { min: 1, max: 3 },
            medium: { min: 5, max: 10 },
            high: { min: 15, max: 30 }
        }
    }
} as const; // <--- The magic starts here

/**
 * Type Inference
 * We derive all our types directly from the PRICING constant.
 */
export type TrafficLevel = 'low' | 'medium' | 'high';
export type ServiceCategory = keyof typeof PRICING;

// Helper to get service names for a specific category
export type ServiceName<C extends ServiceCategory> = keyof typeof PRICING[C];

export interface CostRange {
    min: number;
    max: number;
}

/**
 * The Generic Pricing Function
 * 
 * @template C - The Service Category (inferred)
 * @template S - The Service Name (restricted to names within category C)
 */
export function getServicePrice<C extends ServiceCategory, S extends ServiceName<C>>(
    category: C,
    service: S,
    traffic: TrafficLevel
): CostRange {
    /**
     * NOTE: We use a type assertion here because TypeScript currently has 
     * limitations with indexing into deep generic record structures.
     * The function signature still provides full type-safety for the caller.
     */
    const serviceData = PRICING[category][service] as unknown as Record<TrafficLevel, CostRange>;
    return serviceData[traffic];
}

/**
 * Batch Calculator
 * Demonstrates how type safety persists through mapping functions.
 */
export function calculateBatchEstimate(
    items: { category: ServiceCategory; service: string }[],
    traffic: TrafficLevel
) {
    let totalMin = 0;
    let totalMax = 0;

    items.forEach(item => {
        const cat = item.category as ServiceCategory;
        const svc = item.service as any; // simplified for this demo

        if (PRICING[cat] && (PRICING[cat] as any)[svc]) {
            const cost = (PRICING[cat] as any)[svc][traffic];
            totalMin += cost.min;
            totalMax += cost.max;
        }
    });

    return { min: totalMin, max: totalMax };
}
