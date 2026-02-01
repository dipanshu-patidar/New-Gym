import React, { useState } from 'react';
import { Calendar, CheckCircle, Clock, XCircle, Search, Filter, MoreVertical, MapPin } from 'lucide-react';
import '../../styles/GlobalDesign.css';

const TodaysBookings = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');

    // Mock Stats
    const stats = [
        { title: "Today's Total", value: "48", icon: Calendar, color: "text-indigo-600", bg: "bg-indigo-50" },
        { title: "Upcoming", value: "12", icon: Clock, color: "text-blue-600", bg: "bg-blue-50" },
        { title: "Completed", value: "32", icon: CheckCircle, color: "text-green-600", bg: "bg-green-50" },
        { title: "Cancelled", value: "4", icon: XCircle, color: "text-red-600", bg: "bg-red-50" }
    ];

    // Mock Bookings Data
    const bookings = [
        { id: 1, member: 'Vikram Malhotra', type: 'Personal Training', trainer: 'Coach John', slot: '09:00 AM - 10:00 AM', status: 'Completed' },
        { id: 2, member: 'Sneha Gupta', memberId: 'MEM-221', type: 'Zumba Fusion', trainer: 'Sarah S.', slot: '10:30 AM - 11:30 AM', status: 'Completed' },
        { id: 3, member: 'Rahul Sharma', memberId: 'MEM-101', type: 'HIIT Workout', trainer: 'Coach Mike', slot: '05:00 PM - 06:00 PM', status: 'Upcoming' },
        { id: 4, member: 'Priya Singh', memberId: 'MEM-102', type: 'Yoga Basics', trainer: 'Elena V.', slot: '06:30 PM - 07:30 PM', status: 'Upcoming' },
        { id: 5, member: 'Amit Verma', memberId: 'MEM-103', type: 'Leg Day (PT)', trainer: 'Coach John', slot: '07:30 PM - 08:30 PM', status: 'Cancelled' },
    ];

    const getStatusBadge = (status) => {
        switch (status) {
            case 'Upcoming':
                return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200">Upcoming</span>;
            case 'Completed':
                return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 border border-green-200">Completed</span>;
            case 'Cancelled':
                return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 border border-red-200">Cancelled</span>;
            default:
                return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">Unknown</span>;
        }
    };

    return (
        <div className="p-6 md:p-8 bg-gray-50 min-h-screen font-sans managerdashboard-todaysbookings">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-xl font-bold text-gray-900 tracking-tight">Today’s Bookings</h1>
                <p className="text-sm text-gray-500 mt-1">Real-time overview of today's classes and appointments.</p>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-shadow">
                        <div className={`p-3 rounded-lg ${stat.bg}`}>
                            <stat.icon size={24} className={stat.color} />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Table Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-5 border-b border-gray-100 flex flex-col md:flex-row gap-4 justify-between items-center">
                    <div className="relative w-full md:w-80">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search members..."
                            className="saas-input pl-10 h-10 w-full rounded-lg border-gray-300 focus:ring-indigo-500"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex gap-2">
                        <select
                            className="saas-select h-10 px-4 py-2 border rounded-lg text-sm font-medium text-gray-600 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="All">All Status</option>
                            <option value="Upcoming">Upcoming</option>
                            <option value="Completed">Completed</option>
                            <option value="Cancelled">Cancelled</option>
                        </select>
                        <button className="saas-btn saas-btn-secondary p-2 border rounded-lg hover:bg-gray-50">
                            <Filter size={18} className="text-gray-500" />
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 managerdashboard-todaysbookings-table">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Member Name</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Booking Type</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Trainer</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Time Slot</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider"></th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-100">
                            {bookings
                                .filter(b => statusFilter === 'All' || b.status === statusFilter)
                                .map((booking) => (
                                    <tr key={booking.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-3">
                                                <div className="h-8 w-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs">
                                                    {booking.member.charAt(0)}
                                                </div>
                                                <span className="text-sm font-medium text-gray-900">{booking.member}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-700 font-medium">{booking.type}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {booking.trainer}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                                <Clock size={14} className="text-gray-400" />
                                                {booking.slot}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {getStatusBadge(booking.status)}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right">
                                            <button className="p-1 hover:bg-gray-100 rounded-lg">
                                                <MoreVertical size={18} className="text-gray-400" />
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

export default TodaysBookings;
