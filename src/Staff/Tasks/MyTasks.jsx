import React, { useState } from 'react';
import { ClipboardList, Clock, AlertCircle, CheckCircle2, User, Search, Filter } from 'lucide-react';
import '../../styles/GlobalDesign.css';

const MyTasks = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');

    // Mock Data
    const tasks = [
        { id: 1, title: 'Clean Cardio Area', from: 'Manager (Amit)', priority: 'Medium', due: 'Today, 02:00 PM', status: 'Pending' },
        { id: 2, title: 'Check Locker Room Supplies', from: 'Manager (Amit)', priority: 'Low', due: 'Today, 04:00 PM', status: 'In Progress' },
        { id: 3, title: 'Renew Rahul Sharma Membership', from: 'Front Desk Lead', priority: 'High', due: 'Today, 11:00 AM', status: 'Completed' },
        { id: 4, title: 'Verify New Member Documents', from: 'Manager (Amit)', priority: 'Medium', due: 'Tomorrow, 10:00 AM', status: 'Pending' },
    ];

    const getPriorityBadge = (priority) => {
        switch (priority) {
            case 'High': return <span className="px-2.5 py-1 rounded-full text-[10px] font-black bg-red-100 text-red-700 border border-red-200">HIGH</span>;
            case 'Medium': return <span className="px-2.5 py-1 rounded-full text-[10px] font-black bg-yellow-100 text-yellow-700 border border-yellow-200">MEDIUM</span>;
            case 'Low': return <span className="px-2.5 py-1 rounded-full text-[10px] font-black bg-green-100 text-green-700 border border-green-200">LOW</span>;
            default: return null;
        }
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'Completed': return <span className="px-2.5 py-1 rounded-full text-[10px] font-black bg-blue-100 text-blue-700 uppercase">Completed</span>;
            case 'In Progress': return <span className="px-2.5 py-1 rounded-full text-[10px] font-black bg-indigo-100 text-indigo-700 uppercase">In Progress</span>;
            case 'Pending': return <span className="px-2.5 py-1 rounded-full text-[10px] font-black bg-gray-100 text-gray-600 uppercase">Pending</span>;
            default: return null;
        }
    };

    return (
        <div className="p-6 md:p-8 bg-gray-50 min-h-screen font-sans staffdashboard-mytasks">
            <div className="mb-8">
                <h1 className="text-xl font-bold text-gray-900 tracking-tight">My Tasks</h1>
                <p className="text-sm text-gray-500 mt-1">Manage and track your daily operational responsibilities.</p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                {/* Header / Search */}
                <div className="p-6 border-b border-gray-50 flex flex-col md:flex-row gap-4 justify-between items-center">
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Find a task..."
                            className="saas-input pl-10 h-11 w-full rounded-xl border-gray-200 text-sm focus:ring-2 focus:ring-indigo-500"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex items-center gap-3">
                        <Filter size={18} className="text-indigo-500" />
                        <select
                            className="saas-select h-11 px-4 rounded-xl border-gray-200 text-xs font-bold bg-white focus:ring-2 focus:ring-indigo-500"
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="All">All Status</option>
                            <option value="Pending">Pending</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                        </select>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse staffdashboard-mytasks-table">
                        <thead className="bg-gray-50/50">
                            <tr>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Task Details</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Assigned By</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100 text-center">Priority</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Due Date</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100 text-center">Status</th>
                                <th className="px-6 py-4 border-b border-gray-100"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {tasks
                                .filter(t => statusFilter === 'All' || t.status === statusFilter)
                                .map((task) => (
                                    <tr key={task.id} className="hover:bg-gray-50 transition-all duration-200 group">
                                        <td className="px-6 py-4">
                                            <p className="text-sm font-bold text-gray-800 tracking-tight group-hover:text-indigo-600 transition-colors">{task.title}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <User size={14} className="text-gray-400" />
                                                <span className="text-xs font-semibold text-gray-600">{task.from}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            {getPriorityBadge(task.priority)}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2 text-xs font-bold text-gray-500">
                                                <Clock size={14} className="text-gray-400" />
                                                {task.due}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            {getStatusBadge(task.status)}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            {task.status !== 'Completed' && (
                                                <button className="bg-green-500 hover:bg-green-600 text-white p-2 rounded-lg shadow-sm transition-all active:scale-95">
                                                    <CheckCircle2 size={16} />
                                                </button>
                                            )}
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

export default MyTasks;
