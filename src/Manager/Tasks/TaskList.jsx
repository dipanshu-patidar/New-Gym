import React, { useState, useEffect } from 'react';
import { Search, Filter, MoreVertical, Clock, AlertCircle, CheckCircle2, Trash2, Edit, ChevronLeft, ChevronRight, X, User } from 'lucide-react';
import { getTasks, updateTaskStatus, deleteTask, updateTask } from '../../api/manager/managerApi';
import '../../styles/GlobalDesign.css';

const TaskList = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [priorityFilter, setPriorityFilter] = useState('All');
    const [statusFilter, setStatusFilter] = useState('All');
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalItems, setTotalItems] = useState(0);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [selectedTask, setSelectedTask] = useState(null);
    const [editTaskData, setEditTaskData] = useState({
        title: '',
        assignedTo: '',
        priority: '',
        dueDate: '',
        status: ''
    });
    const itemsPerPage = 5;

    useEffect(() => {
        loadData();
    }, [searchTerm, priorityFilter, statusFilter, currentPage]);

    const loadData = async () => {
        setLoading(true);
        const filters = {
            search: searchTerm,
            priority: priorityFilter === 'All' ? '' : priorityFilter,
            status: statusFilter === 'All' ? '' : statusFilter
        };
        const result = await getTasks({ filters, page: currentPage, limit: itemsPerPage });
        setTasks(result.data);
        setTotalItems(result.total);
        setLoading(false);
    };

    const handleToggleStatus = async (id, currentStatus) => {
        const nextStatus = currentStatus === 'Completed' ? 'Pending' : 'Completed';
        await updateTaskStatus(id, nextStatus);
        loadData();
    };

    const handleDeleteTask = async (id) => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            await deleteTask(id);
            loadData();
        }
    };

    const handleEdit = (task) => {
        setSelectedTask(task);
        setEditTaskData({
            title: task.title,
            assignedTo: task.assignedTo,
            priority: task.priority,
            dueDate: task.dueDate,
            status: task.status
        });
        setIsEditModalOpen(true);
    };

    const handleEditSubmit = async (e) => {
        e.preventDefault();
        await updateTask(selectedTask.id, editTaskData);
        setIsEditModalOpen(false);
        loadData();
    };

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
                            onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                        />
                    </div>
                    <div className="flex gap-3 w-full md:w-auto">
                        <select
                            className="saas-select h-11 px-4 rounded-xl border-gray-200 text-sm focus:ring-2 focus:ring-indigo-500 bg-white"
                            value={priorityFilter}
                            onChange={(e) => { setPriorityFilter(e.target.value); setCurrentPage(1); }}
                        >
                            <option value="All">All Priorities</option>
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                        </select>
                        <select
                            className="saas-select h-11 px-4 rounded-xl border-gray-200 text-sm focus:ring-2 focus:ring-indigo-500 bg-white"
                            value={statusFilter}
                            onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
                        >
                            <option value="All">All Status</option>
                            <option value="Pending">Pending</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                        </select>
                    </div>
                </div>

                <div className="saas-table-wrapper">
                    <table className="saas-table saas-table-responsive">
                        <thead>
                            <tr>
                                <th>Task Title</th>
                                <th>Assigned To</th>
                                <th>Priority</th>
                                <th>Due Date</th>
                                <th>Status</th>
                                <th className="text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {loading ? (
                                <tr>
                                    <td colSpan="6" className="px-6 py-10 text-center text-sm text-gray-500">
                                        Loading tasks...
                                    </td>
                                </tr>
                            ) : tasks.length > 0 ? (
                                tasks.map((task) => (
                                    <tr key={task.id} className="hover:bg-gray-50/80 transition-all duration-200 group">
                                        <td data-label="Task Title">
                                            <p className="text-sm font-semibold text-gray-800 tracking-tight">{task.title}</p>
                                        </td>
                                        <td data-label="Assigned To">
                                            <p className="text-xs font-medium text-gray-600">{task.assignedTo}</p>
                                        </td>
                                        <td data-label="Priority">
                                            {getPriorityBadge(task.priority)}
                                        </td>
                                        <td data-label="Due Date">
                                            <p className="text-xs text-gray-500">{task.dueDate}</p>
                                        </td>
                                        <td data-label="Status">
                                            <button
                                                onClick={() => handleToggleStatus(task.id, task.status)}
                                                className="hover:scale-105 transition-transform"
                                            >
                                                {getStatusBadge(task.status)}
                                            </button>
                                        </td>
                                        <td data-label="Actions" className="text-right">
                                            <div className="flex items-center justify-end gap-2 md:opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button
                                                    onClick={() => handleEdit(task)}
                                                    className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-md transition-all"
                                                >
                                                    <Edit size={16} />
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteTask(task.id)}
                                                    className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-all"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="px-6 py-10 text-center text-gray-500 text-sm">
                                        No tasks found matching your filters.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {!loading && totalItems > 0 && (
                    <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
                        <span className="text-sm text-gray-500">
                            Showing <span className="font-semibold text-gray-700">{(currentPage - 1) * itemsPerPage + 1}</span> to <span className="font-semibold text-gray-700">{Math.min(currentPage * itemsPerPage, totalItems)}</span> of <span className="font-semibold text-gray-700">{totalItems}</span>
                        </span>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                disabled={currentPage === 1}
                                className="p-2 border border-gray-200 rounded-lg bg-white hover:bg-gray-50 text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm transition-all active:scale-95"
                                aria-label="Previous Page"
                            >
                                <ChevronLeft size={20} className="stroke-[2.5]" />
                            </button>
                            <button
                                onClick={() => setCurrentPage(prev => Math.min(prev + 1, Math.ceil(totalItems / itemsPerPage)))}
                                disabled={currentPage === Math.ceil(totalItems / itemsPerPage)}
                                className="p-2 border border-gray-200 rounded-lg bg-white hover:bg-gray-50 text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm transition-all active:scale-95"
                                aria-label="Next Page"
                            >
                                <ChevronRight size={20} className="stroke-[2.5]" />
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Edit Task Modal */}
            {isEditModalOpen && selectedTask && (
                <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden transform animate-in slide-in-from-bottom-4 duration-300">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-indigo-50/30">
                            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                                <Edit size={20} className="text-indigo-600" />
                                Edit Task
                            </h2>
                            <button onClick={() => setIsEditModalOpen(false)} className="text-gray-400 hover:text-gray-600 transition-colors">
                                <X size={24} />
                            </button>
                        </div>
                        <form onSubmit={handleEditSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Task Title</label>
                                <input
                                    required
                                    type="text"
                                    className="saas-input w-full h-11 rounded-xl border-gray-200 focus:ring-2 focus:ring-indigo-500 text-sm"
                                    value={editTaskData.title}
                                    onChange={(e) => setEditTaskData({ ...editTaskData, title: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Assigned To</label>
                                <div className="relative">
                                    <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                    <input
                                        required
                                        type="text"
                                        className="saas-input w-full pl-10 h-11 rounded-xl border-gray-200 focus:ring-2 focus:ring-indigo-500 text-sm"
                                        value={editTaskData.assignedTo}
                                        onChange={(e) => setEditTaskData({ ...editTaskData, assignedTo: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Priority</label>
                                    <select
                                        className="saas-select w-full h-11 rounded-xl border-gray-200 focus:ring-2 focus:ring-indigo-500 text-sm"
                                        value={editTaskData.priority}
                                        onChange={(e) => setEditTaskData({ ...editTaskData, priority: e.target.value })}
                                    >
                                        <option value="Low">Low</option>
                                        <option value="Medium">Medium</option>
                                        <option value="High">High</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Due Date</label>
                                    <input
                                        required
                                        type="date"
                                        className="saas-input w-full h-11 rounded-xl border-gray-200 focus:ring-2 focus:ring-indigo-500 text-sm"
                                        value={editTaskData.dueDate}
                                        onChange={(e) => setEditTaskData({ ...editTaskData, dueDate: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Status</label>
                                <select
                                    className="saas-select w-full h-11 rounded-xl border-gray-200 focus:ring-2 focus:ring-indigo-500 text-sm"
                                    value={editTaskData.status}
                                    onChange={(e) => setEditTaskData({ ...editTaskData, status: e.target.value })}
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Completed">Completed</option>
                                </select>
                            </div>
                            <div className="pt-4 flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => setIsEditModalOpen(false)}
                                    className="flex-1 px-4 py-2.5 border border-gray-200 text-gray-700 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-all"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 px-4 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 shadow-md shadow-indigo-200 transition-all"
                                >
                                    Save Changes
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TaskList;
