# Quantum Visual Lab

Quantum Visual Lab is an interactive React and TypeScript application for learning core quantum computing concepts through visual experimentation. The project runs entirely in the browser and includes a lightweight custom quantum simulation engine for state evolution, gate operations, probability analysis, and Bloch sphere visualization.

## Overview

This project is designed as an educational lab for exploring foundational quantum mechanics and quantum computing topics without requiring Python, Qiskit, or a backend simulation service.

Users can interact with guided modules covering:

- Single qubit gates
- Superposition
- Bloch sphere rotations
- Entanglement
- Bell states
- Quantum measurement and shot-based sampling
- Deutsch-Jozsa algorithm

## Key Features

- Interactive module-based learning experience with theory and experiment views
- Browser-based quantum state simulation implemented in TypeScript
- Real-time 3D Bloch sphere rendering using `three.js` and React Three Fiber
- Measurement probability charts and result visualizations using `recharts`
- Responsive layout with mobile sidebar navigation
- Clean, self-contained frontend architecture built on Vite and React 19

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- three.js
- `@react-three/fiber`
- `@react-three/drei`
- Recharts
- Lucide React

## Local Development

### Prerequisites

- Node.js 18+ recommended
- npm

### Setup

```bash
npm install
```

### Run the app

```bash
npm run dev
```

The development server runs on `http://localhost:3000`.

## Available Scripts

```bash
npm run dev
```

Starts the Vite development server.

```bash
npm run build
```

Creates a production build in `dist/`.

```bash
npm run preview
```

Serves the production build locally for verification.

```bash
npm run lint
```

Runs TypeScript type checking with `tsc --noEmit`.

## Project Structure

```text
src/
  components/   Shared UI building blocks
  lib/          Quantum math engine and utility functions
  modules/      Interactive learning modules
  App.tsx       Main module router
  main.tsx      Application entry point
```

## Quantum Engine

The core simulator in `src/lib/quantum.ts` provides:

- Complex number operations
- Matrix and vector multiplication
- Tensor products for multi-qubit systems
- Common single- and two-qubit gates
- State probability calculations
- Bloch sphere coordinate projection

## Notes

- The main application experience is client-side and does not require a backend to run locally.
- An example environment file is included as `.env.example`, but the current UI modules are centered on local browser-based simulation.

## Author

Built by Amritesh.
