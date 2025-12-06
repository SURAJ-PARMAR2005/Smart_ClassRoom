
import React from 'react';
import { Seat } from './Seat';

interface SeatData {
    id: string;
    row: number;
    col: number;
    seat_label: string;
}

interface SeatMapProps {
    seats: SeatData[];
    rows: number;
    cols: number;
    readings?: Record<string, any>;
}

export function SeatMap({ seats, cols, readings = {} }: SeatMapProps) {
    const [showHeatmap, setShowHeatmap] = React.useState(false);

    return (
        <div className="flex-1 flex flex-col min-h-[500px] lg:min-h-0 bg-white border border-neutral-200 rounded-xl shadow-sm overflow-hidden relative">
            {/* Map Toolbar */}
            <div className="h-14 border-b border-neutral-100 flex items-center justify-between px-5 bg-white z-10">
                <div className="flex items-center gap-4">
                    <h2 className="text-sm font-medium text-neutral-900">Seat Map</h2>
                    <div className="h-4 w-px bg-neutral-200"></div>
                    <div className="flex items-center gap-2 text-xs text-neutral-500">
                        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> Present</span>
                        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full border border-neutral-300 border-dashed"></span> Empty</span>
                    </div>
                </div>

                {/* Toggle Switch */}
                <div className="flex items-center gap-3">
                    <span className="text-xs font-medium text-neutral-500">Heatmap</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input
                            type="checkbox"
                            className="sr-only peer"
                            checked={showHeatmap}
                            onChange={(e) => setShowHeatmap(e.target.checked)}
                        />
                        <div className="w-9 h-5 bg-neutral-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-neutral-900 transition-colors"></div>
                    </label>
                </div>
            </div>

            {/* The Stage (Grid) */}
            <div className="flex-1 bg-neutral-50 bg-grid-pattern p-8 overflow-auto flex items-center justify-center relative">
                {/* Podium/Teacher Desk */}
                <div className="absolute top-20 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 mb-8">
                    <div className="w-48 h-12 bg-neutral-200 rounded-lg border border-neutral-300 flex items-center justify-center shadow-sm">
                        <span className="text-xs font-medium text-neutral-500 uppercase tracking-wider">Podium</span>
                    </div>
                </div>

                {/* Seating Grid */}
                <div
                    className="grid gap-4 sm:gap-6 mt-20"
                    style={{
                        gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`
                    }}
                >
                    {seats.map((seat) => {
                        const reading = readings[seat.id];
                        const isOccupied = reading?.occupied;

                        let status: 'occupied' | 'empty' | 'warning' | 'alert' = isOccupied ? 'occupied' : 'empty';

                        // Simple logic: if occupied and noise > 80, show warning
                        if (isOccupied && reading?.noise_level > 80) {
                            status = 'warning';
                        }

                        return (
                            <Seat
                                key={seat.id}
                                id={seat.seat_label}
                                status={status}
                                attentionScore={reading?.noise_level || 0}
                                heatmapMode={showHeatmap}
                            />
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
