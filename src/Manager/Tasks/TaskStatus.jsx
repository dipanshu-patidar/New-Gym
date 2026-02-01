import React from 'react';
import { LayoutGrid, ClipboardList, Activity, CheckCircle, Search, Filter } from 'lucide-react';
import '../../styles/GlobalDesign.css';

const TaskStatus = () => {
    const stats = [
        { label: 'Total Tasks', value: '24', icon: ClipboardList, bg: 'bg-indigo-50', color: 'text-indigo-600' },
        { label: 'Pending', value: '8', icon: Activity, bg: 'bg-yellow-50', color: 'text-yellow-600' },
        { label: 'In Progress', value: '10', icon: LayoutGrid, bg: 'bg-blue-50', color: 'text-blue-600' },
        { label: 'Completed', value: '6', icon: CheckCircle, bg: 'bg-green-50', color: 'text-green-600' },
    ];

    const tasks = [
        { id: 1, title: 'Check equipment maintenance', assignedTo: 'John Doe', status: 'In Progress', lastUpdated: '2 hours ago' },
        { id: 2, title: 'Update membership records', assignedTo: 'Sarah Smith', status: 'Pending', lastUpdated: '5 hours ago' },
        { id: 3, title: 'Prepare monthly report', assignedTo: 'Mike Wilson', status: 'Completed', lastUpdated: 'Yesterday' },
        { id: 4, title: 'Staff training session', assignedTo: 'Emily Brown', status: 'In Progress', lastUpdated: '1 hour ago' },
    ];

    const getStatusBadge = (status) => {
        switch (status) {
            case 'Pending': return <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-yellow-50 text-yellow-700 border border-yellow-100">Pending</span>;
            case 'In Progress': return <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-100">In Progress</span>;
            case 'Completed': return <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-green-50 text-green-700 border border-green-100">Completed</span>;
            default: return null;
        }
    };

    return (
        <div className="p-6 md:p-8 bg-gray-50 min-h-screen font-sans managerdashboard-taskstatus">
            <div className="mb-8">
                <h1 className="text-xl font-bold text-gray-900 tracking-tight">Task Status</h1>
                <p className="text-sm text-gray-500 mt-1">Real-time monitoring of team productivity and task completion.</p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-all duration-300 managerdashboard-taskstatus-card">
                        <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                            <stat.icon size={22} />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
                            <p className="text-2xl font-black text-gray-900 leading-tight">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Status Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                    <h3 className="text-sm font-bold text-gray-800 tracking-tight flex items-center gap-2">
                        <Activity size={16} className="text-indigo-500" />
                        Live Status
                    </h3>
                    <div className="flex gap-2">
                        <button className="saas-btn saas-btn-secondary p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-all text-gray-500">
                            <Filter size={18} />
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-gray-50/50">
                            <tr>
                                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Task Title</th>
                                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Assigned To</th>
                                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Current Status</th>
                                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Last Updated</th>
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
                                        {getStatusBadge(task.status)}
                                    </td>
                                    <td className="px-6 py-4">
                                        <p className="text-[11px] font-medium text-gray-400 leading-tight italic">{task.lastUpdated}</p>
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
