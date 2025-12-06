
import { Users, AlertCircle, EyeOff } from 'lucide-react';

interface MetricsPanelProps {
    totalSeats: number;
    occupiedCount: number;
    averageNoise: number;
    attentionScore: number;
}

export function MetricsPanel({ totalSeats = 0, occupiedCount = 0, averageNoise = 0, attentionScore = 0 }: MetricsPanelProps) {
    const occupancyRate = totalSeats > 0 ? Math.round((occupiedCount / totalSeats) * 100) : 0;
    const absentCount = totalSeats - occupiedCount;

    return (
        <div className="w-full lg:w-80 flex flex-col gap-5 shrink-0">

            {/* Module 1: Attention Score */}
            <div className="bg-white rounded-xl border border-neutral-200 shadow-sm p-5">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-semibold text-neutral-900">Attention Score</h3>
                    <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">Live</span>
                </div>
                <div className="flex flex-col items-center justify-center py-2">
                    <div className="relative w-32 h-32">
                        <div className="w-full h-full radial-chart rounded-full flex items-center justify-center relative">
                            <div className="bg-white w-24 h-24 rounded-full flex flex-col items-center justify-center z-10">
                                <span className="text-3xl font-semibold tracking-tight text-neutral-900">{attentionScore}<span className="text-lg text-neutral-400">%</span></span>
                                <span className="text-xs text-neutral-500 font-medium">Average</span>
                            </div>
                        </div>
                    </div>
                    <p className="text-xs text-neutral-500 mt-4 text-center">Calculated based on gaze tracking <br />and posture analysis.</p>
                </div>
            </div>

            {/* Module 2: Noise Level */}
            <div className="bg-white rounded-xl border border-neutral-200 shadow-sm p-5">
                <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-semibold text-neutral-900">Noise Level</h3>
                    <span className="text-xs text-neutral-500">Live</span>
                </div>
                <div className="flex items-end gap-1 mb-3">
                    <span className="text-2xl font-semibold text-neutral-900">{averageNoise}</span>
                    <span className="text-sm font-medium text-neutral-500 mb-1">dB</span>
                </div>
                {/* Sparkline Chart Simulation */}
                <div className="h-16 w-full relative overflow-hidden">
                    <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                        <path d="M0,50 L10,45 L20,48 L30,40 L40,42 L50,35 L60,38 L70,30 L80,32 L90,25 L100,28 L110,40 L120,38 L130,45 L140,42 L150,50 L160,48 L170,45 L180,40 L190,42 L200,38 L210,35 L220,38 L230,42 L240,40 L250,45 L260,48 L270,55 L280,60 L290,58 L300,60" fill="none" stroke="#2563EB" strokeWidth="1.5" vectorEffect="non-scaling-stroke"></path>
                        <defs>
                            <linearGradient id="gradient" x1="0" x2="0" y1="0" y2="1">
                                <stop offset="0%" stopColor="#2563EB" stopOpacity="0.2"></stop>
                                <stop offset="100%" stopColor="#2563EB" stopOpacity="0"></stop>
                            </linearGradient>
                        </defs>
                        <path d="M0,50 L10,45 L20,48 L30,40 L40,42 L50,35 L60,38 L70,30 L80,32 L90,25 L100,28 L110,40 L120,38 L130,45 L140,42 L150,50 L160,48 L170,45 L180,40 L190,42 L200,38 L210,35 L220,38 L230,42 L240,40 L250,45 L260,48 L270,55 L280,60 L290,58 L300,60 V100 H0 Z" fill="url(#gradient)" stroke="none"></path>
                    </svg>
                </div>
                <div className="flex justify-between text-[10px] text-neutral-400 mt-2 font-medium uppercase tracking-wider">
                    <span>-10m</span>
                    <span>Now</span>
                </div>
            </div>

            {/* Module 3: Occupancy */}
            <div className="bg-white rounded-xl border border-neutral-200 shadow-sm p-5">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-semibold text-neutral-900">Occupancy</h3>
                    <Users className="text-neutral-400" size={16} />
                </div>
                <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-2xl font-semibold text-neutral-900">{occupiedCount}</span>
                    <span className="text-sm text-neutral-500">/ {totalSeats} Present</span>
                </div>
                {/* Stacked Bar */}
                <div className="h-2 w-full bg-neutral-100 rounded-full overflow-hidden flex">
                    <div className="h-full bg-emerald-500" style={{ width: `${occupancyRate}%` }}></div>
                </div>
                <p className="text-xs text-neutral-500 mt-2">{absentCount} students absent today.</p>
            </div>

            {/* Module 4: Anomalies / Alerts */}
            <div className="bg-white rounded-xl border border-neutral-200 shadow-sm p-0 overflow-hidden">
                <div className="px-5 py-3 border-b border-neutral-100 bg-neutral-50/50">
                    <h3 className="text-sm font-semibold text-neutral-900">Anomalies Detected</h3>
                </div>
                <div className="divide-y divide-neutral-100">
                    {/* Alert Item */}
                    <div className="p-4 flex items-start gap-3 hover:bg-neutral-50 transition-colors cursor-pointer group">
                        <div className="mt-0.5 text-rose-500 bg-rose-50 p-1.5 rounded-md border border-rose-100">
                            <AlertCircle size={14} />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-neutral-900 group-hover:text-rose-600 transition-colors">Disturbance in Row 2</p>
                            <p className="text-xs text-neutral-500 mt-0.5">High motion detected at Seat 07.</p>
                            <span className="text-[10px] text-neutral-400 mt-1 block">2 mins ago</span>
                        </div>
                    </div>
                    {/* Alert Item */}
                    <div className="p-4 flex items-start gap-3 hover:bg-neutral-50 transition-colors cursor-pointer group">
                        <div className="mt-0.5 text-amber-500 bg-amber-50 p-1.5 rounded-md border border-amber-100">
                            <EyeOff size={14} />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-neutral-900 group-hover:text-amber-600 transition-colors">Low Attention</p>
                            <p className="text-xs text-neutral-500 mt-0.5">Cluster of 3 students in back row.</p>
                            <span className="text-[10px] text-neutral-400 mt-1 block">15 mins ago</span>
                        </div>
                    </div>
                </div>
                <div className="p-2 bg-neutral-50 border-t border-neutral-200 text-center">
                    <button className="text-xs font-medium text-neutral-600 hover:text-neutral-900 transition-colors py-1">View all alerts</button>
                </div>
            </div>

        </div>
    );
}
