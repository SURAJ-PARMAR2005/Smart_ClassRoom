
-- 1. Ensure the table is in the realtime publication
-- (Safe to run multiple times)
alter publication supabase_realtime add table sensor_readings;

-- 2. Explicitly Enable Replication on the table (sometimes needed)
ALTER TABLE sensor_readings REPLICA IDENTITY FULL;

-- 3. Fix Row Level Security (RLS)
-- If RLS is enabled but no policy exists, Supabase blocks everything.
-- For this demo, we will enable RLS but add a policy to allow public access.

ALTER TABLE sensor_readings ENABLE ROW LEVEL SECURITY;

-- Allow pulling data (SELECT) for everyone (anon included)
CREATE POLICY "Enable read access for all users" ON sensor_readings
FOR SELECT
USING (true);

-- Allow inserting data (INSERT) for everyone (so the simulation script works via Anon key)
CREATE POLICY "Enable insert access for all users" ON sensor_readings
FOR INSERT
WITH CHECK (true);

-- Also fix classrooms and seats just in case
ALTER TABLE classrooms ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Enable read access for all users" ON classrooms FOR SELECT USING (true);
CREATE POLICY "Enable insert access for all users" ON classrooms FOR INSERT WITH CHECK (true);

ALTER TABLE seats ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Enable read access for all users" ON seats FOR SELECT USING (true);
CREATE POLICY "Enable insert access for all users" ON seats FOR INSERT WITH CHECK (true);
