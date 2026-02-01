import React, { useState } from 'react';
import { Search, AlertTriangle, AlertCircle, FileText, Download } from 'lucide-react';
import './TailwindFallback.css';

const ErrorLogs = () => {
    // Mock Data
    const errorLogs = [
        { id: 1, code: 'ERR-503', message: 'Service Unavailable', module: 'Payment Gateway', severity: 'high', date: '2024-03-15 11:20 AM' },
        { id: 2, code: 'ERR-400', message: 'Invalid Input Data', module: 'Member Form', severity: 'medium', date: '2024-03-15 10:45 AM' },
        { id: 3, code: 'WARN-102', message: 'Slow Query Execution', module: 'Reports', severity: 'low', date: '2024-03-15 09:30 AM' },
        { id: 4, code: 'ERR-500', message: 'Internal Server Error', module: 'Auth Service', severity: 'high', date: '2024-03-14 02:15 PM' },
        { id: 5, code: 'WARN-201', message: 'Deprecated API Usage', module: 'Integrations', severity: 'low', date: '2024-03-14 01:00 PM' },
    ];

    const getSeverityBadge = (severity) => {
        switch (severity) {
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
