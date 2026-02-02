import React, { useState, useEffect } from 'react';
import { Search, Calendar, Filter, Download } from 'lucide-react';
import { fetchActivityLogs, exportTable } from '../../api/superAdminApi';
import './TailwindFallback.css';

const ActivityLogs = () => {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState({
        search: '',
        module: '',
        date: ''
    });
    const [showFilters, setShowFilters] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    useEffect(() => {
        loadLogs();
    }, []);

    useEffect(() => {
        setCurrentPage(1);
    }, [filter]);

    const loadLogs = async () => {
        setLoading(true);
        const data = await fetchActivityLogs();
        setLogs(data);
        setLoading(false);
    };

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setFilter(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleExport = () => {
        exportTable('Activity Logs');
    };

    const filteredLogs = logs.filter(log => {
        const matchesSearch = log.user.toLowerCase().includes(filter.search.toLowerCase()) ||
            log.action.toLowerCase().includes(filter.search.toLowerCase());
        const matchesModule = filter.module === '' || log.module.toLowerCase() === filter.module.toLowerCase();
        const matchesDate = filter.date === '' || log.date.includes(filter.date);

        return matchesSearch && matchesModule && matchesDate;
    });

    const totalPages = Math.ceil(filteredLogs.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedLogs = filteredLogs.slice(startIndex, startIndex + itemsPerPage);

    const handlePrevPage = () => {
        if (currentPage > 1) setCurrentPage(currentPage - 1);
    };

    const handleNextPage = () => {
        if (currentPage < totalPages) setCurrentPage(currentPage + 1);
    };

    const handlePageClick = (page) => {
        setCurrentPage(page);
    };

    if (loading) {
        return <div className="p-6 text-center">Loading activity logs...</div>;
    }

    return (
        <div className="saas-container">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 animate-slide-up">
                <div>
                    <h1 className="text-xl font-bold text-gray-800">Activity Logs</h1>
                    <p className="text-sm text-gray-500 mt-1">Track user actions and system changes</p>
                </div>
                <div className="flex gap-3 mt-4 md:mt-0">
                    <button
                        onClick={handleExport}
                        className="saas-btn saas-btn-secondary"
                    >
                        <Download size={16} className="mr-2" /> Export
                    </button>
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className={`saas-btn shadow-lg ${showFilters ? 'saas-btn-secondary' : 'saas-btn-primary'}`}
                    >
                        <Filter size={16} className="mr-2" /> {showFilters ? 'Hide Filters' : 'Filter'}
                    </button>
                </div>
            </div>

            {/* Filters */}
            {showFilters && (
                <div className="saas-card mb-6 animate-slide-up">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="relative">
                            <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                name="search"
                                value={filter.search}
                                onChange={handleFilterChange}
                                placeholder="Search by user or action..."
                                className="saas-input pl-10"
                            />
                        </div>
                        <select
                            name="module"
                            value={filter.module}
                            onChange={handleFilterChange}
                            className="saas-select"
                        >
                            <option value="">All Modules</option>
                            <option value="General Settings">Settings</option>
                            <option value="Member Management">Members</option>
                            <option value="Payments">Payments</option>
                            <option value="Auth">Auth</option>
                            <option value="Plans">Plans</option>
                            <option value="Reports">Reports</option>
                        </select>
                        <div className="relative">
                            <Calendar size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            <input
                                type="date"
                                name="date"
                                value={filter.date}
                                onChange={handleFilterChange}
                                className="saas-input pl-10"
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* Logs Table */}
            <div className="saas-card p-0 overflow-hidden animate-slide-up delay-200">
                <div className="saas-table-wrapper">
                    <table className="saas-table saas-table-responsive">
                        <thead>
                            <tr>
                                <th>User Name</th>
                                <th>Action</th>
                                <th>Module</th>
                                <th>Date & Time</th>
                                <th>IP Address</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedLogs.map((log) => (
                                <tr key={log.id}>
                                    <td data-label="User Name">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">
                                                {log.user.charAt(0)}
                                            </div>
                                            <span className="font-medium text-gray-800">{log.user}</span>
                                        </div>
                                    </td>
                                    <td data-label="Action">
                                        <span className="font-medium text-gray-700">{log.action}</span>
                                    </td>
                                    <td data-label="Module">
                                        <span className="saas-badge badge-gray">{log.module}</span>
                                    </td>
                                    <td data-label="Date & Time" className="text-gray-600 text-sm">{log.date}</td>
                                    <td data-label="IP Address" className="font-mono text-xs text-gray-500">{log.ip}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="p-4 border-t border-gray-100 flex justify-between items-center bg-gray-50">
                    <span className="text-sm text-gray-500">
                        {filteredLogs.length > 0 ? (
                            `Showing ${startIndex + 1} to ${Math.min(startIndex + itemsPerPage, filteredLogs.length)} of ${filteredLogs.length} logs`
                        ) : (
                            'No logs found'
                        )}
                    </span>
                    <div className="flex gap-2">
                        <button
                            className="saas-btn saas-btn-secondary py-1 px-3 text-xs disabled:opacity-50"
                            onClick={handlePrevPage}
                            disabled={currentPage === 1}
                        >
                            Previous
                        </button>
                        {[...Array(totalPages)].map((_, index) => (
                            <button
                                key={index + 1}
                                className={`saas-btn py-1 px-3 text-xs transition-colors ${currentPage === index + 1 ? 'saas-btn-primary' : 'saas-btn-secondary'}`}
                                onClick={() => handlePageClick(index + 1)}
                            >
                                {index + 1}
                            </button>
                        ))}
                        <button
                            className="saas-btn saas-btn-secondary py-1 px-3 text-xs disabled:opacity-50"
                            onClick={handleNextPage}
                            disabled={currentPage >= totalPages}
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ActivityLogs;
