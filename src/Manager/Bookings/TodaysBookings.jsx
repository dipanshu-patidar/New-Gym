import React, { useState, useEffect } from 'react';
import { Calendar, CheckCircle, Clock, XCircle, Search, Filter, MoreVertical, MapPin, ChevronLeft, ChevronRight } from 'lucide-react';
import { getBookings, getBookingStats, updateBookingStatus } from '../../api/manager/managerApi';
import '../../styles/GlobalDesign.css';

const TodaysBookings = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [bookings, setBookings] = useState([]);
    const [stats, setStats] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalItems, setTotalItems] = useState(0);
    const [showFilters, setShowFilters] = useState(false);
    const itemsPerPage = 5;

    useEffect(() => {
        loadData();
    }, [searchTerm, statusFilter, currentPage]);

    const loadData = async () => {
        setLoading(true);
        const filters = {
            search: searchTerm,
            status: statusFilter === 'All' ? '' : statusFilter
        };
        const [bookingData, statData] = await Promise.all([
            getBookings({ filters, page: currentPage, limit: itemsPerPage }),
            getBookingStats()
        ]);

        setBookings(bookingData?.data || []);
        setTotalItems(bookingData?.total || 0);

        if (statData) {
            setStats([
                { title: "Today's Total", value: (statData.total || 0).toString(), icon: Calendar, color: "text-indigo-600", bg: "bg-indigo-50" },
                { title: "Upcoming", value: (statData.upcoming || 0).toString(), icon: Clock, color: "text-blue-600", bg: "bg-blue-50" },
                { title: "Completed", value: (statData.completed || 0).toString(), icon: CheckCircle, color: "text-green-600", bg: "bg-green-50" },
                { title: "Cancelled", value: (statData.cancelled || 0).toString(), icon: XCircle, color: "text-red-600", bg: "bg-red-50" }
            ]);
        }

        setLoading(false);
    };

    const handleUpdateStatus = async (id, newStatus) => {
        await updateBookingStatus(id, newStatus);
        loadData();
    };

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
                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className={`saas-btn p-2 border rounded-lg hover:bg-gray-50 transition-all ${showFilters ? 'bg-indigo-50 border-indigo-200 ring-2 ring-indigo-100' : 'saas-btn-secondary'}`}
                        >
                            <Filter size={18} className={showFilters ? 'text-indigo-600' : 'text-gray-500'} />
                        </button>
                    </div>
                </div>

                {showFilters && (
                    <div className="px-5 py-4 bg-gray-50/50 border-b border-gray-100 flex flex-wrap gap-4 animate-slide-down">
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest w-full">Advanced Filters</p>
                        {/* You can add more specific filters here if needed, 
                            for now we just show that it's toggleable and moved the status select here or keep it above */}
                        <div className="text-sm text-gray-500 italic">More filters coming soon...</div>
                    </div>
                )}

                <div className="saas-table-wrapper">
                    <table className="saas-table saas-table-responsive">
                        <thead>
                            <tr>
                                <th>Member Name</th>
                                <th>Booking Type</th>
                                <th>Trainer</th>
                                <th>Time Slot</th>
                                <th>Status</th>
                                <th className="text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-100">
                            {loading ? (
                                <tr>
                                    <td colSpan="6" className="px-6 py-10 text-center">
                                        <div className="flex items-center justify-center gap-2 text-indigo-600">
                                            Redacted (2 lines)
                                        </div>
                                    </td>
                                </tr>
                            ) : bookings.length > 0 ? (
                                bookings.map((booking) => (
                                    <tr key={booking.id} className="hover:bg-gray-50 transition-colors group">
                                        <td data-label="Member Name">
                                            <div className="flex items-center gap-3">
                                                <div className="h-8 w-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs">
                                                    {booking.member.charAt(0)}
                                                </div>
                                                <span className="text-sm font-medium text-gray-900">{booking.member}</span>
                                            </div>
                                        </td>
                                        <td data-label="Booking Type">
                                            <span className="text-sm text-gray-700 font-medium">{booking.type}</span>
                                        </td>
                                        <td data-label="Trainer">
                                            <span className="text-sm text-gray-500">{booking.trainer}</span>
                                        </td>
                                        <td data-label="Time Slot">
                                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                                <Clock size={14} className="text-gray-400" />
                                                {booking.slot}
                                            </div>
                                        </td>
                                        <td data-label="Status">
                                            {getStatusBadge(booking.status)}
                                        </td>
                                        <td data-label="Actions" className="text-right">
                                            <div className="flex items-center justify-end gap-2 md:opacity-0 group-hover:opacity-100 transition-opacity">
                                                {booking.status === 'Upcoming' && (
                                                    <button
                                                        onClick={() => handleUpdateStatus(booking.id, 'Completed')}
                                                        className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors"
                                                        title="Mark Completed"
                                                    >
                                                        <CheckCircle size={16} />
                                                    </button>
                                                )}
                                                {booking.status !== 'Cancelled' && (
                                                    <button
                                                        onClick={() => handleUpdateStatus(booking.id, 'Cancelled')}
                                                        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                                                        title="Cancel Booking"
                                                    >
                                                        <XCircle size={16} />
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="px-6 py-10 text-center text-gray-500 text-sm">
                                        No bookings found for today.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {!loading && totalItems > 0 && (
                    <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-between items-center">
                        <span className="text-sm text-gray-600">
                            Showing <span className="font-semibold text-gray-900">{(currentPage - 1) * itemsPerPage + 1}</span> to <span className="font-semibold text-gray-900">{Math.min(currentPage * itemsPerPage, totalItems)}</span> of <span className="font-semibold text-gray-900">{totalItems}</span>
                        </span>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                disabled={currentPage === 1}
                                className="p-2 border border-gray-300 rounded-lg bg-white hover:bg-gray-50 text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm transition-all active:scale-95"
                                aria-label="Previous Page"
                            >
                                <ChevronLeft size={20} className="stroke-[2.5]" />
                            </button>
                            <button
                                onClick={() => setCurrentPage(prev => Math.min(prev + 1, Math.ceil(totalItems / itemsPerPage)))}
                                disabled={currentPage === Math.ceil(totalItems / itemsPerPage)}
                                className="p-2 border border-gray-300 rounded-lg bg-white hover:bg-gray-50 text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm transition-all active:scale-95"
                                aria-label="Next Page"
                            >
                                <ChevronRight size={20} className="stroke-[2.5]" />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TodaysBookings;
