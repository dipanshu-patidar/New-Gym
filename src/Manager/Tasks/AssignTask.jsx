import React, { useState } from 'react';
import { Send, UserPlus, FileText, BarChart, Calendar } from 'lucide-react';
import '../../styles/GlobalDesign.css';

const AssignTask = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        assignTo: '',
        priority: 'Medium',
        dueDate: ''
    });

    const staff = ['John Doe', 'Sarah Smith', 'Mike Wilson', 'Emily Brown'];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Task Assigned:', formData);
    };

    return (
        <div className="p-6 md:p-8 bg-gray-50 min-h-screen font-sans managerdashboard-assigntask">
            <div className="mb-8">
                <h1 className="text-xl font-bold text-gray-900 tracking-tight">Assign Task</h1>
                <p className="text-sm text-gray-500 mt-1">Create and assign new tasks to team members.</p>
            </div>

            <div className="max-w-3xl">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <form onSubmit={handleSubmit} className="p-8">
                        <div className="space-y-6">
                            {/* Task Title */}
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                                    <FileText size={16} className="text-indigo-500" />
                                    Task Title
                                </label>
                                <input
                                    type="text"
                                    name="title"
                                    placeholder="e.g., Equipment Maintenance"
                                    className="saas-input w-full h-11 px-4 rounded-xl border-gray-200 focus:ring-2 focus:ring-indigo-500 transition-all text-sm bg-gray-50/50"
                                    value={formData.title}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {/* Description */}
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                                    <BarChart size={16} className="text-indigo-500" />
                                    Description
                                </label>
                                <textarea
                                    name="description"
                                    placeholder="Enter detailed task instructions..."
                                    rows="4"
                                    className="saas-input w-full p-4 rounded-xl border-gray-200 focus:ring-2 focus:ring-indigo-500 transition-all text-sm bg-gray-50/50 resize-none"
                                    value={formData.description}
                                    onChange={handleChange}
                                    required
                                ></textarea>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Assign To */}
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                                        <UserPlus size={16} className="text-indigo-500" />
                                        Assign To
                                    </label>
                                    <select
                                        name="assignTo"
                                        className="saas-select w-full h-11 px-4 rounded-xl border-gray-200 focus:ring-2 focus:ring-indigo-500 transition-all text-sm bg-gray-50/50"
                                        value={formData.assignTo}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select Staff</option>
                                        {staff.map(s => <option key={s} value={s}>{s}</option>)}
                                    </select>
                                </div>

                                {/* Priority */}
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                                        <BarChart size={16} className="text-indigo-500" />
                                        Priority
                                    </label>
                                    <select
                                        name="priority"
                                        className="saas-select w-full h-11 px-4 rounded-xl border-gray-200 focus:ring-2 focus:ring-indigo-500 transition-all text-sm bg-gray-50/50"
                                        value={formData.priority}
                                        onChange={handleChange}
                                    >
                                        <option value="Low">Low</option>
                                        <option value="Medium">Medium</option>
                                        <option value="High">High</option>
                                    </select>
                                </div>
                            </div>

                            {/* Due Date */}
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                                    <Calendar size={16} className="text-indigo-500" />
                                    Due Date
                                </label>
                                <input
                                    type="date"
                                    name="dueDate"
                                    className="saas-input w-full h-11 px-4 rounded-xl border-gray-200 focus:ring-2 focus:ring-indigo-500 transition-all text-sm bg-gray-50/50"
                                    value={formData.dueDate}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {/* Submit Button */}
                            <div className="pt-4">
                                <button
                                    type="submit"
                                    className="saas-btn w-full h-12 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-lg shadow-indigo-100 font-bold transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
                                >
                                    <Send size={18} />
                                    Assign Task
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AssignTask;
