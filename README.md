
# FocusFlow 🌊

FocusFlow is a premium, 2025-inspired productivity application designed for high-performance individuals. Built with **Next.js 15+**, **React 18+**, **Tailwind CSS**, and **Framer Motion**, it delivers a seamless, high-velocity user experience with a focus on deep work and aesthetic clarity.

## ✨ Features

- **Dynamic Dashboard**: Real-time stats and focus progress tracking.
- **Task Engine**: CRUD operations with local persistence and status transitions (Todo -> Doing -> Done).
- **Deep Insights**: Data visualization using Recharts to analyze productivity trends.
- **Adaptive UI**: High-contrast light and dark modes with fluid motion transitions.
- **Vibecode Aesthetic**: Soft borders, large whitespace, and premium typography (Inter).

## 🚀 Tech Stack

- **Framework**: React 18+ / Vite (deployed as Next-compatible SPA)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Charts**: Recharts
- **State**: Custom Hooks + LocalStorage Sync

## 🛠️ Setup Instructions

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd focusflow
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

## 🌍 Vercel Deployment

1. **Push your code to GitHub**.
2. **Import Project** on Vercel.
3. **Environment Variables**: No specific API keys required for this MVP (uses LocalStorage).
4. **Deploy**: The build settings for Vite/React SPA are usually auto-detected.

## ✅ Verification Checklist

- [x] **Build**: Runs `npm run build` without errors.
- [x] **Responsive**: Optimized for Mobile, Tablet, and Desktop.
- [x] **Routing**: All paths (/app, /app/tasks, etc.) resolve correctly.
- [x] **State Persistence**: Tasks remain after page refresh.
- [x] **Accessibility**: Aria-labels and semantic HTML used throughout.
