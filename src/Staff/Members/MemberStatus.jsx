import React, { useState } from 'react';
import { Users, UserCheck, UserX, AlertCircle, Filter, Search, ChevronRight } from 'lucide-react';
import '../../styles/GlobalDesign.css';

const MemberStatus = () => {
    const [statusFilter, setStatusFilter] = useState('All');

    const stats = [
        { label: 'Total Members', value: '1,248', icon: Users, bg: 'bg-indigo-50', color: 'text-indigo-600' },
        { label: 'Active', value: '1,056', icon: UserCheck, bg: 'bg-green-50', color: 'text-green-600' },
        { label: 'Expired', value: '124', icon: AlertCircle, bg: 'bg-red-50', color: 'text-red-600' },
        { label: 'Inactive', value: '68', icon: UserX, bg: 'bg-gray-100', color: 'text-gray-600' },
    ];

    const members = [
        { id: 1, name: 'Rahul Sharma', plan: 'Gold Monthly', status: 'Active', expiry: '2025-12-30' },
        { id: 2, name: 'Vikram Malhotra', plan: 'Platinum Annual', status: 'Active', expiry: '2026-05-15' },
        { id: 3, name: 'Amit Verma', plan: 'Silver Monthly', status: 'Expired', expiry: '2025-01-15' },
        { id: 4, name: 'Sneha Gupta', plan: 'Gold Monthly', status: 'Inactive', expiry: '2024-11-20' },
    ];

    const getStatusBadge = (status) => {
        switch (status) {
            case 'Active': return <span className="px-2.5 py-1 rounded-full text-[10px] font-black bg-green-100 text-green-700">ACTIVE</span>;
            case 'Inactive': return <span className="px-2.5 py-1 rounded-full text-[10px] font-black bg-gray-100 text-gray-600">INACTIVE</span>;
            case 'Expired': return <span className="px-2.5 py-1 rounded-full text-[10px] font-black bg-red-100 text-red-700">EXPIRED</span>;
            default: return null;
        }
    };

    return (
        <div className="p-6 md:p-8 bg-gray-50 min-h-screen font-sans staffdashboard-memberstatus">
            <div className="mb-8">
                <h1 className="text-xl font-bold text-gray-900 tracking-tight">Member Status</h1>
                <p className="text-sm text-gray-500 mt-1">Overview of membership distributions and current validity status.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-all duration-300 staffdashboard-memberstatus-card active:scale-[0.98]">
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

            {/* Table Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-50 flex flex-col md:flex-row gap-4 items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Filter size={18} className="text-indigo-500" />
                        <select
                            className="saas-select h-10 px-4 rounded-lg border-gray-200 text-xs font-bold focus:ring-2 focus:ring-indigo-500 bg-white"
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="All">All Statuses</option>
                            <option value="Active">Active Only</option>
                            <option value="Expired">Expired Only</option>
                            <option value="Inactive">Inactive Only</option>
                        </select>
                    </div>
                    <div className="relative w-full md:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                        <input
                            type="text"
                            placeholder="Find member..."
                            className="saas-input pl-10 h-10 w-full rounded-lg border-gray-200 text-xs font-medium"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-gray-50/50">
                            <tr>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Member Name</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Plan</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Status</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Expiry Date</th>
                                <th className="px-6 py-4 border-b border-gray-100 text-right"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {members.map((row) => (
                                <tr key={row.id} className="hover:bg-gray-50 transition-all cursor-pointer group">
                                    <td className="px-6 py-4">
                                        <p className="text-sm font-bold text-gray-800 tracking-tight group-hover:text-indigo-600 transition-colors">{row.name}</p>
                                    </td>
                                    <td className="px-6 py-4">
                                        <p className="text-xs font-semibold text-gray-500">{row.plan}</p>
                                    </td>
                                    <td className="px-6 py-4">
                                        {getStatusBadge(row.status)}
                                    </td>
                                    <td className="px-6 py-4">
                                        <p className={`text-xs font-bold ${row.status === 'Expired' ? 'text-red-500' : 'text-gray-600'}`}>
                                            {row.expiry}
                                        </p>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <ChevronRight size={18} className="text-gray-300 group-hover:text-indigo-400 transition-all ml-auto" />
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

export default MemberStatus;
