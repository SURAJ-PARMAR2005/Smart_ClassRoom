# Smart Classroom Monitoring System

A real-time classroom monitoring system using ESP32 sensors, Supabase, and React.

## Architecture

- **Frontend**: React + Tailwind CSS (Vite)
- **Backend**: Supabase Edge Functions (Ingestion API)
- **Database**: Supabase Postgres + Realtime
- **Auth**: Clerk

## Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Environment Variables**:
   Create `.env.local` with:
   ```
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   VITE_CLERK_PUBLISHABLE_KEY=your_clerk_key
   ```

3. **Run Locally**:
   ```bash
   npm run dev
   ```

## Folder Structure

- `/src/components`: Reusable UI components
- `/src/pages`: Route components (Dashboard, ClassroomView)
- `/src/hooks`: Custom React hooks (Realtime, Auth)
- `/supabase/functions`: Edge Functions for sensor ingestion
