-- Classrooms Table
CREATE TABLE classrooms (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  rows int NOT NULL,
  cols int NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Seats Table
CREATE TABLE seats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  classroom_id uuid REFERENCES classrooms(id) ON DELETE CASCADE,
  seat_label text,
  row int,
  col int,
  created_at timestamptz DEFAULT now()
);

-- Sensor Readings Table
CREATE TABLE sensor_readings (
  id bigserial PRIMARY KEY,
  classroom_id uuid REFERENCES classrooms(id) ON DELETE CASCADE,
  seat_id uuid REFERENCES seats(id),
  occupied boolean,
  noise_level int,
  motion int,
  raw_payload jsonb,
  created_at timestamptz DEFAULT now()
);

-- Enable Realtime
alter publication supabase_realtime add table sensor_readings;
