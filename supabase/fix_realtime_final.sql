
-- NUCLEAR FIX for Realtime
-- Run this entire block in Supabase SQL Editor

BEGIN;

-- 1. Force Replica Identity (Critical for Realtime)
ALTER TABLE sensor_readings REPLICA IDENTITY FULL;

-- 2. Explicitly Grant Permissions to Roles (in case they are missing)
GRANT USAGE ON SCHEMA public TO anon;
GRANT USAGE ON SCHEMA public TO service_role;

GRANT ALL ON TABLE sensor_readings TO anon;
GRANT ALL ON TABLE sensor_readings TO service_role;

GRANT ALL ON SEQUENCE sensor_readings_id_seq TO anon;
GRANT ALL ON SEQUENCE sensor_readings_id_seq TO service_role;

-- 3. Reset RLS Policies completely
ALTER TABLE sensor_readings DISABLE ROW LEVEL SECURITY; 
-- (We disable and re-enable to reset state)
ALTER TABLE sensor_readings ENABLE ROW LEVEL SECURITY;

-- Drop old policies
DROP POLICY IF EXISTS "Public Read" ON sensor_readings;
DROP POLICY IF EXISTS "Public Insert" ON sensor_readings;
DROP POLICY IF EXISTS "Enable read access for all users" ON sensor_readings;
DROP POLICY IF EXISTS "Enable insert access for all users" ON sensor_readings;

-- Create fresh, wide-open policies for this table
CREATE POLICY "Allow All" ON sensor_readings FOR ALL TO public USING (true) WITH CHECK (true);

COMMIT;
