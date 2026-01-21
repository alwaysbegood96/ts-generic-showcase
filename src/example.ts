import { getServicePrice, PRICING } from './pricing-engine';

/**
 * DEMO: Type Inference in Action
 * 
 * If you hover over the variables below in an IDE, 
 * you'll see how TypeScript accurately predicts the return types.
 */

// Example 1: Standard usage
// Logic: If you try to pass 's3' to 'compute', TypeScript will throw an error.
const lambdaPrice = getServicePrice('compute', 'lambda', 'medium');
console.log(`Lambda Medium Traffic Cost: $${lambdaPrice.min} - $${lambdaPrice.max}`);

// Example 2: Database pricing
const rdsPrice = getServicePrice('database', 'rds', 'high');
console.log(`RDS High Traffic Cost: $${rdsPrice.min} - $${rdsPrice.max}`);

/**
 * BUG PREVENTION:
 * 
 * Uncomment the line below to see TypeScript in action.
 * It will red-squiggle because 's3' is not a service under 'compute'.
 */
// const errorExample = getServicePrice('compute', 's3', 'low'); 

console.log("\n--- Full Pricing List (Inferred) ---");
Object.keys(PRICING).forEach((category) => {
    console.log(`Category: ${category}`);
});
