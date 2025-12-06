import React from 'react';
import { Link } from 'react-router-dom';
import { Share, Bell, ChevronLeft } from 'lucide-react';

interface HeaderProps {
    title?: string;
}

export function Header({ title }: HeaderProps) {
    return (
        <header className="h-16 bg-white/80 backdrop-blur-sm border-b border-neutral-200 flex items-center justify-between px-6 sticky top-0 z-10">
            <div className="flex items-center gap-2 text-sm">
                <Link to="/" className="text-neutral-500 hover:text-neutral-900 flex items-center gap-1 transition-colors">
                    <ChevronLeft size={16} />
                    Dashboard
                </Link>
                <span className="text-neutral-300">/</span>
                <span className="font-semibold text-neutral-900 tracking-tight flex items-center gap-2">
                    {title || 'Loading...'}
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-100">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                        Live
                    </span>
                </span>
            </div>

            <div className="flex items-center gap-3">
                <button className="h-9 px-3 rounded-md border border-neutral-200 bg-white text-sm font-medium text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900 hover:border-neutral-300 transition-all flex items-center gap-2">
                    <Share size={16} />
                    Export
                </button>
                <button className="h-9 px-3 rounded-md bg-neutral-900 text-sm font-medium text-white hover:bg-neutral-800 transition-all shadow-sm flex items-center gap-2">
                    <Bell size={16} />
                    Alerts (2)
                </button>
            </div>
        </header>
    );
}
