
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Monitor, BarChart2, Settings, LogOut, Layers } from 'lucide-react';
import { useClerk, useUser } from '@clerk/clerk-react';

export function Sidebar() {
    const location = useLocation();
    const { signOut } = useClerk();
    const { user } = useUser();

    const isActive = (path: string) => location.pathname === path;

    return (
        <aside className="w-64 bg-white border-r border-neutral-200 flex flex-col hidden md:flex shrink-0 z-20 h-screen">
            {/* Logo */}
            <div className="h-16 flex items-center px-6 border-b border-neutral-100">
                <div className="flex items-center gap-2 text-neutral-900">
                    <Layers size={20} />
                    <span className="font-semibold tracking-tight text-sm">SmartClass</span>
                </div>
            </div>

            {/* Navigation Menu */}
            <nav className="flex-1 p-4 space-y-1">
                <Link
                    to="/"
                    className={`flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${isActive('/') ? 'bg-neutral-100 text-neutral-900' : 'text-neutral-500 hover:text-neutral-900 hover:bg-neutral-50'}`}
                >
                    <LayoutDashboard size={18} />
                    Overview
                </Link>

                <Link
                    to="/reports"
                    className={`flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${isActive('/reports') ? 'bg-neutral-100 text-neutral-900' : 'text-neutral-500 hover:text-neutral-900 hover:bg-neutral-50'}`}
                >
                    <BarChart2 size={18} />
                    Reports
                </Link>
                <Link
                    to="/admin"
                    className={`flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${isActive('/admin') ? 'bg-neutral-100 text-neutral-900' : 'text-neutral-500 hover:text-neutral-900 hover:bg-neutral-50'}`}
                >
                    <Settings size={18} />
                    Administration
                </Link>
            </nav>

            {/* User Profile */}
            <div className="p-4 border-t border-neutral-200">
                <button onClick={() => signOut()} className="flex items-center gap-3 w-full p-2 hover:bg-neutral-50 rounded-lg transition-colors text-left">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-br from-neutral-200 to-neutral-300 border border-neutral-200 flex items-center justify-center text-xs font-medium text-neutral-600 overflow-hidden">
                        {user?.imageUrl ? <img src={user.imageUrl} alt="Profile" /> : 'JD'}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-neutral-900 truncate">{user?.fullName || 'Professor'}</p>
                        <p className="text-xs text-neutral-500 truncate">{user?.primaryEmailAddress?.emailAddress || 'Dept. Head'}</p>
                    </div>
                    <LogOut size={16} className="text-neutral-400" />
                </button>
            </div>
        </aside>
    );
}
