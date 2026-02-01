import React, { useState } from 'react';
import { Search, Filter, MoreVertical, Clock, AlertCircle, CheckCircle2 } from 'lucide-react';
import '../../styles/GlobalDesign.css';

const TaskList = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [priorityFilter, setPriorityFilter] = useState('All');
    const [statusFilter, setStatusFilter] = useState('All');

    const tasks = [
        { id: 1, title: 'Check equipment maintenance', assignedTo: 'John Doe', priority: 'High', dueDate: '2025-10-25', status: 'In Progress' },
        { id: 2, title: 'Update membership records', assignedTo: 'Sarah Smith', priority: 'Medium', dueDate: '2025-10-26', status: 'Pending' },
        { id: 3, title: 'Prepare monthly report', assignedTo: 'Mike Wilson', priority: 'Low', dueDate: '2025-10-24', status: 'Completed' },
        { id: 4, title: 'Staff training session', assignedTo: 'Emily Brown', priority: 'High', dueDate: '2025-10-27', status: 'In Progress' },
        { id: 5, title: 'Inventory audit', assignedTo: 'John Doe', priority: 'Medium', dueDate: '2025-10-28', status: 'Pending' },
    ];

    const getPriorityBadge = (priority) => {
        switch (priority) {
            case 'Low': return <span className="px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">Low</span>;
            case 'Medium': return <span className="px-2 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-700">Medium</span>;
            case 'High': return <span className="px-2 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700">High</span>;
            default: return null;
        }
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'Pending': return <span className="flex items-center gap-1 text-xs font-medium text-gray-500"><Clock size={14} /> Pending</span>;
            case 'In Progress': return <span className="flex items-center gap-1 text-xs font-medium text-blue-600"><AlertCircle size={14} /> In Progress</span>;
            case 'Completed': return <span className="flex items-center gap-1 text-xs font-medium text-green-600"><CheckCircle2 size={14} /> Completed</span>;
            default: return null;
        }
    };

    return (
        <div className="p-6 md:p-8 bg-gray-50 min-h-screen font-sans managerdashboard-tasklist">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-xl font-bold text-gray-900 tracking-tight">Task List</h1>
                    <p className="text-sm text-gray-500 mt-1">Manage and track staff tasks and responsibilities.</p>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-50 flex flex-col md:flex-row gap-4 items-center justify-between">
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search tasks..."
                            className="saas-input pl-10 h-11 w-full rounded-xl border-gray-200 focus:ring-2 focus:ring-indigo-500 transition-all text-sm"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex gap-3 w-full md:w-auto">
                        <select
                            className="saas-select h-11 px-4 rounded-xl border-gray-200 text-sm focus:ring-2 focus:ring-indigo-500 bg-white"
                            value={priorityFilter}
                            onChange={(e) => setPriorityFilter(e.target.value)}
                        >
                            <option value="All">All Priorities</option>
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                        </select>
                        <select
                            className="saas-select h-11 px-4 rounded-xl border-gray-200 text-sm focus:ring-2 focus:ring-indigo-500 bg-white"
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
                    <table className="w-full text-left border-collapse managerdashboard-tasklist-table">
                        <thead className="bg-gray-50/50">
                            <tr>
                                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Task Title</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Assigned To</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Priority</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Due Date</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Status</th>
                                <th className="px-6 py-4 text-right"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {tasks.map((task) => (
                                <tr key={task.id} className="hover:bg-gray-50/80 transition-all duration-200 group">
                                    <td className="px-6 py-4">
                                        <p className="text-sm font-semibold text-gray-800 tracking-tight">{task.title}</p>
                                    </td>
                                    <td className="px-6 py-4">
                                        <p className="text-xs font-medium text-gray-600">{task.assignedTo}</p>
                                    </td>
                                    <td className="px-6 py-4">
                                        {getPriorityBadge(task.priority)}
                                    </td>
                                    <td className="px-6 py-4">
                                        <p className="text-xs text-gray-500">{task.dueDate}</p>
                                    </td>
                                    <td className="px-6 py-4">
                                        {getStatusBadge(task.status)}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="p-2 hover:bg-white hover:shadow-sm rounded-lg transition-all text-gray-400 hover:text-indigo-600">
                                            <MoreVertical size={18} />
                                        </button>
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

export default TaskList;
