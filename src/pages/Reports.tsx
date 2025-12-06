import React, { useState, useEffect } from 'react';
import { BarChart2, Calendar, Filter } from 'lucide-react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area
} from 'recharts';
import { supabase } from '../lib/supabase';

export default function Reports() {
    const [classrooms, setClassrooms] = useState<any[]>([]);
    const [selectedClassroom, setSelectedClassroom] = useState<string>('');
    const [loading, setLoading] = useState(false);
    const [analyticsData, setAnalyticsData] = useState<any[]>([]);

    // Fetch Classrooms on Mount
    useEffect(() => {
        async function fetchClassrooms() {
            const { data } = await supabase.from('classrooms').select('*');
            if (data && data.length > 0) {
                setClassrooms(data);
                setSelectedClassroom(data[0].id); // Default to first
            }
        }
        fetchClassrooms();
    }, []);

    // Fetch Analytics when classroom changes
    useEffect(() => {
        if (!selectedClassroom) return;

        async function fetchStats() {
            setLoading(true);
            try {
                // Fetch last 500 readings for this classroom
                // In a real app, you'd use a Supabase RPC function for time-bucket aggregation
                const { data, error } = await supabase
                    .from('sensor_readings')
                    .select('created_at, noise_level, occupied')
                    .eq('classroom_id', selectedClassroom)
                    .order('created_at', { ascending: false })
                    .limit(100); // Limit nicely for demo

                if (error) throw error;

                // Process data for charts (reversed so time flows left to right)
                const processed = (data || []).reverse().map(r => ({
                    time: new Date(r.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
                    noise: r.noise_level,
                    isOccupied: r.occupied ? 1 : 0
                }));

                setAnalyticsData(processed);

            } catch (err) {
                console.error('Error fetching analytics:', err);
            } finally {
                setLoading(false);
            }
        }

        fetchStats();
        // Set up an interval to refresh data every 10 seconds for "live-ish" reports
        const interval = setInterval(fetchStats, 10000);
        return () => clearInterval(interval);

    }, [selectedClassroom]);

    return (
        <div className="flex-1 overflow-y-auto p-6 bg-neutral-50/50">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Header & Controls */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-semibold text-neutral-900 flex items-center gap-2">
                            <BarChart2 className="text-indigo-600" />
                            Analytics & Reports
                        </h1>
                        <p className="text-neutral-500 mt-1">Historical analysis of classroom metrics.</p>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={16} />
                            <select
                                className="pl-9 pr-4 py-2 border border-neutral-200 rounded-lg bg-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                                value={selectedClassroom}
                                onChange={(e) => setSelectedClassroom(e.target.value)}
                            >
                                {classrooms.map(c => (
                                    <option key={c.id} value={c.id}>{c.name}</option>
                                ))}
                            </select>
                        </div>
                        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-neutral-200 text-neutral-700 rounded-lg text-sm hover:bg-neutral-50">
                            <Calendar size={16} />
                            Last Hour
                        </button>
                    </div>
                </div>

                {/* Charts Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                    {/* Noise Analysis */}
                    <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm">
                        <h3 className="text-lg font-medium text-neutral-900 mb-6">Noise Levels (dB)</h3>
                        <div className="h-[300px] w-full">
                            {loading && analyticsData.length === 0 ? (
                                <div className="h-full flex items-center justify-center text-neutral-400">Loading data...</div>
                            ) : (
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={analyticsData}>
                                        <defs>
                                            <linearGradient id="colorNoise" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#818cf8" stopOpacity={0.3} />
                                                <stop offset="95%" stopColor="#818cf8" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f5f5f5" />
                                        <XAxis dataKey="time" hide />
                                        <YAxis domain={[0, 100]} />
                                        <Tooltip
                                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                        />
                                        <Area
                                            type="monotone"
                                            dataKey="noise"
                                            stroke="#6366f1"
                                            fillOpacity={1}
                                            fill="url(#colorNoise)"
                                            strokeWidth={2}
                                        />
                                    </AreaChart>
                                </ResponsiveContainer>
                            )}
                        </div>
                    </div>

                    {/* Attention / Proxy Metric */}
                    <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm">
                        <h3 className="text-lg font-medium text-neutral-900 mb-6">Attention Score Trends</h3>
                        <div className="h-[300px] w-full">
                            {loading && analyticsData.length === 0 ? (
                                <div className="h-full flex items-center justify-center text-neutral-400">Loading data...</div>
                            ) : (
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={analyticsData}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f5f5f5" />
                                        <XAxis dataKey="time" hide />
                                        <YAxis domain={[0, 100]} />
                                        <Tooltip
                                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                        />
                                        <Line
                                            type="step"
                                            dataKey="noise"
                                            name="Inverse Noise (Attention Proxy)"
                                            stroke="#10b981"
                                            strokeWidth={2}
                                            dot={false}
                                        />
                                    </LineChart>
                                </ResponsiveContainer>
                            )}
                        </div>
                        <p className="text-xs text-neutral-400 mt-4 text-center">
                            * Currently mapped inversely to noise levels for demonstration.
                        </p>
                    </div>
                </div>

                {/* Data Table */}
                <div className="bg-white border border-neutral-200 rounded-xl overflow-hidden shadow-sm">
                    <div className="px-6 py-4 border-b border-neutral-100 bg-neutral-50/50">
                        <h3 className="text-sm font-medium text-neutral-900">Recent Raw Data Logs</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-neutral-50 text-neutral-500 font-medium">
                                <tr>
                                    <th className="px-6 py-3">Timestamp</th>
                                    <th className="px-6 py-3">Metric Type</th>
                                    <th className="px-6 py-3">Value</th>
                                    <th className="px-6 py-3">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-neutral-100">
                                {analyticsData.slice().reverse().slice(0, 10).map((row: any, i) => (
                                    <tr key={i} className="hover:bg-neutral-50/50">
                                        <td className="px-6 py-3 font-mono text-xs">{row.time}</td>
                                        <td className="px-6 py-3">Ambient Noise</td>
                                        <td className="px-6 py-3 font-medium">{row.noise} dB</td>
                                        <td className="px-6 py-3">
                                            <span className={`px-2 py-1 rounded-full text-[10px] font-medium ${row.noise > 70 ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'}`}>
                                                {row.noise > 70 ? 'High' : 'Normal'}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </div>
    );
}
