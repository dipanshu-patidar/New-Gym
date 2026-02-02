import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Filter, Calendar as CalendarIcon, Users, User, X, Clock, MapPin } from 'lucide-react';
import { getBookingsByDateRange, createBooking, getMembers } from '../../api/manager/managerApi';
import '../../styles/GlobalDesign.css';

const BookingCalendar = () => {
    const [currentDate, setCurrentDate] = useState(new Date(2024, 2, 1)); // March 2024 (matching mock data dates)
    const [selectedClassType, setSelectedClassType] = useState('All');
    const [bookings, setBookings] = useState({});
    const [loading, setLoading] = useState(true);
    const [calendarView, setCalendarView] = useState('Month');
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [members, setMembers] = useState([]);
    const [newBooking, setNewBooking] = useState({
        member: '',
        memberId: '',
        type: 'Group Class',
        trainer: 'Coach John',
        slot: '09:00 AM - 10:00 AM',
        date: new Date().toISOString().split('T')[0]
    });

    useEffect(() => {
        loadBookings();
    }, [currentDate, selectedClassType]);

    const loadBookings = async () => {
        setLoading(true);
        // Calculate start and end of month
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        const firstDay = new Date(year, month, 1).toISOString();
        const lastDay = new Date(year, month + 1, 0, 23, 59, 59).toISOString();

        const data = await getBookingsByDateRange(firstDay, lastDay);

        // Group by day for the calendar
        const grouped = data.reduce((acc, booking) => {
            const day = new Date(booking.date).getDate();
            if (!acc[day]) acc[day] = [];
            acc[day].push({
                ...booking,
                color: booking.type === 'Group Class' ? 'blue' : 'green'
            });
            return acc;
        }, {});

        setBookings(grouped);
        setLoading(false);
    };

    const loadMembers = async () => {
        const result = await getMembers({ limit: 100 });
        setMembers(result?.data || []);
    };

    const handleCreateBooking = async (e) => {
        e.preventDefault();
        const member = members.find(m => m.name === newBooking.member);
        await createBooking({
            ...newBooking,
            memberId: member?.memberId || `MEM-NEW-${Date.now()}`
        });
        setIsAddModalOpen(false);
        loadBookings();
    };

    const handlePrevMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    };

    const handleNextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };

    // Calendar Grid Logic
    const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
    const startDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
    const paddingDays = Array.from({ length: startDay }, (_, i) => null);
    const calendarGrid = [...paddingDays, ...days];

    const monthName = currentDate.toLocaleString('default', { month: 'long' });
    const year = currentDate.getFullYear();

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
                    <button
                        onClick={() => {
                            loadMembers();
                            setIsAddModalOpen(true);
                        }}
                        className="saas-btn saas-btn-primary shadow-sm bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center"
                    >
                        + New Booking
                    </button>
                </div>
            </div>

            {/* Calendar Card */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-100/80 overflow-hidden transition-all duration-200 hover:shadow-lg hover:shadow-gray-200/50 px-0">
                {/* Calendar Navigation */}
                <div className="p-6 border-b border-gray-100/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-6">
                        <h2 className="text-xl font-bold text-gray-900 tracking-tight">{monthName} {year}</h2>
                        <div className="flex items-center bg-gray-50 p-1 rounded-lg border border-gray-100">
                            <button
                                onClick={handlePrevMonth}
                                className="p-2 hover:bg-white hover:shadow-sm rounded-md transition-all duration-200 text-gray-600 hover:text-indigo-600 group active:scale-95"
                            >
                                <ChevronLeft size={18} />
                            </button>
                            <div className="w-[1px] h-4 bg-gray-200 mx-1"></div>
                            <button
                                onClick={handleNextMonth}
                                className="p-2 hover:bg-white hover:shadow-sm rounded-md transition-all duration-200 text-gray-600 hover:text-indigo-600 group active:scale-95"
                            >
                                <ChevronRight size={18} />
                            </button>
                        </div>
                    </div>
                    <div className="flex items-center gap-1 bg-gray-50 p-1 rounded-xl border border-gray-100 self-start sm:self-center">
                        <button
                            onClick={() => setCalendarView('Month')}
                            className={`px-5 py-2 text-sm font-semibold rounded-lg transition-all ${calendarView === 'Month' ? 'bg-white shadow-sm text-indigo-700 border border-gray-100 ring-1 ring-gray-950/5' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            Month
                        </button>
                        <button
                            onClick={() => setCalendarView('Week')}
                            className={`px-5 py-2 text-sm font-medium rounded-lg transition-all ${calendarView === 'Week' ? 'bg-white shadow-sm text-indigo-700 border border-gray-100 ring-1 ring-gray-950/5' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            Week
                        </button>
                        <button
                            onClick={() => setCalendarView('Day')}
                            className={`px-5 py-2 text-sm font-medium rounded-lg transition-all ${calendarView === 'Day' ? 'bg-white shadow-sm text-indigo-700 border border-gray-100 ring-1 ring-gray-950/5' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            Day
                        </button>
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
                                {day === new Date().getDate() &&
                                    currentDate.getMonth() === new Date().getMonth() &&
                                    currentDate.getFullYear() === new Date().getFullYear() && (
                                        <div className="absolute inset-x-0 top-0 h-[2px] bg-indigo-500 animate-pulse"></div>
                                    )}
                                <span className={`text-sm font-bold flex items-center justify-center w-8 h-8 rounded-full mb-1 transition-all duration-300 ${day === new Date().getDate() &&
                                    currentDate.getMonth() === new Date().getMonth() &&
                                    currentDate.getFullYear() === new Date().getFullYear()
                                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200 scale-110'
                                    : 'text-gray-700 group-hover/cell:text-indigo-600 group-hover/cell:scale-110'
                                    } ${!day ? 'invisible' : ''}`}>
                                    {day}
                                </span>
                                {loading ? (
                                    <div className="flex-1 flex items-center justify-center">
                                        <div className="w-4 h-4 border-2 border-indigo-200 border-t-indigo-500 rounded-full animate-spin"></div>
                                    </div>
                                ) : getDayContent(day)}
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

            {/* Add Booking Modal */}
            {isAddModalOpen && (
                <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden transform animate-in slide-in-from-bottom-4 duration-300">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-indigo-50/30">
                            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                                <CalendarIcon size={20} className="text-indigo-600" />
                                Create New Booking
                            </h2>
                            <button onClick={() => setIsAddModalOpen(false)} className="text-gray-400 hover:text-gray-600 transition-colors">
                                <X size={24} />
                            </button>
                        </div>
                        <form onSubmit={handleCreateBooking} className="p-6 space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Select Member</label>
                                <select
                                    required
                                    className="saas-select w-full h-11 rounded-xl border-gray-200 focus:ring-2 focus:ring-indigo-500 text-sm"
                                    value={newBooking.member}
                                    onChange={(e) => setNewBooking({ ...newBooking, member: e.target.value })}
                                >
                                    <option value="">Select a member</option>
                                    {members.map(m => (
                                        <option key={m.id} value={m.name}>{m.name} ({m.memberId})</option>
                                    ))}
                                </select>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Booking Type</label>
                                    <select
                                        className="saas-select w-full h-11 rounded-xl border-gray-200 focus:ring-2 focus:ring-indigo-500 text-sm"
                                        value={newBooking.type}
                                        onChange={(e) => setNewBooking({ ...newBooking, type: e.target.value })}
                                    >
                                        <option value="Group Class">Group Class</option>
                                        <option value="Personal Training">Personal Training</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Trainer</label>
                                    <input
                                        required
                                        type="text"
                                        className="saas-input w-full h-11 rounded-xl border-gray-200 focus:ring-2 focus:ring-indigo-500 text-sm"
                                        value={newBooking.trainer}
                                        onChange={(e) => setNewBooking({ ...newBooking, trainer: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Date</label>
                                    <input
                                        required
                                        type="date"
                                        className="saas-input w-full h-11 rounded-xl border-gray-200 focus:ring-2 focus:ring-indigo-500 text-sm"
                                        value={newBooking.date}
                                        onChange={(e) => setNewBooking({ ...newBooking, date: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Time Slot</label>
                                    <input
                                        required
                                        type="text"
                                        className="saas-input w-full h-11 rounded-xl border-gray-200 focus:ring-2 focus:ring-indigo-500 text-sm"
                                        placeholder="e.g. 10:00 AM - 11:00 AM"
                                        value={newBooking.slot}
                                        onChange={(e) => setNewBooking({ ...newBooking, slot: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="pt-4 flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => setIsAddModalOpen(false)}
                                    className="flex-1 px-4 py-2.5 border border-gray-200 text-gray-700 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-all"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 px-4 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 shadow-md shadow-indigo-200 transition-all"
                                >
                                    Create Booking
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BookingCalendar;
