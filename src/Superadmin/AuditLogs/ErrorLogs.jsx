import React, { useState, useEffect } from 'react';
import { Search, AlertTriangle, AlertCircle, FileText, Download } from 'lucide-react';
import { fetchErrorLogs, exportTable, generatePDF } from '../../api/superAdminApi';
import './TailwindFallback.css';

const ErrorLogs = () => {
    const [errorLogs, setErrorLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState({
        search: '',
        severity: '',
        date: ''
    });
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
        const data = await fetchErrorLogs();
        setErrorLogs(data);
        setLoading(false);
    };

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setFilter(prev => ({ ...prev, [name]: value }));
    };

    const handleExport = () => {
        exportTable('Error Logs');
    };

    const handleGeneratePDF = () => {
        generatePDF('Error Logs');
    };

    const filteredLogs = errorLogs.filter(log => {
        const matchesSearch = log.message.toLowerCase().includes(filter.search.toLowerCase()) ||
            log.code.toLowerCase().includes(filter.search.toLowerCase());
        const matchesSeverity = filter.severity === '' || log.severity.toLowerCase() === filter.severity.toLowerCase();
        const matchesDate = filter.date === '' || log.date.includes(filter.date);

        return matchesSearch && matchesSeverity && matchesDate;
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

    const getSeverityBadge = (severity) => {
        const lowerSeverity = severity.toLowerCase();
        switch (lowerSeverity) {
            case 'high':
                return <span className="saas-badge badge-red"><span className="badge-dot"></span>High</span>;
            case 'medium':
                return <span className="saas-badge badge-yellow"><span className="badge-dot"></span>Medium</span>;
            case 'low':
                return <span className="saas-badge badge-green"><span className="badge-dot"></span>Low</span>;
            default:
                return <span className="saas-badge badge-gray">{severity}</span>;
        }
    };

    if (loading) {
        return <div className="p-6 text-center">Loading error logs...</div>;
    }

    return (
        <div className="saas-container">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 animate-slide-up">
                <div>
                    <h1 className="text-xl font-bold text-gray-800">Error Logs</h1>
                    <p className="text-sm text-gray-500 mt-1">Track system errors and exceptions</p>
                </div>
                <div className="flex gap-4 mt-6 md:mt-0">
                    <button
                        onClick={handleGeneratePDF}
                        className="saas-btn saas-btn-secondary"
                    >
                        <FileText size={16} className="mr-2" />
                        <span>PDF Report</span>
                    </button>
                    <button
                        onClick={handleExport}
                        className="saas-btn saas-btn-primary shadow-md hover:shadow-lg transition-all"
                    >
                        <Download size={16} className="mr-2" />
                        <span>Export CSV</span>
                    </button>
                </div>
            </div>

            {/* Filters */}
            <div className="saas-card mb-6 animate-slide-up delay-100">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="relative">
                        <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            name="search"
                            value={filter.search}
                            onChange={handleFilterChange}
                            placeholder="Search error message..."
                            className="saas-input pl-10"
                        />
                    </div>
                    <select
                        name="severity"
                        value={filter.severity}
                        onChange={handleFilterChange}
                        className="saas-select"
                    >
                        <option value="">All Severities</option>
                        <option value="high">High</option>
                        <option value="medium">Medium</option>
                        <option value="low">Low</option>
                    </select>
                    <input
                        type="date"
                        name="date"
                        value={filter.date}
                        onChange={handleFilterChange}
                        className="saas-input"
                    />
                </div>
            </div>

            {/* Logs Table */}
            <div className="saas-card p-0 overflow-hidden animate-slide-up delay-200">
                <div className="saas-table-wrapper">
                    <table className="saas-table saas-table-responsive">
                        <thead>
                            <tr>
                                <th>Error Code</th>
                                <th>Error Message</th>
                                <th>Module</th>
                                <th>Severity</th>
                                <th>Date & Time</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedLogs.length > 0 ? (
                                paginatedLogs.map((log) => (
                                    <tr key={log.id}>
                                        <td data-label="Error Code">
                                            <div className="flex items-center gap-2">
                                                <AlertTriangle
                                                    size={16}
                                                    className={log.severity === 'high' ? 'text-red-500' : 'text-yellow-500'}
                                                />
                                                <span className="font-mono text-xs font-bold text-gray-700">{log.code}</span>
                                            </div>
                                        </td>
                                        <td data-label="Error Message" className="font-medium text-gray-800">{log.message}</td>
                                        <td data-label="Module" className="text-sm text-gray-600">{log.module}</td>
                                        <td data-label="Severity">{getSeverityBadge(log.severity)}</td>
                                        <td data-label="Date & Time" className="text-gray-500 text-sm font-mono">{log.date}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                                        No error logs found matching your filters.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="p-4 border-t border-gray-100 flex justify-between items-center bg-gray-50">
                    <span className="text-sm text-gray-500">
                        {filteredLogs.length > 0 ? (
                            `Showing ${startIndex + 1} to ${Math.min(startIndex + itemsPerPage, filteredLogs.length)} of ${filteredLogs.length} logs`
                        ) : (
                            'No logs'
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
                            disabled={currentPage >= totalPages || totalPages === 0}
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ErrorLogs;
