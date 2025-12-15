import { useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import { SeatMap } from '../components/classroom/SeatMap';
import { MetricsPanel } from '../components/classroom/MetricsPanel';
import { supabase } from '../lib/supabase';

// Define explicit interfaces to satisfy TypeScript
interface Classroom {
    id: string;
    name: string;
    rows: number;
    cols: number;
}

interface SensorReading {
    seat_id: string;
    classroom_id: string;
    occupied: boolean;
    noise_level: number;
    motion: number;
    created_at: string;
}

export default function ClassroomView() {
    const { id } = useParams<{ id: string }>();
    const [classroom, setClassroom] = useState<Classroom | null>(null);
    const [seats, setSeats] = useState<any[]>([]);
    const [seatReadings, setSeatReadings] = useState<Record<string, SensorReading>>({});
    const [loading, setLoading] = useState(true);

    // Use a ref to track the channel cleaning status to avoid strict mode race conditions
    const channelRef = useRef<any>(null);

    useEffect(() => {
        async function fetchData() {
            if (!id) return;
            try {
                // Fetch Classroom Details
                const { data: classData, error: classError } = await supabase
                    .from('classrooms')
                    .select('*')
                    .eq('id', id)
                    .single();

                if (classError) throw classError;
                setClassroom(classData);

                // Fetch Seats
                const { data: seatData, error: seatError } = await supabase
                    .from('seats')
                    .select('*')
                    .eq('classroom_id', id)
                    .order('row', { ascending: true })
                    .order('col', { ascending: true });

                if (seatError) throw seatError;
                setSeats(seatData || []);

                // Subscribe to Realtime Updates
                // Check if we already have a subscription for this ID to avoid double-subscribe in Strict Mode
                if (channelRef.current) {
                    console.log('Channel already exists, skipping subscription');
                    return;
                }

                const channelName = `room-${id}`;
                console.log('Subscribing to:', channelName);

                const channel = supabase
                    .channel(channelName)
                    .on(
                        'postgres_changes',
                        { event: 'INSERT', schema: 'public', table: 'sensor_readings' },
                        (payload) => {
                            const newReading = payload.new as SensorReading;
                            if (newReading.classroom_id === id) {
                                setSeatReadings((prev) => ({
                                    ...prev,
                                    [newReading.seat_id]: newReading
                                }));
                            }
                        }
                    )
                    .subscribe((status, err) => {
                        console.log(`Channel status:`, status);
                        if (status === 'CHANNEL_ERROR') {
                            console.error('Channel Error Details:', err);
                        }
                    });

                channelRef.current = channel;

            } catch (error) {
                console.error('Error fetching classroom data:', error);
            } finally {
                setLoading(false);
            }
        }

        fetchData();

        // Cleanup
        return () => {
            if (channelRef.current) {
                console.log('Cleaning up channel');
                supabase.removeChannel(channelRef.current);
                channelRef.current = null;
            }
        };
    }, [id]);

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center bg-neutral-50">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-neutral-900"></div>
            </div>
        );
    }

    if (!classroom) {
        return <div className="p-8 text-center">Classroom not found</div>;
    }

    // Calculations
    const totalSeats = seats.length;
    const readingsArray = Object.values(seatReadings);
    const occupiedCount = readingsArray.filter(r => r.occupied).length;

    // Calculate Average Noise (only from occupied seats, or all if none)
    const activeReadings = readingsArray.filter(r => r.occupied);
    const totalNoise = activeReadings.reduce((sum, r) => sum + (r.noise_level || 0), 0);
    const avgNoise = activeReadings.length > 0
        ? Math.round(totalNoise / activeReadings.length)
        : 35; // Baseline quiet noise

    // Calculate Attention Score
    let calcAttention = 100;
    if (avgNoise > 30) {
        calcAttention = Math.max(0, Math.min(100, 100 - Math.round(((avgNoise - 30) / 60) * 100)));
    }

    return (
        <div className="flex h-screen bg-neutral-50 text-neutral-900 font-sans overflow-hidden selection:bg-neutral-200 selection:text-black">
            <main className="flex-1 flex flex-col min-w-0 bg-neutral-50/50">
                <Header title={classroom.name} />

                <div className="flex-1 overflow-y-auto p-6 animate-fade-in-up">
                    <div className="max-w-7xl mx-auto h-full flex flex-col lg:flex-row gap-6">
                        <SeatMap
                            seats={seats}
                            rows={classroom.rows}
                            cols={classroom.cols}
                            readings={seatReadings}
                        />
                        <MetricsPanel
                            totalSeats={totalSeats}
                            occupiedCount={occupiedCount}
                            averageNoise={avgNoise}
                            attentionScore={calcAttention}
                        />
                    </div>
                </div>
            </main>
        </div>
    );
}
