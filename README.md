# 🎄 Christmas Gift Picker

> A lightweight web application that helps groups quickly generate fair, random gift exchange pairs with a clean UI, instant feedback, and local persistence — no accounts or backend required.

---

## Table of contents

- [Overview](#-overview)
- [Problem Statement](#-problem-statement)
- [Solution](#-solution)
- [Objectives](#-objectives)
- [Features](#-features)
- [Tech Stack](#tech-stack-mern-adjacent-frontend-focused)
- [Key Technical Decisions](#-key-technical-decisions)
- [Folder Structure](#-folder-structure-simplified)
- [Live Demo](#-live-demo)
- [Author](#-author)

---

## 📌 Overview

- **Purpose:** Help small groups generate random gift exchange pairs quickly and fairly.
- **Audience:** Teams, friends, or family participating in gift exchanges.
- **Scope:** Frontend-only, runs entirely in the browser, privacy-friendly.
- **Status:** Completed (v1), deployable on Vercel.

---

## 🚩 Problem Statement

Organizing a gift exchange manually can be tedious:

- Manual pairing mistakes
- Repeated assignments
- Confusion when reshuffling
- Lost data after refresh

Existing solutions are often too complicated or require sign-ups.

---

## 💡 Solution

This project provides a simple, privacy-friendly gift pairing tool that:

- Runs entirely in the browser
- Persists participant data locally
- Ensures clean UX with instant validation
- Allows safe reshuffling at any time

All without any backend — data stays on the user's device.

---

## 🎯 Objectives

- Build a small but complete product
- Practice UX → logic translation
- Handle state persistence correctly
- Apply design tokens & theming
- Deliver a deployable, portfolio-ready app

---

## ✨ Features

- Add participants with validation
- Prevent duplicate names (case-insensitive)
- Generate fair random gift pairs
- Reshuffle pairs instantly
- Persist participants using `localStorage`
- Light & dark mode theming
- Accessible UI with visual feedback
- Animated interactions for clarity and delight

---

## Tech Stack (MERN-adjacent, Frontend-focused)

| Layer            | Tech                           |
| ---------------- | ------------------------------ |
| Framework        | React + TypeScript             |
| Styling          | Tailwind CSS + CSS Variables   |
| UI Components    | Custom + Shadcn-style patterns |
| State Management | React Hooks                    |
| Persistence      | Browser `localStorage`         |
| Icons            | Lucide React                   |
| Deployment       | Vercel                         |

---

## 🧠 Key Technical Decisions

- **State Initialization:** Participants are loaded lazily from `localStorage` to avoid unnecessary renders.
- **Validation:** Prevents empty names and duplicates, using case-insensitive checks.
- **Pairing Logic:** Fair random assignment via Fisher–Yates shuffle algorithm.
- **Theming:** Light and dark modes share semantic tokens with adjusted lightness/saturation.
- **UX Feedback:** Toast notifications for success, errors, and info states.
- **Animations:** Buttons and gift icons animate to provide visual delight.

---

## 📦 Folder Structure (Simplified)

```t
src/
├─ App.tsx # Root app component
├─ App.css # Global styles
├─ utils/
│ ├─ shuffle.ts # Fisher-Yates shuffle
│ └─ generatePairs.ts # Pairing logic
├─ pages/
│ └─ Home.tsx # Main page
├─ components/
│ ├─ ui/ # Shadcn-based UI primitives
│ │ ├─ button.tsx
│ │ ├─ card.tsx
│ │ ├─ input.tsx
│ │ └─ sonner.tsx
│ ├─ Hero.tsx
│ ├─ MainCard.tsx
│ ├─ ParticipantForm.tsx
│ ├─ ParticipantList.tsx
│ ├─ ResultList.tsx
│ ├─ Snowfall.tsx
│ └─ ThemeToggle.tsx
```

---

## 🌐 Live Demo

---

## 📌 Future Improvements

- Prevent self-pairing or repeated pairings across multiple rounds
- Export pairings (CSV or copy)
- Multi-group support
- Accessibility audit (ARIA + keyboard navigation)
- More festive animations and interactive UI

---

## 👤 Author

Austin — Self-taught Full-Stack Developer focusing on clean UX, reliable logic, and modern frontend systems.
