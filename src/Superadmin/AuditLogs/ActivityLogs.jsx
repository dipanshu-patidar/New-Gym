import React, { useState } from 'react';
import { Search, Calendar, Filter, Download } from 'lucide-react';
import './TailwindFallback.css';

const ActivityLogs = () => {
    const [filter, setFilter] = useState({
        user: '',
        module: '',
        date: ''
    });

    // Mock Data
    const logs = [
        { id: 1, user: 'Admin User', action: 'Updated Settings', module: 'General Settings', date: '2024-03-15 10:30 AM', ip: '192.168.1.1' },
        { id: 2, user: 'John Doe', action: 'Added Member', module: 'Member Management', date: '2024-03-15 09:15 AM', ip: '192.168.1.25' },
        { id: 3, user: 'Jane Smith', action: 'Deleted Invoice', module: 'Payments', date: '2024-03-14 04:45 PM', ip: '192.168.1.4' },
        { id: 4, user: 'Admin User', action: 'Login', module: 'Auth', date: '2024-03-14 09:00 AM', ip: '192.168.1.1' },
        { id: 5, user: 'Manager Bob', action: 'Updated Hardware', module: 'Hardware Settings', date: '2024-03-13 02:20 PM', ip: '192.168.1.10' },
    ];

    return (
        <div className="saas-container">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 animate-slide-up">
                <div>
                    <h1 className="text-xl font-bold text-gray-800">Activity Logs</h1>
                    <p className="text-sm text-gray-500 mt-1">Track user actions and system changes</p>
                </div>
                <div className="flex gap-3 mt-4 md:mt-0">
                    <button className="saas-btn saas-btn-secondary">
                        <Download size={16} className="mr-2" /> Export
                    </button>
                    <button className="saas-btn saas-btn-primary shadow-lg">
                        <Filter size={16} className="mr-2" /> Filter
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
                            placeholder="Search by user or action..."
                            className="saas-input pl-10"
                        />
                    </div>
                    <select className="saas-select">
                        <option value="">All Modules</option>
                        <option value="settings">Settings</option>
                        <option value="members">Members</option>
                        <option value="payments">Payments</option>
                    </select>
                    <div className="relative">
                        <Calendar size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                            type="date"
                            className="saas-input pl-10"
                        />
                    </div>
                </div>
            </div>

            {/* Logs Table */}
            <div className="saas-card p-0 overflow-hidden animate-slide-up delay-200">
                <div className="saas-table-wrapper">
                    <table className="saas-table">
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
                            {logs.map((log) => (
                                <tr key={log.id}>
                                    <td>
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">
                                                {log.user.charAt(0)}
                                            </div>
                                            <span className="font-medium text-gray-800">{log.user}</span>
                                        </div>
                                    </td>
                                    <td>
                                        <span className="font-medium text-gray-700">{log.action}</span>
                                    </td>
                                    <td>
                                        <span className="saas-badge badge-gray">{log.module}</span>
                                    </td>
                                    <td className="text-gray-600 text-sm">{log.date}</td>
                                    <td className="font-mono text-xs text-gray-500">{log.ip}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="p-4 border-t border-gray-100 flex justify-between items-center bg-gray-50">
                    <span className="text-sm text-gray-500">Showing 1-5 of 120 logs</span>
                    <div className="flex gap-2">
                        <button className="saas-btn saas-btn-secondary py-1 px-3 text-xs disabled:opacity-50" disabled>Previous</button>
                        <button className="saas-btn saas-btn-secondary py-1 px-3 text-xs">Next</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ActivityLogs;
