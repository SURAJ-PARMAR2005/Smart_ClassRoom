import React, { useState } from 'react';
import { Plus, Save, LayoutGrid, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export default function Admin() {
    const [isCreating, setIsCreating] = useState(false);
    const [newClassroom, setNewClassroom] = useState<{ name: string; rows: number; cols: number }>({ name: '', rows: 5, cols: 6 });
    const [loading, setLoading] = useState(false);

    const [classrooms, setClassrooms] = useState<any[]>([]);

    const fetchClassrooms = async () => {
        const { data, error } = await supabase
            .from('classrooms')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Error fetching classrooms:', error);
        } else {
            setClassrooms(data || []);
        }
    };

    React.useEffect(() => {
        fetchClassrooms();
    }, []);

    const handleCreateClassroom = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            // 1. Create Classroom
            const { data: classroom, error: classError } = await supabase
                .from('classrooms')
                .insert([{
                    name: newClassroom.name,
                    rows: newClassroom.rows,
                    cols: newClassroom.cols
                }])
                .select()
                .single();

            if (classError) throw classError;

            // 2. Auto-generate Seats
            const seats = [];
            for (let r = 1; r <= newClassroom.rows; r++) {
                for (let c = 1; c <= newClassroom.cols; c++) {
                    seats.push({
                        classroom_id: classroom.id,
                        row: r,
                        col: c,
                        seat_label: `R${r}C${c}`
                    });
                }
            }

            const { error: seatError } = await supabase
                .from('seats')
                .insert(seats);

            if (seatError) throw seatError;

            // alert('Classroom created successfully!'); // Removing alert for better UX
            setIsCreating(false);
            setNewClassroom({ name: '', rows: 5, cols: 6 });
            fetchClassrooms(); // Refresh list
        } catch (error: any) {
            console.error('Error creating classroom:', error);
            alert(`Failed to create classroom: ${error.message || error.error_description || 'Unknown error'}`);
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteClassroom = async (id: string) => {
        if (!confirm('Are you sure you want to delete this classroom? All seats and sensor data will be wiped.')) return;

        try {
            const { error } = await supabase.from('classrooms').delete().eq('id', id);
            if (error) throw error;
            fetchClassrooms();
        } catch (error) {
            console.error('Error deleting classroom:', error);
            alert('Failed to delete classroom');
        }
    };

    return (
        <div className="flex-1 overflow-y-auto p-6 bg-neutral-50/50">
            <div className="max-w-5xl mx-auto">
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <Link to="/" className="p-2 -ml-2 text-neutral-500 hover:text-neutral-900 hover:bg-white rounded-lg transition-colors" title="Back to Dashboard">
                            <ArrowLeft size={24} />
                        </Link>
                        <div>
                            <h1 className="text-2xl font-semibold text-neutral-900">Settings & Administration</h1>
                            <p className="text-neutral-500 mt-1">Manage classrooms, devices, and system configurations.</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setIsCreating(true)}
                        className="flex items-center gap-2 px-4 py-2 bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 transition-colors text-sm font-medium"
                    >
                        <Plus size={16} />
                        Add Classroom
                    </button>
                </div>

                {/* Create Classroom Modal/Form */}
                {isCreating && (
                    <div className="mb-8 bg-white p-6 rounded-xl border border-neutral-200 shadow-sm animate-in fade-in slide-in-from-top-4">
                        <h3 className="text-lg font-medium text-neutral-900 mb-4 flex items-center gap-2">
                            <LayoutGrid size={20} />
                            New Classroom Configuration
                        </h3>
                        <form onSubmit={handleCreateClassroom} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-neutral-700 mb-1">Room Name</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="e.g. Room 304"
                                        className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
                                        value={newClassroom.name}
                                        onChange={e => setNewClassroom({ ...newClassroom, name: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-neutral-700 mb-1">Rows</label>
                                    <input
                                        type="number"
                                        required
                                        min="1" max="20"
                                        className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
                                        value={newClassroom.rows || ''}
                                        onChange={e => setNewClassroom({ ...newClassroom, rows: parseInt(e.target.value) || 0 })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-neutral-700 mb-1">Columns</label>
                                    <input
                                        type="number"
                                        required
                                        min="1" max="20"
                                        className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
                                        value={newClassroom.cols || ''}
                                        onChange={e => setNewClassroom({ ...newClassroom, cols: parseInt(e.target.value) || 0 })}
                                    />
                                </div>
                            </div>

                            <div className="flex items-center justify-end gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setIsCreating(false)}
                                    className="px-4 py-2 text-neutral-600 hover:bg-neutral-100 rounded-lg text-sm font-medium transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors text-sm font-medium disabled:opacity-50"
                                >
                                    <Save size={16} />
                                    {loading ? 'Creating...' : 'Save Classroom'}
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {/* Existing Classrooms List */}
                <div className="bg-white border border-neutral-200 rounded-xl overflow-hidden shadow-sm">
                    <div className="px-6 py-4 border-b border-neutral-100 bg-neutral-50/50 flex items-center justify-between">
                        <h3 className="text-sm font-medium text-neutral-900">Existing Classrooms</h3>
                        <span className="text-xs text-neutral-500 bg-neutral-100 px-2 py-1 rounded-full">{classrooms.length} Rooms</span>
                    </div>

                    {classrooms.length === 0 ? (
                        <div className="p-12 text-center">
                            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-neutral-100 mb-4">
                                <LayoutGrid className="text-neutral-400" size={24} />
                            </div>
                            <h3 className="text-sm font-medium text-neutral-900">No classrooms yet</h3>
                            <p className="text-xs text-neutral-500 mt-1 max-w-sm mx-auto">Create your first classroom to start monitoring sensor data and student attention.</p>
                        </div>
                    ) : (
                        <div className="divide-y divide-neutral-100">
                            {classrooms.map((room) => (
                                <div key={room.id} className="p-4 flex items-center justify-between hover:bg-neutral-50 transition-colors group">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 border border-indigo-100">
                                            <LayoutGrid size={20} />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-medium text-neutral-900">{room.name}</h4>
                                            <p className="text-xs text-neutral-500">
                                                ID: <span className="font-mono text-[10px]">{room.id.split('-')[0]}...</span> •
                                                <span className="ml-1">{room.rows} × {room.cols} Grid</span>
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button
                                            onClick={() => handleDeleteClassroom(room.id)}
                                            className="px-3 py-1.5 text-xs font-medium text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-md transition-colors border border-rose-100"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
