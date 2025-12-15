import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, Activity, Signal, Plus } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface Classroom {
    id: string;
    name: string;
    rows: number;
    cols: number;
}

export default function Dashboard() {
    const [classrooms, setClassrooms] = useState<Classroom[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchClassrooms() {
            try {
                const { data, error } = await supabase
                    .from('classrooms')
                    .select('*')
                    .order('created_at', { ascending: false });

                if (error) throw error;
                setClassrooms(data || []);
            } catch (error) {
                console.error('Error fetching classrooms:', error);
            } finally {
                setLoading(false);
            }
        }

        fetchClassrooms();
    }, []);

    return (
        <div className="flex-1 overflow-y-auto p-6 bg-neutral-50/50 animate-fade-in-up">
            <div className="max-w-7xl mx-auto">
                {/* Greeting */}
                <div className="mb-8">
                    <h1 className="text-2xl font-semibold text-neutral-900">Good Morning, Professor</h1>
                    <p className="text-neutral-500 mt-1">Here's what's happening in your classrooms today.</p>
                </div>

                {/* Stats Strip */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-sm font-medium text-neutral-500">Total Classrooms</h3>
                            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                                <Users size={20} />
                            </div>
                        </div>
                        <div className="flex items-baseline gap-2">
                            <span className="text-3xl font-semibold text-neutral-900">{classrooms.length}</span>
                            <span className="text-sm text-neutral-400 font-medium">Active</span>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-sm font-medium text-neutral-500">Avg. Attendance</h3>
                            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                                <Activity size={20} />
                            </div>
                        </div>
                        <div className="flex items-baseline gap-2">
                            <span className="text-3xl font-semibold text-neutral-900">--%</span>
                            <span className="text-sm text-neutral-400 font-medium">No data yet</span>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-sm font-medium text-neutral-500">System Status</h3>
                            <div className="p-2 bg-neutral-100 text-neutral-600 rounded-lg">
                                <Signal size={20} />
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                            <span className="text-lg font-medium text-neutral-900">Operational</span>
                        </div>
                    </div>
                </div>

                {/* Classroom Grid */}
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-semibold text-neutral-900">Your Classrooms</h2>
                    <Link to="/admin" className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                        <Plus size={16} />
                        New Classroom
                    </Link>
                </div>

                {loading ? (
                    <div className="text-center py-12">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-neutral-900 mx-auto mb-4"></div>
                        <p className="text-neutral-500">Loading classrooms...</p>
                    </div>
                ) : classrooms.length === 0 ? (
                    <div className="bg-white border border-neutral-200 rounded-xl p-12 text-center">
                        <div className="w-12 h-12 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-4 text-neutral-400">
                            <Users size={24} />
                        </div>
                        <h3 className="text-lg font-medium text-neutral-900 mb-2">No classrooms found</h3>
                        <p className="text-neutral-500 mb-6">Get started by creating your first classroom configuration.</p>
                        <Link to="/admin" className="inline-flex items-center gap-2 px-4 py-2 bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 transition-colors font-medium">
                            <Plus size={18} />
                            Create Classroom
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {classrooms.map((classroom) => (
                            <Link
                                key={classroom.id}
                                to={`/classroom/${classroom.id}`}
                                className="group bg-white border border-neutral-200 rounded-xl shadow-sm hover:shadow-lg hover:border-blue-300 hover:scale-[1.02] transition-all duration-300 overflow-hidden block"
                            >
                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h3 className="text-lg font-bold text-neutral-900 group-hover:text-blue-600 transition-colors">{classroom.name}</h3>
                                            <p className="text-sm text-neutral-500">{classroom.rows}x{classroom.cols} Layout</p>
                                        </div>
                                        <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-100">
                                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                            Active
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4 mb-6">
                                        <div>
                                            <p className="text-xs text-neutral-500 uppercase tracking-wider font-medium mb-1">Capacity</p>
                                            <p className="text-xl font-semibold text-neutral-900">{classroom.rows * classroom.cols}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-neutral-500 uppercase tracking-wider font-medium mb-1">Status</p>
                                            <p className="text-sm font-medium text-emerald-600 bg-emerald-50 inline-block px-2 py-1 rounded-md">Monitoring</p>
                                        </div>
                                    </div>

                                    <div className="w-full bg-neutral-100 h-1.5 rounded-full overflow-hidden">
                                        <div className="bg-blue-600 h-full w-[0%]"></div> {/* Placeholder for occupancy */}
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
