import React, { useState } from 'react';
import { Users, UserCheck, UserX, Clock, Filter, ArrowUpRight } from 'lucide-react';
import '../../styles/GlobalDesign.css';

const MemberStatus = () => {
    const [statusFilter, setStatusFilter] = useState('All');

    // Mock Summary Data
    const stats = [
        { title: 'Total Members', value: '1,250', change: '+12%', icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-100' },
        { title: 'Active Members', value: '980', change: '+5%', icon: UserCheck, color: 'text-green-600', bg: 'bg-green-100' },
        { title: 'Expired Members', value: '120', change: '-2%', icon: Clock, color: 'text-red-600', bg: 'bg-red-100' },
        { title: 'Inactive Members', value: '150', change: '+1%', icon: UserX, color: 'text-gray-600', bg: 'bg-gray-100' },
    ];

    // Mock Table Data
    const members = [
        { id: 1, name: 'Alice Johnson', plan: 'Platinum', status: 'Active', expiry: '2025-06-15' },
        { id: 2, name: 'Bob Smith', plan: 'Gold', status: 'Expired', expiry: '2024-01-20' },
        { id: 3, name: 'Charlie Davis', plan: 'Silver', status: 'Inactive', expiry: '2024-11-05' },
        { id: 4, name: 'Diana Prince', plan: 'Platinum', status: 'Active', expiry: '2025-08-30' },
        { id: 5, name: 'Ethan Hunt', plan: 'Gold', status: 'Active', expiry: '2025-02-28' },
    ];

    const filteredMembers = statusFilter === 'All' ? members : members.filter(m => m.status === statusFilter);

    const getStatusColor = (status) => {
        switch (status) {
            case 'Active': return 'bg-green-100 text-green-800';
            case 'Expired': return 'bg-red-100 text-red-800';
            case 'Inactive': return 'bg-gray-100 text-gray-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="p-6 md:p-8 bg-gray-50 min-h-screen font-sans">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-xl font-bold text-gray-900 tracking-tight">Member Status</h1>
                <p className="text-sm text-gray-500 mt-1">Overview of member status and subscription health.</p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, index) => (
                    <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 managerdashboard-memberstatus-card hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 rounded-lg ${stat.bg}`}>
                                <stat.icon className={`w-6 h-6 ${stat.color}`} />
                            </div>
                            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${stat.change.startsWith('+') ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                                {stat.change}
                            </span>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
                        <p className="text-sm text-gray-500 mt-1">{stat.title}</p>
                    </div>
                ))}
            </div>

            {/* Status Table Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-5 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <h2 className="text-lg font-semibold text-gray-800">Status Breakdown</h2>
                    <div className="flex gap-3">
                        {['All', 'Active', 'Expired', 'Inactive'].map((status) => (
                            <button
                                key={status}
                                onClick={() => setStatusFilter(status)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${statusFilter === status
                                        ? 'bg-indigo-50 text-indigo-700 border border-indigo-100'
                                        : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                                    }`}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Member Name</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Membership Plan</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Current Status</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Expiry Date</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-100">
                            {filteredMembers.map((member) => (
                                <tr key={member.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm font-medium text-gray-900">{member.name}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm text-gray-600">{member.plan}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(member.status)}`}>
                                            {member.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {member.expiry}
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
