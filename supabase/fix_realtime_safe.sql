
-- Fix RLS (Row Level Security) safely
-- This ignores the "publication" error since it's already done.

-- 1. Enable RLS on sensor_readings
ALTER TABLE sensor_readings ENABLE ROW LEVEL SECURITY;

-- 2. Drop potential existing policies to ensure clean slate
DROP POLICY IF EXISTS "Public Read" ON sensor_readings;
DROP POLICY IF EXISTS "Public Insert" ON sensor_readings;
DROP POLICY IF EXISTS "Enable read access for all users" ON sensor_readings;
DROP POLICY IF EXISTS "Enable insert access for all users" ON sensor_readings;

-- 3. Create permissive policies for Frontend (Select) and Simulator (Insert)
CREATE POLICY "Public Read" ON sensor_readings FOR SELECT TO public USING (true);
CREATE POLICY "Public Insert" ON sensor_readings FOR INSERT TO public WITH CHECK (true);

-- 4. Ensure Classrooms and Seats are also readable
ALTER TABLE classrooms ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public Read" ON classrooms;
CREATE POLICY "Public Read" ON classrooms FOR SELECT TO public USING (true);

ALTER TABLE seats ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public Read" ON seats;
CREATE POLICY "Public Read" ON seats FOR SELECT TO public USING (true);
