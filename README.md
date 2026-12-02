# MockMate

**AI-powered mock exam generator.** Paste your notes or upload a PDF and get a practice exam in seconds.

**Live site:** [mockmate.co.uk](https://mockmate.co.uk)

## Features

- **Paste notes or upload a PDF.** The PDF is sent to the Claude API, which builds the questions from it.
- **Three study modes:**
  - *Multiple choice* with instant scoring and an explanation for each answer.
  - *Active Recall:* write your own answers and the AI grades them with feedback.
  - *Case Study:* a realistic scenario with critical-thinking questions and guidance.
- **Difficulty levels** (easy, medium, hard) and 5, 10, 15 or 20 questions. You can regenerate a quiz at a different difficulty.
- **Ready-made subject templates:** eight topics, including GCSE Biology, Chemistry and Physics, plus Geography, Economics, Psychology, Computer Science and World History. No notes needed.
- **Daily streaks** for signed-in users.
- **Shareable quiz links** that anyone can open and play.
- **Email and Google sign-in** through Supabase Auth.
- **Free to use.**

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React (Create React App), hosted on Vercel |
| Backend API | Node.js and Express, hosted on Railway |
| Database and auth | Supabase (Postgres and Auth) |
| AI | Claude API (`@anthropic-ai/sdk`) |

## Architecture

```mermaid
flowchart LR
  Browser["Student's browser"]
  Frontend["React frontend<br/>(Vercel)"]
  API["Express API<br/>(Railway)"]
  Claude["Claude API"]
  Supabase[("Supabase<br/>Auth + Postgres")]

  Browser --> Frontend
  Frontend -->|"generate, grade, share"| API
  API -->|"generate and grade quizzes"| Claude
  API -->|"store shared quizzes (service key)"| Supabase
  Frontend -->|"sign-in, streaks, read shared quizzes"| Supabase
```

## Running locally

You need Node.js with npm and a Supabase project.

1. **Set up the database.** In your Supabase project, open the SQL Editor and run [`supabase/schema.sql`](supabase/schema.sql).

2. **Start the backend.**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Fill in .env with your Anthropic and Supabase values
   npm start
   ```
   The API listens on port 3001 unless `PORT` is set.

3. **Start the frontend.** In a second terminal:
   ```bash
   cd frontend
   npm install
   cp .env.example .env
   # Fill in .env with your Supabase URL and publishable key
   npm start
   ```
   The app opens at http://localhost:3000.

**Note:** the frontend calls the deployed API by default (`API_URL` in `frontend/src/App.js`). To use your local backend, change `API_URL` to `http://localhost:3001` while you develop.

## Project structure

```
frontend/   React app (Create React App)
backend/    Express API that talks to Claude and Supabase
supabase/   Database schema
```

## How it was built

I built MockMate hands-on while learning to code from March 2026, with Claude as a step-by-step tutor. I wrote, ran and debugged the code and set up the deployment myself.
