import React, { useState, useEffect } from 'react';
import { Search, AlertTriangle, AlertCircle, FileText, Download } from 'lucide-react';
import { fetchErrorLogs, exportTable } from '../../api/superAdminApi';
import './TailwindFallback.css';

const ErrorLogs = () => {
    const [errorLogs, setErrorLogs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadLogs();
    }, []);

    const loadLogs = async () => {
        setLoading(true);
        const data = await fetchErrorLogs();
        setErrorLogs(data);
        setLoading(false);
    };

    const handleExport = () => {
        exportTable('Error Logs');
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
                    <button className="saas-btn saas-btn-secondary">
                        <FileText size={16} className="mr-2" />
                        <span>PDF Report</span>
                    </button>
                    <button className="saas-btn saas-btn-primary shadow-md hover:shadow-lg transition-all">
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
                            placeholder="Search error message..."
                            className="saas-input pl-10"
                        />
                    </div>
                    <select className="saas-select">
                        <option value="">All Severities</option>
                        <option value="high">High</option>
                        <option value="medium">Medium</option>
                        <option value="low">Low</option>
                    </select>
                    <input type="date" className="saas-input" />
                </div>
            </div>

            {/* Logs Table */}
            <div className="saas-card p-0 overflow-hidden animate-slide-up delay-200">
                <div className="saas-table-wrapper">
                    <table className="saas-table">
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
                            {errorLogs.map((log) => (
                                <tr key={log.id}>
                                    <td>
                                        <div className="flex items-center gap-2">
                                            <AlertTriangle
                                                size={16}
                                                className={log.severity === 'high' ? 'text-red-500' : 'text-yellow-500'}
                                            />
                                            <span className="font-mono text-xs font-bold text-gray-700">{log.code}</span>
                                        </div>
                                    </td>
                                    <td className="font-medium text-gray-800">{log.message}</td>
                                    <td className="text-sm text-gray-600">{log.module}</td>
                                    <td>{getSeverityBadge(log.severity)}</td>
                                    <td className="text-gray-500 text-sm font-mono">{log.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ErrorLogs;
