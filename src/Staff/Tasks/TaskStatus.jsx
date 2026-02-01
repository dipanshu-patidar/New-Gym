import React, { useState } from 'react';
import { LayoutGrid, ClipboardList, Activity, CheckCircle, Search, Filter, Clock } from 'lucide-react';
import '../../styles/GlobalDesign.css';

const TaskStatus = () => {
    const stats = [
        { label: 'Total Tasks', value: '32', icon: ClipboardList, bg: 'bg-indigo-50', color: 'text-indigo-600' },
        { label: 'Pending', value: '14', icon: Clock, bg: 'bg-yellow-50', color: 'text-yellow-600' },
        { label: 'In Progress', value: '8', icon: Activity, bg: 'bg-blue-50', color: 'text-blue-600' },
        { label: 'Completed', value: '10', icon: CheckCircle, bg: 'bg-green-50', color: 'text-green-600' },
    ];

    const tasks = [
        { id: 1, title: 'Morning Equipment Check', assignedBy: 'Manager', status: 'In Progress', updated: '2 hours ago' },
        { id: 2, title: 'Process New Enrollments', assignedBy: 'Lead Staff', status: 'Pending', updated: '5 hours ago' },
        { id: 3, title: 'Resolve Billing Dispute - Rahul', assignedBy: 'Manager', status: 'Completed', updated: 'Yesterday' },
        { id: 4, title: 'Clean Steam Room', assignedBy: 'Manager', status: 'Pending', updated: '10 mins ago' },
    ];

    const getStatusBadge = (status) => {
        switch (status) {
            case 'Completed': return <span className="px-3 py-1 rounded-lg text-[10px] font-black bg-green-100 text-green-700 uppercase">Completed</span>;
            case 'In Progress': return <span className="px-3 py-1 rounded-lg text-[10px] font-black bg-blue-100 text-blue-700 uppercase">In Progress</span>;
            case 'Pending': return <span className="px-3 py-1 rounded-lg text-[10px] font-black bg-yellow-100 text-yellow-700 uppercase">Pending</span>;
            default: return null;
        }
    };

    return (
        <div className="p-6 md:p-8 bg-gray-50 min-h-screen font-sans staffdashboard-taskstatus">
            <div className="mb-8">
                <h1 className="text-xl font-bold text-gray-900 tracking-tight">Task Status Overview</h1>
                <p className="text-sm text-gray-500 mt-1">Track real-time progress of all operational duties.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-all duration-300 staffdashboard-taskstatus-card active:scale-[0.98]">
                        <div className={`p-4 rounded-xl ${stat.bg} ${stat.color}`}>
                            <stat.icon size={24} />
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{stat.label}</p>
                            <p className="text-2xl font-black text-gray-900 leading-tight">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Main Table Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-50 flex flex-col md:flex-row gap-4 justify-between items-center">
                    <div className="flex items-center gap-3">
                        <Filter size={18} className="text-indigo-600" />
                        <select className="saas-select h-10 px-4 rounded-lg border-gray-200 text-xs font-bold focus:ring-2 focus:ring-indigo-500 bg-white">
                            <option>All Status</option>
                            <option>Pending</option>
                            <option>In Progress</option>
                            <option>Completed</option>
                        </select>
                    </div>
                    <div className="relative w-full md:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                        <input
                            type="text"
                            placeholder="Search tasks..."
                            className="saas-input pl-10 h-10 w-full rounded-lg border-gray-200 text-sm"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-gray-50/50">
                            <tr>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Task Title</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Assigned By</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100 text-center">Status</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100 text-right">Last Updated</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {tasks.map((task) => (
                                <tr key={task.id} className="hover:bg-gray-50 transition-all cursor-pointer group">
                                    <td className="px-6 py-4">
                                        <p className="text-sm font-bold text-gray-800 tracking-tight group-hover:text-indigo-600 transition-colors">{task.title}</p>
                                    </td>
                                    <td className="px-6 py-4">
                                        <p className="text-xs font-semibold text-gray-500">{task.assignedBy}</p>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        {getStatusBadge(task.status)}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <span className="text-xs font-bold text-gray-400 italic font-mono uppercase">{task.updated}</span>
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

export default TaskStatus;
