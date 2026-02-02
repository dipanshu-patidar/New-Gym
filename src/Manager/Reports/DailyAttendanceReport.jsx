import React, { useState, useEffect } from 'react';
import { Calendar, Users, UserCheck, Download, Filter, Search, MoreVertical, ChevronLeft, ChevronRight, Eye, Trash2, X, Clock, MapPin, Smartphone } from 'lucide-react';
import { getCheckIns, getAttendanceStats, deleteCheckIn } from '../../api/manager/managerApi';
import { exportCSV } from '../../api/manager/managerExport';
import '../../styles/GlobalDesign.css';

const DailyAttendanceReport = () => {
    const [selectedDate, setSelectedDate] = useState('2024-03-15');
    const [typeFilter, setTypeFilter] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');
    const [attendance, setAttendance] = useState([]);
    const [attendanceStats, setAttendanceStats] = useState({ totalToday: 0, membersToday: 0, staffToday: 0 });
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalItems, setTotalItems] = useState(0);
    const [showFilters, setShowFilters] = useState(false);
    const [selectedEntry, setSelectedEntry] = useState(null);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const itemsPerPage = 5;

    useEffect(() => {
        loadData();
    }, [selectedDate, typeFilter, searchTerm, currentPage]);

    const loadData = async () => {
        setLoading(true);
        const filters = {
            search: searchTerm,
            type: typeFilter === 'All' ? '' : typeFilter,
            date: selectedDate
        };

        const [attendanceData, statsData] = await Promise.all([
            getCheckIns({ filters, page: currentPage, limit: itemsPerPage }),
            getAttendanceStats()
        ]);

        setAttendance(attendanceData?.data || []);
        setTotalItems(attendanceData?.total || 0);
        if (statsData) setAttendanceStats(statsData);
        setLoading(false);
    };

    const handleExport = () => {
        exportCSV(attendance, 'DailyAttendanceReport');
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to remove this attendance record?')) {
            await deleteCheckIn(id);
            loadData();
        }
    };

    const handleViewDetails = (entry) => {
        setSelectedEntry(entry);
        setIsViewModalOpen(true);
    };

    const stats = [
        { label: 'Total Attendance', value: attendanceStats.totalToday, icon: Users, bg: 'bg-indigo-50', color: 'text-indigo-600' },
        { label: 'Member Attendance', value: attendanceStats.membersToday, icon: UserCheck, bg: 'bg-green-50', color: 'text-green-600' },
        { label: 'Staff Attendance', value: attendanceStats.staffToday, icon: UserCheck, bg: 'bg-blue-50', color: 'text-blue-600' },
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
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className={`saas-btn p-2 border rounded-lg hover:bg-gray-50 transition-all ${showFilters ? 'bg-indigo-50 border-indigo-200 ring-2 ring-indigo-100' : 'saas-btn-secondary'}`}
                    >
                        <Filter size={18} className={showFilters ? 'text-indigo-600' : 'text-gray-500'} />
                    </button>
                    <button
                        onClick={handleExport}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm font-semibold transition-all shadow-md active:scale-95"
                    >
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

            {/* Main Content Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                {showFilters && (
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6 animate-slide-down">
                        <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
                            <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
                                <div className="relative">
                                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                    <input
                                        type="date"
                                        className="saas-input pl-10 h-10 px-4 rounded-lg border-gray-200 text-sm focus:ring-2 focus:ring-indigo-500 transition-all bg-gray-50/50"
                                        value={selectedDate}
                                        onChange={(e) => { setSelectedDate(e.target.value); setCurrentPage(1); }}
                                    />
                                </div>
                                <select
                                    className="saas-select h-10 px-4 rounded-lg border-gray-200 text-sm focus:ring-2 focus:ring-indigo-500 bg-white"
                                    value={typeFilter}
                                    onChange={(e) => { setTypeFilter(e.target.value); setCurrentPage(1); }}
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
                                <th>Name</th>
                                <th>Type</th>
                                <th>Check-In</th>
                                <th>Check-Out</th>
                                <th>Status</th>
                                <th className="text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {loading ? (
                                <tr>
                                    <td colSpan="6" className="px-6 py-10 text-center text-sm text-gray-500">
                                        Loading report...
                                    </td>
                                </tr>
                            ) : attendance.length > 0 ? (
                                attendance.map((row) => (
                                    <tr key={row.id} className="hover:bg-gray-50/80 transition-all duration-200 group">
                                        <td data-label="Name">
                                            <div className="flex items-center gap-3">
                                                <div className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-xs ${row.type === 'Member' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                                                    }`}>
                                                    {row.name.charAt(0)}
                                                </div>
                                                <span className="text-sm font-semibold text-gray-800">{row.name}</span>
                                            </div>
                                        </td>
                                        <td data-label="Type">
                                            <span className={`text-xs font-medium px-2 py-1 rounded-md ${row.type === 'Member' ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'
                                                }`}>
                                                {row.type}
                                            </span>
                                        </td>
                                        <td data-label="Check-In">
                                            <span className="text-sm text-gray-600">{row.time || row.checkIn}</span>
                                        </td>
                                        <td data-label="Check-Out">
                                            <span className="text-sm text-gray-600">{row.checkOut || '-'}</span>
                                        </td>
                                        <td data-label="Status">
                                            <span className="inline-flex items-center gap-1 text-xs font-bold text-green-600">
                                                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                                                {row.status === 'checked-in' ? 'Present' : (row.status === 'checked-out' ? 'Present' : row.status)}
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
                                                    title="Delete Record"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="px-6 py-10 text-center text-gray-500 text-sm">
                                        No attendance records found for this date.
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

            {/* View Details Modal */}
            {isViewModalOpen && selectedEntry && (
                <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                                <Users className="text-indigo-600" size={20} />
                                Attendance Details
                            </h3>
                            <button onClick={() => setIsViewModalOpen(false)} className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100 transition-all">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="p-8">
                            <div className="flex flex-col items-center mb-8">
                                <div className={`h-20 w-20 rounded-full flex items-center justify-center font-black text-2xl mb-4 shadow-lg ring-4 ring-offset-2 ${selectedEntry.type === 'Member' ? 'bg-green-100 text-green-700 ring-green-50' : 'bg-blue-100 text-blue-700 ring-blue-50'
                                    }`}>
                                    {selectedEntry.name.charAt(0)}
                                </div>
                                <h4 className="text-xl font-bold text-gray-900">{selectedEntry.name}</h4>
                                <span className={`text-xs font-bold px-3 py-1 rounded-full mt-2 uppercase tracking-widest ${selectedEntry.type === 'Member' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                                    }`}>
                                    {selectedEntry.type}
                                </span>
                            </div>

                            <div className="grid grid-cols-2 gap-8 bg-gray-50 p-6 rounded-2xl border border-gray-100">
                                <div className="space-y-1">
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1">
                                        <Clock size={12} /> Check-In
                                    </p>
                                    <p className="text-sm font-bold text-gray-900">{selectedEntry.time || selectedEntry.checkIn || '-'}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1">
                                        <Clock size={12} /> Check-Out
                                    </p>
                                    <p className="text-sm font-bold text-gray-900">{selectedEntry.checkOut || '-'}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1">
                                        <Smartphone size={12} /> Device Info
                                    </p>
                                    <p className="text-sm font-bold text-gray-900">Entrance Kiosk A</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1">
                                        <MapPin size={12} /> Branch
                                    </p>
                                    <p className="text-sm font-bold text-gray-900">Main Location</p>
                                </div>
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

export default DailyAttendanceReport;
