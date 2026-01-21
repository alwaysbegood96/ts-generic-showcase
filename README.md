# TypeScript Generics & Inference Showcase

A clean, self-contained example of how I use TypeScript to build type-safe infrastructure pricing engines.

## 🚀 The Core Concept
The main goal of this implementation is to eliminate manual interface maintenance. Instead of writing interfaces for 50+ AWS services, we use:
1.  **`as const` assertion**: To lock down the configuration object as a literal type.
2.  **`keyof typeof`**: To derive available categories and services dynamically.
3.  **Generics**: To enforce that a service ID must belong to its specific category.

## 📁 Project Structure
- `src/pricing-engine.ts`: The core logic using Generics and Type Inference.
- `src/example.ts`: Demo of how the compiler catches errors at dev-time.

## 🛠 Setup & Run
```bash
npm install
npm start
```

## 💡 Why this matters
In a real-world scenario with hundreds of cloud services, this approach prevents the "typo bug" and significantly improves Developer Experience (DX) via accurate IDE autocompletion.
