import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Filter, Calendar as CalendarIcon, Users, User } from 'lucide-react';
import '../../styles/GlobalDesign.css';

const BookingCalendar = () => {
    const [currentDate, setCurrentDate] = useState(new Date(2025, 9, 24)); // Mocking Oct 24, 2025
    const [selectedClassType, setSelectedClassType] = useState('All');

    // Mock Calendar Data for October 2025 (Starts on Wed)
    const daysInMonth = 31;
    const startDay = 3; // Wednesday
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
    const paddingDays = Array.from({ length: startDay }, (_, i) => null);
    const calendarGrid = [...paddingDays, ...days];

    // Mock Bookings
    const bookings = {
        24: [
            { id: 1, type: 'Group Class', name: 'Zumba Fusion', member: 'Rahul S.', time: '09:00 AM', color: 'blue' },
            { id: 2, type: 'Personal Training', name: 'Leg Day', member: 'Amit V.', time: '11:30 AM', color: 'green' }
        ],
        25: [
            { id: 3, type: 'Group Class', name: 'HIIT Cardio', member: 'Sneha G.', time: '05:00 PM', color: 'blue' }
        ],
        26: [
            { id: 4, type: 'Personal Training', name: 'Yoga Basics', member: 'Priya P.', time: '08:00 AM', color: 'green' }
        ]
    };

    const getDayContent = (day) => {
        if (!day) return null;
        const dayBookings = bookings[day] || [];
        return (
            <div className="flex flex-col gap-1.5 mt-2 overflow-y-auto max-h-[105px] no-scrollbar pr-0.5">
                {dayBookings
                    .filter(b => selectedClassType === 'All' || b.type === selectedClassType)
                    .map((b) => (
                        <div
                            key={b.id}
                            className={`flex flex-col p-2 rounded-lg border shadow-sm transition-all duration-200 hover:shadow-md cursor-pointer group/booking ${b.color === 'blue'
                                ? 'bg-blue-50/60 text-blue-700 border-blue-100/50 hover:bg-blue-100/80 hover:border-blue-200'
                                : 'bg-green-50/60 text-green-700 border-green-100/50 hover:bg-green-100/80 hover:border-green-200'
                                }`}
                            title={`${b.time} - ${b.name} (${b.member})`}
                        >
                            <div className="flex items-center gap-1.5 mb-1 pointer-events-none">
                                <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${b.color === 'blue' ? 'bg-blue-500' : 'bg-green-500'}`}></span>
                                <span className="font-bold tracking-tight uppercase text-[8px] opacity-70 truncate">{b.time}</span>
                            </div>
                            <div className="font-bold text-[10px] leading-tight truncate px-0.5 pointer-events-none text-gray-800">
                                {b.name}
                            </div>
                        </div>
                    ))}
            </div>
        );
    };

    return (
        <div className="p-6 md:p-8 bg-gray-50 min-h-screen font-sans managerdashboard-bookingcalendar">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-xl font-bold text-gray-900 tracking-tight">Booking Calendar</h1>
                    <p className="text-sm text-gray-500 mt-1">Manage class schedules and personal training appointments.</p>
                </div>
                <div className="flex flex-wrap gap-3">
                    <select
                        className="saas-select h-10 text-sm border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 transition-all bg-white px-3"
                        value={selectedClassType}
                        onChange={(e) => setSelectedClassType(e.target.value)}
                    >
                        <option value="All">All Types</option>
                        <option value="Group Class">Group Classes</option>
                        <option value="Personal Training">Personal Training</option>
                    </select>
                    <button className="saas-btn saas-btn-primary shadow-sm bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center">
                        + New Booking
                    </button>
                </div>
            </div>

            {/* Calendar Card */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-100/80 overflow-hidden transition-all duration-200 hover:shadow-lg hover:shadow-gray-200/50 px-0">
                {/* Calendar Navigation */}
                <div className="p-6 border-b border-gray-100/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-6">
                        <h2 className="text-xl font-bold text-gray-900 tracking-tight">October 2025</h2>
                        <div className="flex items-center bg-gray-50 p-1 rounded-lg border border-gray-100">
                            <button className="p-2 hover:bg-white hover:shadow-sm rounded-md transition-all duration-200 text-gray-600 hover:text-indigo-600 group active:scale-95">
                                <ChevronLeft size={18} />
                            </button>
                            <div className="w-[1px] h-4 bg-gray-200 mx-1"></div>
                            <button className="p-2 hover:bg-white hover:shadow-sm rounded-md transition-all duration-200 text-gray-600 hover:text-indigo-600 group active:scale-95">
                                <ChevronRight size={18} />
                            </button>
                        </div>
                    </div>
                    <div className="flex items-center gap-1 bg-gray-50 p-1 rounded-xl border border-gray-100 self-start sm:self-center">
                        <button className="px-5 py-2 text-sm font-semibold rounded-lg bg-white shadow-sm text-indigo-700 border border-gray-100 ring-1 ring-gray-950/5 transition-all">Month</button>
                        <button className="px-5 py-2 text-sm font-medium rounded-lg text-gray-500 hover:text-gray-700 hover:bg-white/50 transition-all">Week</button>
                        <button className="px-5 py-2 text-sm font-medium rounded-lg text-gray-500 hover:text-gray-700 hover:bg-white/50 transition-all">Day</button>
                    </div>
                </div>

                {/* Calendar Grid */}
                <div className="overflow-x-auto">
                    <div className="min-w-[760px] p-6 grid grid-cols-7 gap-px bg-gray-100/50">
                        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                            <div key={day} className="bg-slate-50/80 p-3 text-center text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100">
                                {day}
                            </div>
                        ))}
                        {calendarGrid.map((day, idx) => (
                            <div
                                key={idx}
                                className={`bg-white min-h-[140px] p-4 transition-all duration-200 hover:bg-indigo-50/30 flex flex-col group/cell relative ${day === 24 ? 'bg-indigo-50/20' : ''
                                    }`}
                            >
                                {day === 24 && (
                                    <div className="absolute inset-x-0 top-0 h-[2px] bg-indigo-500 animate-pulse"></div>
                                )}
                                <span className={`text-sm font-bold flex items-center justify-center w-8 h-8 rounded-full mb-1 transition-all duration-300 ${day === 24
                                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200 scale-110'
                                    : 'text-gray-700 group-hover/cell:text-indigo-600 group-hover/cell:scale-110'
                                    } ${!day ? 'invisible' : ''}`}>
                                    {day}
                                </span>
                                {getDayContent(day)}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Legend */}
            <div className="mt-6 flex gap-6 items-center px-2">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                    <span className="text-xs text-gray-600 font-medium">Group Class</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="text-xs text-gray-600 font-medium">Personal Training</span>
                </div>
            </div>
        </div>
    );
};

export default BookingCalendar;
