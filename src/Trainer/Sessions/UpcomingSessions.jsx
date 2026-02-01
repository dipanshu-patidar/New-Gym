import React, { useState } from 'react';
import {
    Clock,
    Users,
    MapPin,
    CheckCircle2,
    Calendar,
    Filter,
    Search,
    ChevronRight,
    ArrowUpRight,
    Bell,
    MoreVertical
} from 'lucide-react';

const UpcomingSessions = () => {
    const [filter, setFilter] = useState('all');

    const sessions = [
        {
            id: 1,
            title: 'CrossFit - Advanced Level',
            time: '07:00 AM - 08:30 AM',
            date: 'Today, Oct 24',
            type: 'Group Class',
            location: 'Main Studio (Floor 1)',
            members: 12,
            maxMembers: 15,
            status: 'Confirmed'
        },
        {
            id: 2,
            title: 'Personal Training: Alex',
            time: '10:00 AM - 11:00 AM',
            date: 'Today, Oct 24',
            type: 'One-on-One',
            location: 'PT Zone',
            members: 1,
            maxMembers: 1,
            status: 'Pending'
        },
        {
            id: 3,
            title: 'HIIT & Mobility',
            time: '05:30 PM - 06:30 PM',
            date: 'Tomorrow, Oct 25',
            type: 'Group Class',
            location: 'Turf Area',
            members: 18,
            maxMembers: 20,
            status: 'Confirmed'
        },
        {
            id: 4,
            title: 'Yoga Flow & Breathwork',
            time: '08:00 AM - 09:30 AM',
            date: 'Mon, Oct 27',
            type: 'Group Class',
            location: 'Zen Room',
            members: 8,
            maxMembers: 12,
            status: 'Confirmed'
        },
    ];

    const getStatusStyle = (status) => {
        switch (status.toLowerCase()) {
            case 'confirmed': return 'bg-green-50 text-green-700 border-green-100';
            case 'pending': return 'bg-amber-50 text-amber-700 border-amber-100';
            default: return 'bg-gray-50 text-gray-700 border-gray-100';
        }
    };

    return (
        <div className="flex flex-col gap-6 animate-in fade-in duration-500 pb-12">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Upcoming Sessions</h1>
                    <p className="text-gray-500 text-sm mt-1">Review your schedule for the next 7 days</p>
                </div>
                <div className="flex items-center gap-2">
                    <button className="relative p-2.5 bg-white border border-gray-200 rounded-xl text-gray-500 hover:text-blue-600 hover:bg-blue-50 transition-all shadow-sm">
                        <Bell size={20} />
                        <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                    </button>
                    <button className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-500 transition-all shadow-lg shadow-blue-200 active:scale-95">
                        Create New Slot
                    </button>
                </div>
            </div>

            {/* Filters Bar */}
            <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm flex flex-col md:flex-row gap-4 items-center">
                <div className="relative flex-1 w-full">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search by session title or member name..."
                        className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                    />
                </div>
                <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto no-scrollbar py-1">
                    {['All', 'Group Class', 'One-on-One'].map((t) => (
                        <button
                            key={t}
                            onClick={() => setFilter(t.toLowerCase())}
                            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${filter === t.toLowerCase()
                                    ? 'bg-gray-900 text-white border-gray-900'
                                    : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'
                                }`}
                        >
                            {t}
                        </button>
                    ))}
                    <div className="h-6 w-px bg-gray-200 mx-2"></div>
                    <button className="p-2 bg-gray-50 text-gray-500 rounded-xl hover:bg-gray-100">
                        <Filter size={18} />
                    </button>
                </div>
            </div>

            {/* Sessions List */}
            {sessions.length > 0 ? (
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                    {sessions.map((session) => (
                        <div key={session.id} className="group bg-white rounded-[32px] border border-gray-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-300 overflow-hidden flex flex-col md:flex-row">
                            {/* Date Badge Side */}
                            <div className="md:w-32 bg-gray-50/50 p-6 flex flex-col items-center justify-center text-center border-b md:border-b-0 md:border-r border-gray-100">
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{session.date.split(',')[0]}</p>
                                <p className="text-2xl font-black text-gray-900">{session.date.split(',')[1].split(' ')[2]}</p>
                                <p className="text-xs font-bold text-gray-500">{session.date.split(',')[1].split(' ')[1]}</p>
                            </div>

                            {/* Content Side */}
                            <div className="flex-1 p-6 flex flex-col justify-between relative">
                                <div className="absolute top-6 right-6 flex items-center gap-2">
                                    <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase border ${getStatusStyle(session.status)}`}>
                                        {session.status}
                                    </span>
                                    <button className="p-1.5 hover:bg-gray-50 rounded-lg text-gray-300 transition-colors">
                                        <MoreVertical size={18} />
                                    </button>
                                </div>

                                <div>
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className={`px-2 py-0.5 rounded-md text-[9px] font-bold uppercase ${session.type === 'One-on-One' ? 'bg-purple-50 text-purple-600' : 'bg-blue-50 text-blue-600'
                                            }`}>
                                            {session.type}
                                        </span>
                                    </div>
                                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-4">{session.title}</h3>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6">
                                        <div className="flex items-center gap-3 text-gray-500">
                                            <div className="p-1.5 bg-gray-50 rounded-lg">
                                                <Clock size={16} className="text-blue-500" />
                                            </div>
                                            <span className="text-xs font-bold">{session.time}</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-gray-500">
                                            <div className="p-1.5 bg-gray-50 rounded-lg">
                                                <MapPin size={16} className="text-orange-400" />
                                            </div>
                                            <span className="text-xs font-bold truncate">{session.location}</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-gray-500">
                                            <div className="p-1.5 bg-gray-50 rounded-lg">
                                                <Users size={16} className="text-purple-400" />
                                            </div>
                                            <span className="text-xs font-bold">{session.members}/{session.maxMembers} Members</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-6 pt-6 border-t border-gray-50 flex items-center justify-between">
                                    <div className="flex -space-x-2">
                                        {[1, 2, 3].map((i) => (
                                            <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-blue-100 flex items-center justify-center text-[10px] font-black text-blue-600">
                                                {String.fromCharCode(64 + i)}
                                            </div>
                                        ))}
                                        <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-[10px] font-black text-gray-500">
                                            +{session.members - 3}
                                        </div>
                                    </div>
                                    <button className="flex items-center gap-1.5 text-xs font-black text-blue-600 hover:text-blue-700 transition-colors">
                                        View Details <ArrowUpRight size={14} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-20 bg-white rounded-[40px] border border-gray-100 shadow-sm border-dashed">
                    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center text-gray-300 mb-6">
                        <Calendar size={40} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">No sessions scheduled</h3>
                    <p className="text-gray-500 mt-2 max-w-xs text-center">Your upcoming sessions will appear here once they are confirmed or booked.</p>
                </div>
            )}
        </div>
    );
};

export default UpcomingSessions;
