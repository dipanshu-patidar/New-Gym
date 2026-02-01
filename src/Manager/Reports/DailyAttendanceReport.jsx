import React, { useState } from 'react';
import { Calendar, Users, UserCheck, Download, Filter, Search, MoreVertical } from 'lucide-react';
import '../../styles/GlobalDesign.css';

const DailyAttendanceReport = () => {
    const [selectedDate, setSelectedDate] = useState('2025-10-24');
    const [typeFilter, setTypeFilter] = useState('All');

    // Mock Stats
    const stats = [
        { label: 'Total Attendance', value: '142', icon: Users, bg: 'bg-indigo-50', color: 'text-indigo-600' },
        { label: 'Member Attendance', value: '128', icon: UserCheck, bg: 'bg-green-50', color: 'text-green-600' },
        { label: 'Staff Attendance', value: '14', icon: UserCheck, bg: 'bg-blue-50', color: 'text-blue-600' },
    ];

    // Mock Data
    const attendanceData = [
        { id: 1, name: 'Vikram Malhotra', type: 'Member', checkIn: '08:30 AM', checkOut: '10:00 AM', status: 'Present' },
        { id: 2, name: 'Sarah Smith', type: 'Staff', checkIn: '09:00 AM', checkOut: '05:00 PM', status: 'Present' },
        { id: 3, name: 'Rahul Sharma', type: 'Member', checkIn: '05:30 PM', checkOut: '07:00 PM', status: 'Present' },
        { id: 4, name: 'Emily Brown', type: 'Staff', checkIn: '08:45 AM', checkOut: '04:45 PM', status: 'Present' },
        { id: 5, name: 'Sneha Gupta', type: 'Member', checkIn: '06:00 AM', checkOut: '07:30 AM', status: 'Present' },
    ];

    return (
        <div className="p-6 md:p-8 bg-gray-50 min-h-screen font-sans managerdashboard-dailyattendance">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-xl font-bold text-gray-900 tracking-tight">Daily Attendance Report</h1>
                    <p className="text-sm text-gray-500 mt-1">Detailed breakdown of today's attendance for members and staff.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm font-semibold transition-all shadow-md active:scale-95">
                        <Download size={18} />
                        Export Report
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
                    <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
                        <div className="relative">
                            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="date"
                                className="saas-input pl-10 h-10 px-4 rounded-lg border-gray-200 text-sm focus:ring-2 focus:ring-indigo-500 transition-all bg-gray-50/50"
                                value={selectedDate}
                                onChange={(e) => setSelectedDate(e.target.value)}
                            />
                        </div>
                        <select
                            className="saas-select h-10 px-4 rounded-lg border-gray-200 text-sm focus:ring-2 focus:ring-indigo-500 bg-white"
                            value={typeFilter}
                            onChange={(e) => setTypeFilter(e.target.value)}
                        >
                            <option value="All">All Types</option>
                            <option value="Member">Members</option>
                            <option value="Staff">Staff</option>
                        </select>
                    </div>
                    <div className="relative w-full md:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search by name..."
                            className="saas-input pl-10 h-10 w-full rounded-lg border-gray-200 focus:ring-2 focus:ring-indigo-500 text-sm"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse managerdashboard-dailyattendance-table">
                        <thead className="bg-gray-50/50">
                            <tr>
                                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100">Name</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100">Type</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100">Check-In</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100">Check-Out</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100">Status</th>
                                <th className="px-6 py-4 border-b border-gray-100"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {attendanceData
                                .filter(item => typeFilter === 'All' || item.type === typeFilter)
                                .map((row) => (
                                    <tr key={row.id} className="hover:bg-gray-50/80 transition-all duration-200">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-xs ${row.type === 'Member' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                                                    }`}>
                                                    {row.name.charAt(0)}
                                                </div>
                                                <span className="text-sm font-semibold text-gray-800">{row.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`text-xs font-medium px-2 py-1 rounded-md ${row.type === 'Member' ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'
                                                }`}>
                                                {row.type}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-600">{row.checkIn}</td>
                                        <td className="px-6 py-4 text-sm text-gray-600">{row.checkOut}</td>
                                        <td className="px-6 py-4">
                                            <span className="inline-flex items-center gap-1 text-xs font-bold text-green-600">
                                                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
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

export default DailyAttendanceReport;
