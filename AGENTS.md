VARC Cognitive Training System: Agent Instruction Manual
Project Overview
An advanced, gamified cognitive training platform for CAT VARC preparation, isolating 25 micro-skills into individual mini-games.

Tech Stack
Framework: React 19 (Vite + TypeScript)

Styling: Tailwind CSS (Utility-first)

State Management: React Context API for global analytics (XP, errors) and useReducer for local game logic.

Commands
Build: npm run build

Dev: npm run dev

Test: npm test

Lint: npm run lint

Project Structure
/src/components/engine: Standardized wrapper for game loops, timers, and scoring.

/src/games: Individual mini-game components (e.g., TrapAssassin.tsx, ThesisHunter.tsx).

/src/context: Global state for the "Cognitive Weakness Map" and user progression.

/src/styles: Tailwind configurations.

Architecture Principles
One Game = One Cognitive Skill: Each component in /src/games must isolate exactly one skill.

Standardized Reporting: Every game must return a GameResult object (accuracy, speed, errorTags) to the engine upon completion.

Trap Taxonomy: Distractors in reasoning games must follow the "Taxonomy of Incorrect Option Patterns" (Extreme, Distortion, Out of Scope, Narrow, Broad).

Coding Standards
Use functional components and hooks.

Prefer TypeScript interfaces for all data structures.

Use Tailwind for all styling; avoid external CSS modules.
