import React, { useState, useEffect } from 'react';
import { Search, Clock, Users, UserCheck } from 'lucide-react';
import './TailwindFallback.css';

const LiveCheckInMonitor = () => {
    // Mock Data - Real-time feed style
    const [checkIns, setCheckIns] = useState([
        { id: 1, name: 'Alice Johnson', type: 'Member', time: '10:45 AM', status: 'checked-in', avatar: 'A' },
        { id: 2, name: 'Mike Smith', type: 'Staff', time: '10:42 AM', status: 'checked-in', avatar: 'M' },
        { id: 3, name: 'Sarah Connor', type: 'Member', time: '10:30 AM', status: 'checked-out', avatar: 'S' },
        { id: 4, name: 'David Kim', type: 'Member', time: '10:15 AM', status: 'checked-in', avatar: 'D' },
        { id: 5, name: 'Emily White', type: 'Trainer', time: '10:05 AM', status: 'checked-in', avatar: 'E' },
    ]);

    const getStatusBadge = (status) => {
        return status === 'checked-in' ? (
            <span className="managerdashboard-badge badge-green"><span className="badge-dot"></span>Checked In</span>
        ) : (
            <span className="managerdashboard-badge badge-gray">Checked Out</span>
        );
    };

    return (
        <div className="saas-container">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 animate-slide-up">
                <div>
                    <h1 className="text-xl font-bold text-gray-800">Live Check-In Monitor</h1>
                    <p className="text-sm text-gray-500 mt-1">Real-time gym entry and exit logs</p>
                </div>
                <div className="flex gap-4 mt-4 md:mt-0">
                    <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-100 flex items-center gap-3">
                        <div className="p-2 bg-green-50 rounded-full text-green-600">
                            <Users size={18} />
                        </div>
                        <div>
                            <span className="block text-xs text-gray-400 font-semibold uppercase">Currently In</span>
                            <span className="block text-lg font-bold text-gray-800">124</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Live List */}
            <div className="saas-card p-0 overflow-hidden animate-slide-up delay-100">
                <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
                    <h2 className="text-sm font-bold text-gray-600 uppercase tracking-wider flex items-center gap-2">
                        <Clock size={16} /> Latest Activity
                    </h2>
                    <span className="text-xs text-green-600 font-medium animate-pulse">● Live Updating</span>
                </div>
                <div className="saas-table-wrapper">
                    <table className="saas-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Type</th>
                                <th>Time</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {checkIns.map((log) => (
                                <tr key={log.id}>
                                    <td>
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center font-bold text-sm">
                                                {log.avatar}
                                            </div>
                                            <span className="font-medium text-gray-800">{log.name}</span>
                                        </div>
                                    </td>
                                    <td>
                                        <span className={`text-xs font-semibold px-2 py-1 rounded ${log.type === 'Member' ? 'bg-blue-50 text-blue-600' :
                                            log.type === 'Staff' ? 'bg-purple-50 text-purple-600' : 'bg-orange-50 text-orange-600'
                                            }`}>
                                            {log.type}
                                        </span>
                                    </td>
                                    <td className="text-gray-600 font-mono text-sm">{log.time}</td>
                                    <td>{getStatusBadge(log.status)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default LiveCheckInMonitor;
