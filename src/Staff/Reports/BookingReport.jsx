import React, { useState } from 'react';
import { ClipboardList, CheckCircle, XCircle, Calendar, Download, Search, Filter, User, FileText } from 'lucide-react';
import '../../styles/GlobalDesign.css';

const BookingReport = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [typeFilter, setTypeFilter] = useState('All');
    const [statusFilter, setStatusFilter] = useState('All');

    // Mock Data
    const bookingStats = [
        { label: 'Total Bookings', value: '84', icon: ClipboardList, bg: 'bg-blue-50', color: 'text-blue-600' },
        { label: 'Completed', value: '72', icon: CheckCircle, bg: 'bg-green-50', color: 'text-green-600' },
        { label: 'Cancelled', value: '12', icon: XCircle, bg: 'bg-red-50', color: 'text-red-600' },
    ];

    const bookings = [
        { id: 'BK-1051', member: 'Rahul Sharma', type: 'Personal Training', trainer: 'Amit Verma', time: '10:00 AM - 11:00 AM', status: 'Completed' },
        { id: 'BK-1052', member: 'Vikram Malhotra', type: 'Yoga Class', trainer: 'Sneha Gupta', time: '08:00 AM - 09:00 AM', status: 'Cancelled' },
        { id: 'BK-1053', member: 'Sneha Gupta', type: 'Personal Training', trainer: 'Amit Verma', time: '05:00 PM - 06:00 PM', status: 'Completed' },
        { id: 'BK-1054', member: 'Priya Singh', type: 'Zumba Class', trainer: 'Sunil Kumar', time: '07:00 PM - 08:00 PM', status: 'Upcoming' },
        { id: 'BK-1055', member: 'Amit Verma', type: 'Yoga Class', trainer: 'Sneha Gupta', time: '06:00 PM - 07:00 PM', status: 'Upcoming' },
    ];

    return (
        <div className="p-6 md:p-8 bg-gray-50 min-h-screen font-sans staffdashboard-reports">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-xl font-bold text-gray-900 tracking-tight">Booking Report</h1>
                    <p className="text-sm text-gray-500 mt-1">Comprehensive overview of class and PT booking analytics.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="h-10 px-4 bg-white border border-gray-200 rounded-lg text-sm font-bold text-gray-700 flex items-center gap-2 hover:bg-gray-50 shadow-sm transition-all">
                        <Download size={16} className="text-blue-500" />
                        Export CSV
                    </button>
                    <button className="h-10 px-4 bg-blue-500 text-white rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-blue-600 shadow-md transition-all">
                        <FileText size={16} />
                        Export PDF
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {bookingStats.map((stat, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-all duration-300">
                        <div className={`p-4 rounded-xl ${stat.bg} ${stat.color}`}>
                            <stat.icon size={24} />
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{stat.label}</p>
                            <p className="text-2xl font-black text-gray-900 leading-tight">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Main Table Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                {/* Filters Section */}
                <div className="p-6 border-b border-gray-50 flex flex-col lg:flex-row gap-4 items-center">
                    <div className="relative flex-1 w-full">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search by ID or Member Name..."
                            className="saas-input pl-10 h-11 w-full rounded-xl border-gray-200 text-sm focus:ring-2 focus:ring-blue-500"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
                        <div className="relative">
                            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                            <select className="saas-select pl-10 h-11 px-6 rounded-xl border-gray-200 text-xs font-bold bg-white focus:ring-2 focus:ring-blue-500 appearance-none min-w-[140px]">
                                <option>Last 30 Days</option>
                                <option>Today</option>
                                <option>This Week</option>
                            </select>
                        </div>
                        <select
                            className="saas-select h-11 px-4 rounded-xl border-gray-200 text-xs font-bold bg-white focus:ring-2 focus:ring-blue-500"
                            value={typeFilter}
                            onChange={(e) => setTypeFilter(e.target.value)}
                        >
                            <option value="All">All Types</option>
                            <option value="Personal Training">Personal Training</option>
                            <option value="Yoga Class">Yoga Class</option>
                            <option value="Zumba Class">Zumba Class</option>
                        </select>
                        <select
                            className="saas-select h-11 px-4 rounded-xl border-gray-200 text-xs font-bold bg-white focus:ring-2 focus:ring-blue-500"
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="All">All Status</option>
                            <option value="Completed">Completed</option>
                            <option value="Upcoming">Upcoming</option>
                            <option value="Cancelled">Cancelled</option>
                        </select>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse staffdashboard-bookingreport-table">
                        <thead className="bg-gray-50/50">
                            <tr>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Booking ID</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Member</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Type</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Trainer</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Time Slot</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100 text-center">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {bookings
                                .filter(b => (typeFilter === 'All' || b.type === typeFilter) && (statusFilter === 'All' || b.status === statusFilter) && b.member.toLowerCase().includes(searchTerm.toLowerCase()))
                                .map((b) => (
                                    <tr key={b.id} className="hover:bg-gray-50 transition-all duration-200 group">
                                        <td className="px-6 py-4 text-xs font-bold text-blue-600">{b.id}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center text-[10px] font-bold text-gray-500">
                                                    {b.member.charAt(0)}
                                                </div>
                                                <span className="text-sm font-bold text-gray-800 tracking-tight">{b.member}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="text-[10px] font-black px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 uppercase">
                                                {b.type}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2 text-xs font-semibold text-gray-600">
                                                <User size={14} className="text-gray-400" />
                                                {b.trainer}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="text-xs font-medium text-gray-500 italic">{b.time}</span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${b.status === 'Completed' ? 'bg-green-100 text-green-700' :
                                                b.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                                                    'bg-blue-100 text-blue-700'
                                                }`}>
                                                {b.status}
                                            </span>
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
