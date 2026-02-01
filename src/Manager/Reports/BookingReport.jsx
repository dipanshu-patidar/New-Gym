import React, { useState } from 'react';
import { Calendar, Tag, ClipboardList, Download, Filter, Search, MoreVertical, Clock } from 'lucide-react';
import '../../styles/GlobalDesign.css';

const BookingReport = () => {
    const [dateRange, setDateRange] = useState('Today');
    const [statusFilter, setStatusFilter] = useState('All');

    // Mock Stats
    const stats = [
        { label: 'Total Bookings', value: '384', icon: ClipboardList, bg: 'bg-indigo-50', color: 'text-indigo-600' },
        { label: 'Completed', value: '312', icon: ClipboardList, bg: 'bg-green-50', color: 'text-green-600' },
        { label: 'Cancelled', value: '72', icon: ClipboardList, bg: 'bg-red-50', color: 'text-red-600' },
    ];

    // Mock Data
    const bookingData = [
        { id: 'BK-1001', member: 'Vikram Malhotra', type: 'Personal Training', trainer: 'Coach John', slot: '09:00 AM - 10:00 AM', status: 'Completed' },
        { id: 'BK-1002', member: 'Sarah Smith', type: 'Zumba Fusion', trainer: 'Sarah S.', slot: '10:30 AM - 11:30 AM', status: 'Completed' },
        { id: 'BK-1003', member: 'Rahul Sharma', type: 'HIIT Workout', trainer: 'Coach Mike', slot: '05:00 PM - 06:00 PM', status: 'Cancelled' },
        { id: 'BK-1004', member: 'Emily Brown', type: 'Yoga Basics', trainer: 'Elena V.', slot: '06:30 PM - 07:30 PM', status: 'Completed' },
    ];

    return (
        <div className="p-6 md:p-8 bg-gray-50 min-h-screen font-sans managerdashboard-bookingreport">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-xl font-bold text-gray-900 tracking-tight">Booking Report</h1>
                    <p className="text-sm text-gray-500 mt-1">Analyze class and personal training booking performance.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-semibold transition-all shadow-md active:scale-95">
                        <Download size={18} />
                        Export CSV
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-lg text-sm font-semibold transition-all shadow-sm active:scale-95">
                        <Download size={18} />
                        Export PDF
                    </button>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {stats.map((stat, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-all duration-300">
                        <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                            <stat.icon size={24} />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
                            <p className="text-2xl font-black text-gray-900 leading-tight">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Filters and Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row gap-4 items-center justify-between">
                    <div className="flex flex-wrap gap-4 w-full md:w-auto">
                        <div className="relative">
                            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <select
                                className="saas-select pl-10 h-10 px-4 rounded-lg border-gray-200 text-sm focus:ring-2 focus:ring-indigo-500 bg-gray-50/50"
                                value={dateRange}
                                onChange={(e) => setDateRange(e.target.value)}
                            >
                                <option value="Today">Today</option>
                                <option value="Yesterday">Yesterday</option>
                                <option value="This Week">This Week</option>
                                <option value="This Month">This Month</option>
                                <option value="Custom">Custom Range</option>
                            </select>
                        </div>
                        <div className="relative">
                            <Tag className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <select
                                className="saas-select pl-10 h-10 px-4 rounded-lg border-gray-200 text-sm focus:ring-2 focus:ring-indigo-500 bg-white"
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                            >
                                <option value="All">All Status</option>
                                <option value="Completed">Completed</option>
                                <option value="Cancelled">Cancelled</option>
                            </select>
                        </div>
                    </div>
                    <div className="relative w-full md:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search by ID or member..."
                            className="saas-input pl-10 h-10 w-full rounded-lg border-gray-200 focus:ring-2 focus:ring-indigo-500 text-sm"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse managerdashboard-bookingreport-table">
                        <thead className="bg-gray-50/50">
                            <tr>
                                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100">Booking ID</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100">Member</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100">Booking Type</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100">Trainer</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100">Time Slot</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100">Status</th>
                                <th className="px-6 py-4 border-b border-gray-100"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {bookingData.map((row) => (
                                <tr key={row.id} className="hover:bg-gray-50/80 transition-all duration-200">
                                    <td className="px-6 py-4 text-sm font-mono text-indigo-600 font-semibold">{row.id}</td>
                                    <td className="px-6 py-4">
                                        <p className="text-sm font-semibold text-gray-800">{row.member}</p>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-700">{row.type}</td>
                                    <td className="px-6 py-4 text-sm text-gray-600 font-medium">{row.trainer}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2 text-xs text-gray-500">
                                            <Clock size={14} className="text-gray-400" />
                                            {row.slot}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-[10px] font-bold border ${row.status === 'Completed'
                                                ? 'bg-green-50 text-green-700 border-green-100'
                                                : 'bg-red-50 text-red-700 border-red-100'
                                            }`}>
                                            {row.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-all text-gray-400">
                                            <MoreVertical size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default BookingReport;
