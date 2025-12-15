
import { createClient } from '@supabase/supabase-js';
import http from 'http';

// Remove dotenv, use built-in Node.js .env loading (Node v20.6.0+)
// Since user is on Node v22, this is supported.
// We expect the script to be run as: node --env-file=.env simulate_sensors.js 
// OR if using process.loadEnvFile():
if (process.loadEnvFile) {
  try {
    process.loadEnvFile(); 
  } catch (e) {
    // ignore if .env missing or already loaded
  }
} else {
  console.warn("Node.js version too old for native .env loading.");
}

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase credentials in environment variables.');
  console.error('Make sure to run with: node --env-file=.env simulate_sensors.js'); 
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// Create a simple server to satisfy Render's port binding requirement
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Sensor Simulator Running\n');
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

async function simulateSensorData() {
  console.log('Starting sensor simulation...');
  console.log('Press Ctrl+C to stop.');

  // 1. Get all seats
  const { data: seats, error: seatsError } = await supabase
    .from('seats')
    .select('id, classroom_id, seat_label');

  if (seatsError || !seats || seats.length === 0) {
    console.error('Error fetching seats or no seats found:', seatsError);
    return;
  }

  console.log(`Found ${seats.length} seats. Broadcasting updates...`);

  // Loop indefinitely
  while (true) {
    const updates = seats.map(seat => {
      // Simulate random behavior
      const isOccupied = Math.random() > 0.3; // 70% chance of being occupied
      const noise = isOccupied ? Math.floor(Math.random() * 60) + 30 : Math.floor(Math.random() * 20) + 30; // 30-90dB if occupied, 30-50dB if empty
      const motion = isOccupied ? Math.floor(Math.random() * 10) : 0;

      return {
        classroom_id: seat.classroom_id,
        seat_id: seat.id,
        occupied: isOccupied,
        noise_level: noise,
        motion: motion,
        created_at: new Date().toISOString()
      };
    });

    // Insert simulated readings
    const { error } = await supabase
      .from('sensor_readings')
      .insert(updates);

    if (error) {
      console.error('Error inserting readings:', error);
    } else {
      console.log(`[${new Date().toLocaleTimeString()}] Sent ${updates.length} updates.`);
    }

    // Wait 5 seconds
    await new Promise(resolve => setTimeout(resolve, 5000));
  }
}

simulateSensorData();
