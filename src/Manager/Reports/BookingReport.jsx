import React, { useState, useEffect } from 'react';
import { Calendar, Tag, ClipboardList, Download, Filter, Search, MoreVertical, Clock, ChevronLeft, ChevronRight, Eye, Trash2, X, User, MapPin, Activity } from 'lucide-react';
import { getBookings, getBookingStats, deleteBooking, updateBookingStatus } from '../../api/manager/managerApi';
import { exportCSV, exportPDF } from '../../api/manager/managerExport';
import '../../styles/GlobalDesign.css';

const BookingReport = () => {
    const [dateRange, setDateRange] = useState('All');
    const [statusFilter, setStatusFilter] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');
    const [bookings, setBookings] = useState([]);
    const [bookingStats, setBookingStats] = useState({ total: 0, completed: 0, cancelled: 0 });
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalItems, setTotalItems] = useState(0);
    const [showFilters, setShowFilters] = useState(false);
    const [selectedBooking, setSelectedBooking] = useState(null);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const itemsPerPage = 5;

    useEffect(() => {
        loadData();
    }, [dateRange, statusFilter, searchTerm, currentPage]);

    const loadData = async () => {
        setLoading(true);
        const filters = {
            search: searchTerm,
            status: statusFilter === 'All' ? '' : statusFilter,
            dateRange: dateRange
        };

        const [bookingData, statsData] = await Promise.all([
            getBookings({ filters, page: currentPage, limit: itemsPerPage }),
            getBookingStats()
        ]);

        setBookings(bookingData?.data || []);
        setTotalItems(bookingData?.total || 0);
        if (statsData) setBookingStats(statsData);
        setLoading(false);
    };

    const handleExportCSV = () => {
        exportCSV(bookings, 'BookingReport');
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to cancel and remove this booking?')) {
            await deleteBooking(id);
            loadData();
        }
    };

    const handleViewDetails = (booking) => {
        setSelectedBooking(booking);
        setIsViewModalOpen(true);
    };

    const handleExportPDF = () => {
        exportPDF(bookings, 'BookingReport');
    };

    const stats = [
        { label: 'Total Bookings', value: bookingStats.total, icon: ClipboardList, bg: 'bg-indigo-50', color: 'text-indigo-600' },
        { label: 'Completed', value: bookingStats.completed, icon: ClipboardList, bg: 'bg-green-50', color: 'text-green-600' },
        { label: 'Cancelled', value: bookingStats.cancelled, icon: ClipboardList, bg: 'bg-red-50', color: 'text-red-600' },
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
                    <button
                        onClick={handleExportCSV}
                        className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-semibold transition-all shadow-md active:scale-95"
                    >
                        <Download size={18} />
                        Export CSV
                    </button>
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className={`saas-btn p-2 border rounded-lg hover:bg-gray-50 transition-all ${showFilters ? 'bg-indigo-50 border-indigo-200 ring-2 ring-indigo-100' : 'saas-btn-secondary'}`}
                    >
                        <Filter size={18} className={showFilters ? 'text-indigo-600' : 'text-gray-500'} />
                    </button>
                    <button
                        onClick={handleExportPDF}
                        className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-lg text-sm font-semibold transition-all shadow-sm active:scale-95"
                    >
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

            {/* Main Content Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

                {showFilters && (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 mb-6 animate-slide-down">
                        <div className="flex flex-col md:flex-row gap-4 justify-between">
                            <div className="flex flex-wrap gap-4 w-full md:w-auto">
                                <div className="relative">
                                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                    <select
                                        className="saas-select pl-10 h-10 px-4 rounded-lg border-gray-200 text-sm focus:ring-2 focus:ring-indigo-500 bg-gray-50/50"
                                        value={dateRange}
                                        onChange={(e) => { setDateRange(e.target.value); setCurrentPage(1); }}
                                    >
                                        <option value="All">All Time</option>
                                        <option value="Today">Today</option>
                                        <option value="Yesterday">Yesterday</option>
                                        <option value="This Week">This Week</option>
                                        <option value="This Month">This Month</option>
                                    </select>
                                </div>
                                <div className="relative">
                                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                    <select
                                        className="saas-select pl-10 h-10 px-4 rounded-lg border-gray-200 text-sm focus:ring-2 focus:ring-indigo-500 bg-white"
                                        value={statusFilter}
                                        onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
                                    >
                                        <option value="All">All Status</option>
                                        <option value="checked-in">Checked In</option>
                                        <option value="checked-out">Checked Out</option>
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
                                    value={searchTerm}
                                    onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                                />
                            </div>
                        </div>
                    </div>
                )}

                <div className="saas-table-wrapper">
                    <table className="saas-table saas-table-responsive">
                        <thead>
                            <tr>
                                <th>Booking ID</th>
                                <th>Member</th>
                                <th>Booking Type</th>
                                <th>Trainer</th>
                                <th>Time Slot</th>
                                <th>Status</th>
                                <th className="text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {loading ? (
                                <tr>
                                    <td colSpan="7" className="px-6 py-10 text-center">
                                        <div className="flex items-center justify-center gap-2 text-indigo-600">
                                            <div className="w-5 h-5 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                                            <span className="text-sm font-medium">Generating report...</span>
                                        </div>
                                    </td>
                                </tr>
                            ) : bookings.length > 0 ? (
                                bookings.map((row) => (
                                    <tr key={row.id} className="hover:bg-gray-50/80 transition-all duration-200 group">
                                        <td data-label="Booking ID">
                                            <span className="text-sm font-mono text-indigo-600 font-semibold">{row.id || `BK-${row.id}`}</span>
                                        </td>
                                        <td data-label="Member">
                                            <p className="text-sm font-semibold text-gray-800">{row.member || row.memberName}</p>
                                        </td>
                                        <td data-label="Booking Type">
                                            <span className="text-sm text-gray-700">{row.type || (row.classType || 'Personal Training')}</span>
                                        </td>
                                        <td data-label="Trainer">
                                            <span className="text-sm text-gray-600 font-medium">{row.trainer || row.trainerName}</span>
                                        </td>
                                        <td data-label="Time Slot">
                                            <div className="flex items-center gap-2 text-xs text-gray-500">
                                                <Clock size={14} className="text-gray-400" />
                                                {row.slot || row.time}
                                            </div>
                                        </td>
                                        <td data-label="Status">
                                            <span className={`px-2 py-1 rounded-full text-[10px] font-bold border ${row.status === 'checked-in' || row.status === 'Completed'
                                                ? 'bg-green-50 text-green-700 border-green-100'
                                                : row.status === 'Cancelled' ? 'bg-red-50 text-red-700 border-red-100'
                                                    : 'bg-yellow-50 text-yellow-700 border-yellow-100'
                                                }`}>
                                                {row.status}
                                            </span>
                                        </td>
                                        <td data-label="Actions" className="text-right">
                                            <div className="flex items-center justify-end gap-2 md:opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button
                                                    onClick={() => handleViewDetails(row)}
                                                    className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-md transition-all"
                                                    title="View Details"
                                                >
                                                    <Eye size={16} />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(row.id)}
                                                    className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-all"
                                                    title="Cancel Booking"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="7" className="px-6 py-10 text-center text-gray-500 text-sm">
                                        No bookings found for the selected filters.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {!loading && totalItems > 0 && (
                    <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
                        <span className="text-sm text-gray-600">
                            Showing <span className="font-semibold text-gray-900">{(currentPage - 1) * itemsPerPage + 1}</span> to <span className="font-semibold text-gray-900">{Math.min(currentPage * itemsPerPage, totalItems)}</span> of <span className="font-semibold text-gray-900">{totalItems}</span>
                        </span>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                disabled={currentPage === 1}
                                className="p-2 border border-gray-200 rounded-lg bg-white hover:bg-gray-50 text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm transition-all active:scale-95"
                                aria-label="Previous Page"
                            >
                                <ChevronLeft size={20} className="stroke-[2.5]" />
                            </button>
                            <button
                                onClick={() => setCurrentPage(prev => Math.min(prev + 1, Math.ceil(totalItems / itemsPerPage)))}
                                disabled={currentPage === Math.ceil(totalItems / itemsPerPage)}
                                className="p-2 border border-gray-200 rounded-lg bg-white hover:bg-gray-50 text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm transition-all active:scale-95"
                                aria-label="Next Page"
                            >
                                <ChevronRight size={20} className="stroke-[2.5]" />
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* View Booking Modal */}
            {isViewModalOpen && selectedBooking && (
                <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                                <ClipboardList className="text-indigo-600" size={20} />
                                Booking Details
                            </h3>
                            <button onClick={() => setIsViewModalOpen(false)} className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100 transition-all">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="p-8">
                            <div className="flex flex-col items-center mb-8">
                                <div className="h-20 w-20 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-black text-2xl mb-4 shadow-lg ring-4 ring-indigo-50 ring-offset-2">
                                    {(selectedBooking.member || selectedBooking.memberName || 'U').charAt(0)}
                                </div>
                                <h4 className="text-xl font-bold text-gray-900">{selectedBooking.member || selectedBooking.memberName}</h4>
                                <span className="text-xs font-bold px-3 py-1 rounded-full mt-2 uppercase tracking-widest bg-indigo-50 text-indigo-600 border border-indigo-100">
                                    {selectedBooking.type || selectedBooking.classType}
                                </span>
                            </div>

                            <div className="grid grid-cols-2 gap-6 bg-gray-50 p-6 rounded-2xl border border-gray-100">
                                <div className="space-y-1">
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1">
                                        <User size={12} /> Trainer
                                    </p>
                                    <p className="text-sm font-bold text-gray-900">{selectedBooking.trainer || selectedBooking.trainerName}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1">
                                        <Clock size={12} /> Time Slot
                                    </p>
                                    <p className="text-sm font-bold text-gray-900">{selectedBooking.slot || selectedBooking.time}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1">
                                        <Activity size={12} /> Status
                                    </p>
                                    <p className="text-sm font-bold text-gray-900">{selectedBooking.status}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1">
                                        <MapPin size={12} /> Branch
                                    </p>
                                    <p className="text-sm font-bold text-gray-900">Main Facility</p>
                                </div>
                            </div>

                            <div className="mt-6 p-4 bg-blue-50/50 rounded-xl border border-blue-100 flex gap-3 text-sm text-blue-700">
                                <div className="p-1 bg-white rounded-lg h-fit border border-blue-200">
                                    <Calendar size={14} />
                                </div>
                                <p>This booking was scheduled for <span className="font-bold">{selectedBooking.date || 'today'}</span>.</p>
                            </div>
                        </div>
                        <div className="p-6 bg-gray-50 border-t border-gray-100 flex justify-end">
                            <button
                                onClick={() => setIsViewModalOpen(false)}
                                className="px-6 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-xl text-sm font-bold hover:bg-gray-50 transition-all shadow-sm"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BookingReport;
