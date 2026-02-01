import React, { useState } from 'react';
import { Search, Monitor, Server, RefreshCw } from 'lucide-react';
import './TailwindFallback.css';

const HardwareLogs = () => {
    // Mock Data
    const hardwareLogs = [
        { id: 1, name: 'Main Gym Access', type: 'Biometric', status: 'connected', message: 'Device synced successfully', date: '2024-03-15 10:35 AM' },
        { id: 2, name: 'Turnstile A', type: 'Access Controller', status: 'error', message: 'Connection timeout', date: '2024-03-15 09:00 AM' },
        { id: 3, name: 'Reception RFID', type: 'Card Reader', status: 'connected', message: 'Heartbeat received', date: '2024-03-15 08:55 AM' },
        { id: 4, name: 'Locker Controller', type: 'IoT Hub', status: 'disconnected', message: 'Device offline', date: '2024-03-14 11:30 PM' },
        { id: 5, name: 'Main Gym Access', type: 'Biometric', status: 'connected', message: 'User data pushed', date: '2024-03-14 06:15 PM' },
    ];

    const getStatusBadge = (status) => {
        switch (status) {
            case 'connected':
                return <span className="saas-badge badge-green"><span className="badge-dot"></span>Connected</span>;
            case 'disconnected':
                return <span className="saas-badge badge-yellow"><span className="badge-dot"></span>Disconnected</span>;
            case 'error':
                return <span className="saas-badge badge-red"><span className="badge-dot"></span>Error</span>;
            default:
                return <span className="saas-badge badge-gray">{status}</span>;
        }
    };

    return (
        <div className="saas-container">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 animate-slide-up">
                <div>
                    <h1 className="text-xl font-bold text-gray-800">Hardware Logs</h1>
                    <p className="text-sm text-gray-500 mt-1">Monitor device connectivity and events</p>
                </div>
                <button className="saas-btn saas-btn-primary shadow-lg mt-4 md:mt-0">
                    <RefreshCw size={16} className="mr-2" /> Refresh Logs
                </button>
            </div>

            {/* Filters */}
            <div className="saas-card mb-6 animate-slide-up delay-100">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="relative">
                        <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search by device name..."
                            className="saas-input pl-10"
                        />
                    </div>
                    <select className="saas-select">
                        <option value="">All Types</option>
                        <option value="Biometric">Biometric</option>
                        <option value="RFID">RFID</option>
                        <option value="Controller">Controller</option>
                    </select>
                    <select className="saas-select">
                        <option value="">All Statuses</option>
                        <option value="connected">Connected</option>
                        <option value="disconnected">Disconnected</option>
                        <option value="error">Error</option>
                    </select>
                </div>
            </div>

            {/* Logs Table */}
            <div className="saas-card p-0 overflow-hidden animate-slide-up delay-200">
                <div className="saas-table-wrapper">
                    <table className="saas-table">
                        <thead>
                            <tr>
                                <th>Device Name</th>
                                <th>Device Type</th>
                                <th>Status</th>
                                <th>Log Message</th>
                                <th>Date & Time</th>
                            </tr>
                        </thead>
                        <tbody>
                            {hardwareLogs.map((log) => (
                                <tr key={log.id}>
                                    <td>
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded bg-gray-100 flex items-center justify-center text-gray-600">
                                                <Server size={16} />
                                            </div>
                                            <span className="font-medium text-gray-800">{log.name}</span>
                                        </div>
                                    </td>
                                    <td className="text-sm text-gray-600">{log.type}</td>
                                    <td>{getStatusBadge(log.status)}</td>
                                    <td className="text-sm text-gray-700">{log.message}</td>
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

export default HardwareLogs;
