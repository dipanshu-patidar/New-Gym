import React, { useState } from 'react';
import { Users, UserMinus, Clock, Filter, Search } from 'lucide-react';
import '../../styles/GlobalDesign.css';

const TodaysCheckIns = () => {
    const [statusFilter, setStatusFilter] = useState('All');

    // Mock Stats
    const stats = [
        { label: 'Total Check-Ins', value: '86', icon: Users, bg: 'bg-indigo-50', color: 'text-indigo-600' },
        { label: 'Currently Inside', value: '24', icon: Users, bg: 'bg-green-50', color: 'text-green-600' },
        { label: 'Total Check-Outs', value: '62', icon: UserMinus, bg: 'bg-gray-100', color: 'text-gray-600' },
    ];

    // Mock Data
    const history = [
        { id: 1, name: 'Rahul Sharma', in: '09:40 AM', out: '-', status: 'Inside' },
        { id: 2, name: 'Sneha Gupta', in: '09:15 AM', out: '-', status: 'Inside' },
        { id: 3, name: 'Vikram Malhotra', in: '08:30 AM', out: '10:00 AM', status: 'Checked-Out' },
        { id: 4, name: 'Priya Singh', in: '07:00 AM', out: '08:15 AM', status: 'Checked-Out' },
    ];

    return (
        <div className="p-6 md:p-8 bg-gray-50 min-h-screen font-sans staffdashboard-todayscheckins">
            <div className="mb-8">
                <h1 className="text-xl font-bold text-gray-900 tracking-tight">Today Check-Ins</h1>
                <p className="text-sm text-gray-500 mt-1">Real-time overview of attendance activity for today.</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {stats.map((stat, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-all">
                        <div className={`p-4 rounded-xl ${stat.bg} ${stat.color}`}>
                            <stat.icon size={28} />
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{stat.label}</p>
                            <p className="text-2xl font-black text-gray-900 leading-tight">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* History Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-50 flex flex-col md:flex-row gap-4 items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Filter size={18} className="text-gray-400" />
                        <select
                            className="saas-select h-10 px-4 rounded-lg border-gray-200 text-sm focus:ring-2 focus:ring-indigo-500 bg-white"
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="All">All Status</option>
                            <option value="Inside">Inside</option>
                            <option value="Checked-Out">Checked-Out</option>
                        </select>
                    </div>
                    <div className="relative w-full md:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Find member..."
                            className="saas-input pl-10 h-10 w-full rounded-lg border-gray-200 text-sm"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse staffdashboard-todayscheckins-table">
                        <thead className="bg-gray-50/80">
                            <tr>
                                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100">Member Name</th>
                                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100">Check-In</th>
                                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100">Check-Out</th>
                                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100 text-right">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {history
                                .filter(item => statusFilter === 'All' || item.status === statusFilter)
                                .map((row) => (
                                    <tr key={row.id} className="hover:bg-gray-50 group transition-all">
                                        <td className="px-6 py-4">
                                            <span className="text-sm font-bold text-gray-800 tracking-tight">{row.name}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="text-xs font-semibold text-gray-500">{row.in}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="text-xs font-semibold text-gray-500">{row.out}</span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${row.status === 'Inside'
                                                    ? 'bg-green-100 text-green-700'
                                                    : 'bg-gray-100 text-gray-600'
                                                }`}>
                                                {row.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default TodaysCheckIns;
