-- NellaiFix: Create complaints, upvotes, and leaderboard tables

-- Complaints table
CREATE TABLE IF NOT EXISTS public.complaints (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL CHECK (category IN ('garbage', 'pothole', 'drainage', 'streetlight', 'water_supply', 'stray_animals')),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'resolved')),
  latitude DOUBLE PRECISION NOT NULL,
  longitude DOUBLE PRECISION NOT NULL,
  address TEXT,
  reporter_name TEXT NOT NULL,
  reporter_phone TEXT,
  image_url TEXT,
  upvotes INTEGER NOT NULL DEFAULT 0,
  assigned_officer TEXT,
  expected_resolution TIMESTAMPTZ,
  resolved_at TIMESTAMPTZ,
  escalated BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Upvotes table (tracks individual upvotes with session deduplication)
CREATE TABLE IF NOT EXISTS public.upvotes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  complaint_id UUID NOT NULL REFERENCES public.complaints(id) ON DELETE CASCADE,
  session_id TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(complaint_id, session_id)
);

-- Leaderboard table (tracks reporter points)
CREATE TABLE IF NOT EXISTS public.leaderboard (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reporter_name TEXT NOT NULL,
  reporter_phone TEXT UNIQUE,
  points INTEGER NOT NULL DEFAULT 0,
  complaints_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_complaints_category ON public.complaints(category);
CREATE INDEX IF NOT EXISTS idx_complaints_status ON public.complaints(status);
CREATE INDEX IF NOT EXISTS idx_complaints_created_at ON public.complaints(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_upvotes_complaint_id ON public.upvotes(complaint_id);
CREATE INDEX IF NOT EXISTS idx_upvotes_session_id ON public.upvotes(session_id);
CREATE INDEX IF NOT EXISTS idx_leaderboard_points ON public.leaderboard(points DESC);

-- Enable Row Level Security
ALTER TABLE public.complaints ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.upvotes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leaderboard ENABLE ROW LEVEL SECURITY;

-- RLS Policies for complaints (open platform - anon access)
CREATE POLICY "Anyone can view complaints" ON public.complaints
  FOR SELECT USING (true);

CREATE POLICY "Anyone can insert complaints" ON public.complaints
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Anyone can update complaint upvotes" ON public.complaints
  FOR UPDATE USING (true);

-- RLS Policies for upvotes
CREATE POLICY "Anyone can view upvotes" ON public.upvotes
  FOR SELECT USING (true);

CREATE POLICY "Anyone can insert upvotes" ON public.upvotes
  FOR INSERT WITH CHECK (true);

-- RLS Policies for leaderboard
CREATE POLICY "Anyone can view leaderboard" ON public.leaderboard
  FOR SELECT USING (true);

CREATE POLICY "Anyone can insert leaderboard entries" ON public.leaderboard
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Anyone can update leaderboard entries" ON public.leaderboard
  FOR UPDATE USING (true);

-- Function to auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to auto-update updated_at on complaints
DROP TRIGGER IF EXISTS update_complaints_updated_at ON public.complaints;
CREATE TRIGGER update_complaints_updated_at
  BEFORE UPDATE ON public.complaints
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();
