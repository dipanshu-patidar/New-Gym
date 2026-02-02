import React, { useState, useEffect } from 'react';
import { Search, Filter, Calendar, User, Download, ChevronLeft, ChevronRight } from 'lucide-react';
import { getCheckIns } from '../../../api/manager/managerApi';
import { exportCSV } from '../../../api/manager/managerExport';
import '../TailwindFallback.css';

const MemberAttendanceLog = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [selectedDate, setSelectedDate] = useState('2024-03-15');
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalItems, setTotalItems] = useState(0);
    const [showFilters, setShowFilters] = useState(false);
    const itemsPerPage = 5;

    useEffect(() => {
        loadData();
    }, [searchTerm, statusFilter, selectedDate, currentPage]);

    const loadData = async () => {
        setLoading(true);
        const filters = {
            search: searchTerm,
            status: statusFilter,
            date: selectedDate,
            type: 'Member'
        };
        const result = await getCheckIns({ filters, page: currentPage, limit: itemsPerPage });
        setMembers(result?.data || []);
        setTotalItems(result?.total || 0);
        setLoading(false);
    };

    const handleExport = () => {
        exportCSV(members, 'MemberAttendanceLog');
    };

    const getStatusBadge = (status) => {
        return (status === 'checked-in' || status === 'checked-out' || status === 'Present') ? (
            <span className="managerdashboard-badge badge-green">Present</span>
        ) : (
            <span className="managerdashboard-badge badge-red">Absent</span>
        );
    };

    return (
        <div className="saas-container">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 animate-slide-up">
                <div>
                    <h1 className="text-xl font-bold text-gray-800">Member Attendance Log</h1>
                    <p className="text-sm text-gray-500 mt-1">Daily attendance records for members</p>
                </div>
                <div className="flex gap-3 mt-4 md:mt-0">
                    <button
                        onClick={handleExport}
                        className="saas-btn saas-btn-secondary"
                    >
                        <Download size={16} className="mr-2" /> Export CSV
                    </button>
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className={`saas-btn p-2 border rounded-lg hover:bg-gray-50 transition-all ${showFilters ? 'bg-indigo-50 border-indigo-200 ring-2 ring-indigo-100' : 'saas-btn-secondary'}`}
                    >
                        <Filter size={16} className={showFilters ? 'text-indigo-600' : 'mr-2'} /> Filters
                    </button>
                </div>
            </div>

            {/* Filters */}
            {showFilters && (
                <div className="saas-card mb-6 animate-slide-down">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="relative">
                            <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search by member name or ID..."
                                className="saas-input pl-10"
                                value={searchTerm}
                                onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                            />
                        </div>
                        <select
                            className="saas-select"
                            value={statusFilter}
                            onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
                        >
                            <option value="">All Statuses</option>
                            <option value="checked-in">Checked In</option>
                            <option value="checked-out">Checked Out</option>
                            <option value="Absent">Absent</option>
                        </select>
                        <div className="relative">
                            <Calendar size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            <input
                                type="date"
                                className="saas-input pl-10"
                                value={selectedDate}
                                onChange={(e) => { setSelectedDate(e.target.value); setCurrentPage(1); }}
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* Table */}
            <div className="saas-card p-0 overflow-hidden animate-slide-up delay-200">
                <div className="saas-table-wrapper">
                    <table className="saas-table saas-table-responsive">
                        <thead>
                            <tr>
                                <th>Member Name</th>
                                <th>Membership ID</th>
                                <th>Check-In</th>
                                <th>Check-Out</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-10 text-center text-sm text-gray-500">
                                        Loading attendance logs...
                                    </td>
                                </tr>
                            ) : members.length > 0 ? (
                                members.map((record) => (
                                    <tr key={record.id}>
                                        <td data-label="Member Name">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
                                                    <User size={14} />
                                                </div>
                                                <span className="font-medium text-gray-800">{record.name}</span>
                                            </div>
                                        </td>
                                        <td data-label="Membership ID" className="text-gray-500 font-mono text-xs">{record.memberId}</td>
                                        <td data-label="Check-In" className="text-gray-700 text-sm">{record.time || record.checkIn}</td>
                                        <td data-label="Check-Out" className="text-gray-700 text-sm">{record.checkOut || '-'}</td>
                                        <td data-label="Status">{getStatusBadge(record.status)}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="px-6 py-10 text-center text-sm text-gray-500">
                                        No attendance logs found for this date.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {!loading && totalItems > 0 && (
                    <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
                        <span className="text-sm text-gray-500">
                            Showing <span className="font-semibold text-gray-700">{(currentPage - 1) * itemsPerPage + 1}</span> to <span className="font-semibold text-gray-700">{Math.min(currentPage * itemsPerPage, totalItems)}</span> of <span className="font-semibold text-gray-700">{totalItems}</span>
                        </span>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                disabled={currentPage === 1}
                                className="p-2 border border-gray-200 rounded-lg hover:bg-white disabled:opacity-50 transition-all"
                            >
                                <ChevronLeft size={16} />
                            </button>
                            <button
                                onClick={() => setCurrentPage(prev => Math.min(prev + 1, Math.ceil(totalItems / itemsPerPage)))}
                                disabled={currentPage === Math.ceil(totalItems / itemsPerPage)}
                                className="p-2 border border-gray-200 rounded-lg hover:bg-white disabled:opacity-50 transition-all"
                            >
                                <ChevronRight size={16} />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MemberAttendanceLog;
