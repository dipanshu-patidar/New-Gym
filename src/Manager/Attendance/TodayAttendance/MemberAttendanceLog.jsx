import React, { useState } from 'react';
import { Search, Filter, Calendar, User, Download } from 'lucide-react';
import '../TailwindFallback.css';

const MemberAttendanceLog = () => {
    // Mock Data
    const attendanceData = [
        { id: 1, name: 'Alice Johnson', memberId: 'MEM-001', checkIn: '08:00 AM', checkOut: '09:30 AM', status: 'Present' },
        { id: 2, name: 'Bob Williams', memberId: 'MEM-002', checkIn: '09:15 AM', checkOut: '10:45 AM', status: 'Present' },
        { id: 3, name: 'Charlie Brown', memberId: 'MEM-003', checkIn: '-', checkOut: '-', status: 'Absent' },
        { id: 4, name: 'David Miller', memberId: 'MEM-004', checkIn: '06:30 AM', checkOut: '08:00 AM', status: 'Present' },
        { id: 5, name: 'Eva Green', memberId: 'MEM-005', checkIn: '05:00 PM', checkOut: '06:15 PM', status: 'Present' },
    ];

    const getStatusBadge = (status) => {
        return status === 'Present' ? (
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
                    <button className="saas-btn saas-btn-secondary">
                        <Download size={16} className="mr-2" /> Export CSV
                    </button>
                    <button className="saas-btn saas-btn-primary shadow-lg">
                        <Filter size={16} className="mr-2" /> Filters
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
                            placeholder="Search by member name or ID..."
                            className="saas-input pl-10"
                        />
                    </div>
                    <select className="saas-select">
                        <option value="">All Statuses</option>
                        <option value="Present">Present</option>
                        <option value="Absent">Absent</option>
                    </select>
                    <div className="relative">
                        <Calendar size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input type="date" className="saas-input pl-10" />
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="saas-card p-0 overflow-hidden animate-slide-up delay-200">
                <div className="saas-table-wrapper">
                    <table className="saas-table">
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
                            {attendanceData.map((record) => (
                                <tr key={record.id}>
                                    <td>
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
                                                <User size={14} />
                                            </div>
                                            <span className="font-medium text-gray-800">{record.name}</span>
                                        </div>
                                    </td>
                                    <td className="text-gray-500 font-mono text-xs">{record.memberId}</td>
                                    <td className="text-gray-700 text-sm">{record.checkIn}</td>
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

export default MemberAttendanceLog;
