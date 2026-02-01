import React, { useState } from 'react';
import { Search, Filter, Calendar, Briefcase, Download } from 'lucide-react';
import '../TailwindFallback.css';

const StaffAttendanceLog = () => {
    // Mock Data
    const staffData = [
        { id: 1, name: 'Mike Smith', role: 'Trainer', shift: 'Morning', checkIn: '06:00 AM', checkOut: '02:00 PM', status: 'On Time' },
        { id: 2, name: 'Sarah Connor', role: 'Receptionist', shift: 'Morning', checkIn: '06:15 AM', checkOut: '02:15 PM', status: 'Late' },
        { id: 3, name: 'John Doe', role: 'Cleaner', shift: 'Evening', checkIn: '-', checkOut: '-', status: 'Absent' },
        { id: 4, name: 'Emily White', role: 'Trainer', shift: 'Evening', checkIn: '02:00 PM', checkOut: '10:00 PM', status: 'On Time' },
        { id: 5, name: 'David Kim', role: 'Manager', shift: 'General', checkIn: '09:00 AM', checkOut: '06:00 PM', status: 'On Time' },
    ];

    const getStatusBadge = (status) => {
        switch (status) {
            case 'On Time':
                return <span className="managerdashboard-badge badge-green">On Time</span>;
            case 'Late':
                return <span className="managerdashboard-badge badge-yellow">Late</span>;
            case 'Absent':
                return <span className="managerdashboard-badge badge-red">Absent</span>;
            default:
                return <span className="managerdashboard-badge badge-gray">{status}</span>;
        }
    };

    return (
        <div className="saas-container">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 animate-slide-up">
                <div>
                    <h1 className="text-xl font-bold text-gray-800">Staff Attendance Log</h1>
                    <p className="text-sm text-gray-500 mt-1">Track staff shifts and punctuality</p>
                </div>
                <div className="flex gap-3 mt-4 md:mt-0">
                    <button className="saas-btn saas-btn-secondary">
                        <Download size={16} className="mr-2" /> Export Report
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
                            placeholder="Search staff name..."
                            className="saas-input pl-10"
                        />
                    </div>
                    <select className="saas-select">
                        <option value="">All Roles</option>
                        <option value="Trainer">Trainer</option>
                        <option value="Receptionist">Receptionist</option>
                        <option value="Manager">Manager</option>
                    </select>
                    <select className="saas-select">
                        <option value="">All Statuses</option>
                        <option value="On Time">On Time</option>
                        <option value="Late">Late</option>
                        <option value="Absent">Absent</option>
                    </select>
                </div>
            </div>

            {/* Table */}
            <div className="saas-card p-0 overflow-hidden animate-slide-up delay-200">
                <div className="saas-table-wrapper">
                    <table className="saas-table">
                        <thead>
                            <tr>
                                <th>Staff Name</th>
                                <th>Role</th>
                                <th>Shift Time</th>
                                <th>Check-In</th>
                                <th>Check-Out</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {staffData.map((record) => (
                                <tr key={record.id}>
                                    <td>
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center">
                                                <Briefcase size={14} />
                                            </div>
                                            <span className="font-medium text-gray-800">{record.name}</span>
                                        </div>
                                    </td>
                                    <td className="text-gray-600 text-sm">{record.role}</td>
                                    <td className="text-gray-500 text-sm">{record.shift}</td>
                                    <td className="text-gray-700 text-sm font-medium">{record.checkIn}</td>
                                    <td className="text-gray-700 text-sm">{record.checkOut}</td>
                                    <td>{getStatusBadge(record.status)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default StaffAttendanceLog;
