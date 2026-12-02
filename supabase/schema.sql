-- =============================================================================
-- MockMate — Supabase SQL Schema
-- Run this in your Supabase project: SQL Editor → New Query → paste & run
-- =============================================================================


-- ─── 1. SHARED QUIZZES TABLE ─────────────────────────────────────────────────
-- Stores quizzes that users share via a short link.
-- The backend (server.js) inserts using the service role key.
-- Anyone can read (anon key) — required for guest quiz players.

CREATE TABLE IF NOT EXISTS public.shared_quizzes (
  id          uuid        DEFAULT gen_random_uuid() PRIMARY KEY,
  short_id    text        UNIQUE NOT NULL,          -- e.g. "a3b7mxz"
  questions   jsonb       NOT NULL,                 -- array of question objects
  difficulty  text        NOT NULL DEFAULT 'medium',
  title       text,
  created_by  uuid        REFERENCES auth.users(id) ON DELETE SET NULL,
  play_count  integer     NOT NULL DEFAULT 0,
  created_at  timestamptz DEFAULT now()
);

-- Index for fast lookups by short_id
CREATE INDEX IF NOT EXISTS idx_shared_quizzes_short_id ON public.shared_quizzes (short_id);

-- Enable Row Level Security
ALTER TABLE public.shared_quizzes ENABLE ROW LEVEL SECURITY;

-- Allow anyone (including anonymous users) to read shared quizzes
CREATE POLICY "Public can read shared quizzes"
  ON public.shared_quizzes FOR SELECT
  USING (true);

-- NOTE: Inserts are done from the backend using the SERVICE ROLE KEY,
-- which bypasses RLS entirely. No insert policy needed for the frontend.


-- ─── 2. USER PROFILES TABLE (for streak tracking) ────────────────────────────
-- One row per authenticated user. Tracks daily streak and quiz stats.
-- Created automatically via trigger when a new user signs up.

CREATE TABLE IF NOT EXISTS public.profiles (
  id                 uuid        REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  current_streak     integer     NOT NULL DEFAULT 0,
  longest_streak     integer     NOT NULL DEFAULT 0,
  last_activity_date date,                           -- 'YYYY-MM-DD' of last quiz completion
  total_quizzes      integer     NOT NULL DEFAULT 0,
  updated_at         timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Users can only read and update their own profile
CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = id);


-- ─── 3. AUTO-CREATE PROFILE ON SIGNUP (trigger) ──────────────────────────────
-- When a new user is created in auth.users, automatically insert a blank profile.

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id)
  VALUES (NEW.id)
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

-- Drop existing trigger if re-running this script
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE PROCEDURE public.handle_new_user();


-- ─── 4. SAVED QUIZZES TABLE (dashboard) ──────────────────────────────────────
-- One row per quiz a signed-in user saves with "Save to Dashboard".
-- Written by the frontend (App.js saveQuiz) and read/deleted in Dashboard.js.

CREATE TABLE IF NOT EXISTS public.quizzes (
  id          uuid        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id     uuid        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title       text,
  difficulty  text,                                     -- 'easy' | 'medium' | 'hard'
  questions   jsonb       NOT NULL,                     -- array of question objects
  score       integer,
  total       integer,
  created_at  timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_quizzes_user_id ON public.quizzes (user_id);

-- Enable Row Level Security
ALTER TABLE public.quizzes ENABLE ROW LEVEL SECURITY;

-- Users can only see, save and delete their own quizzes
CREATE POLICY "Users can view own quizzes"
  ON public.quizzes FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own quizzes"
  ON public.quizzes FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own quizzes"
  ON public.quizzes FOR DELETE
  USING (auth.uid() = user_id);


-- ─── DONE ─────────────────────────────────────────────────────────────────────
-- After running this script:
-- 1. Go to Railway → your backend service → Variables and add:
--      SUPABASE_URL       → from Supabase: Settings > API > Project URL
--      SUPABASE_SERVICE_KEY → from Supabase: Settings > API > service_role (secret)
--
-- 2. In your frontend Dashboard.js, import StreakWidget and add:
--      <StreakWidget userId={user?.id} dark={dark} />
--
-- 3. Deploy the new server.js, app.js, SharedQuiz.js, and StreakWidget.js
--    files to GitHub as usual.
