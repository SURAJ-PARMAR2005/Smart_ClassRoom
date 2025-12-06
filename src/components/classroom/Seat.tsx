import React from 'react';
import { User, UserX } from 'lucide-react';

interface SeatProps {
    id: string;
    status: 'occupied' | 'empty' | 'alert' | 'warning';
    attentionScore?: number;
    heatmapMode?: boolean;
}

export function Seat({ id, status, attentionScore = 0, heatmapMode = false }: SeatProps) {
    // Heatmap View
    if (heatmapMode) {
        if (status === 'empty') {
            return (
                <div className="w-12 h-12 sm:w-16 sm:h-16 border border-dashed border-neutral-200 rounded-xl bg-neutral-50 opacity-30 flex items-center justify-center">
                    <span className="text-[10px] text-neutral-300 font-mono">{id}</span>
                </div>
            );
        }

        // Calculate Heatmap Color (Noise Level: 0 = Cool/Blue, 100 = Hot/Red)
        // Adjust logic: Low noise (good) -> Green, High noise (bad) -> Red
        const score = Math.max(0, Math.min(100, attentionScore));
        let bgColor = '';

        if (score < 40) bgColor = 'bg-emerald-500'; // Quiet (Good)
        else if (score < 60) bgColor = 'bg-amber-400'; // Moderate
        else if (score < 80) bgColor = 'bg-orange-500'; // Noisy
        else bgColor = 'bg-rose-600'; // Very Noisy

        return (
            <div className={`relative w-12 h-12 sm:w-16 sm:h-16 ${bgColor} rounded-xl shadow-sm flex items-center justify-center transition-colors duration-500`}>
                <span className="text-white font-bold text-lg opacity-90">{score}</span>
                <span className="absolute bottom-1 text-[10px] text-white/80 font-mono">dB</span>
            </div>
        );
    }

    // Standard View (Existing Code)
    if (status === 'empty') {
        return (
            <div className="w-12 h-12 sm:w-16 sm:h-16 border border-dashed border-neutral-300 rounded-xl bg-transparent opacity-50 flex items-center justify-center">
                <span className="text-xs text-neutral-400 font-mono">{id}</span>
            </div>
        );
    }

    if (status === 'alert') {
        return (
            <div className="relative w-12 h-12 sm:w-16 sm:h-16 bg-white border border-rose-200 rounded-xl shadow-sm flex items-center justify-center animate-alert">
                <UserX className="text-rose-500" size={20} />
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
                </span>
            </div>
        );
    }

    if (status === 'warning') {
        return (
            <div className="group relative w-12 h-12 sm:w-16 sm:h-16 bg-white border border-amber-200 rounded-xl shadow-sm flex items-center justify-center hover:border-amber-400 transition-colors">
                <User className="text-amber-500 opacity-80" size={20} />
                <div className="absolute top-1 right-1 w-1.5 h-1.5 bg-amber-500 rounded-full"></div>
            </div>
        );
    }

    return (
        <div className="group relative w-12 h-12 sm:w-16 sm:h-16 bg-white border border-emerald-200 rounded-xl shadow-[0_2px_4px_-1px_rgba(0,0,0,0.05)] hover:shadow-md hover:border-emerald-400 transition-all cursor-pointer flex items-center justify-center">
            <User className="text-emerald-600 opacity-80" size={20} />
            {/* Tooltip */}
            <div className="absolute bottom-full mb-2 hidden group-hover:flex flex-col bg-neutral-900 text-white text-xs p-2 rounded-lg shadow-xl whitespace-nowrap z-20 w-32">
                <div className="flex justify-between items-center mb-1">
                    <span className="font-medium text-neutral-300">ID: {id}</span>
                    <span className="text-emerald-400 font-mono">{attentionScore} dB</span>
                </div>
                <div className="h-1 w-full bg-neutral-700 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500" style={{ width: `${Math.min(100, (attentionScore / 100) * 100)}%` }}></div>
                </div>
                <span className="mt-1 text-[10px] text-neutral-400">Noise Level</span>
            </div>
        </div>
    );
}
