import React, { useState, useEffect } from 'react';
import { CheckCircle, Clock, AlertTriangle, Users, Award } from 'lucide-react';
import Card from '../../components/Card';
import { fetchTaskReports } from '../../api/branchAdminApi';

const TaskReports = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadStats = async () => {
            setLoading(true);
            try {
                const data = await fetchTaskReports();
                setStats(data);
            } catch (error) {
                console.error("Failed to fetch task reports:", error);
            } finally {
                setLoading(false);
            }
        };
        loadStats();
    }, []);

    if (loading || !stats) return <div className="p-8 text-center text-slate-500">Loading reports...</div>;

    return (
        <div className="space-y-6 animate-in fade-in zoom-in duration-300">
             <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Task Reports</h1>
                <p className="text-slate-500 dark:text-slate-400 mt-1">Operational efficiency and staff performance</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-l-4 border-l-green-500">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-green-50 rounded-lg"><CheckCircle className="w-6 h-6 text-green-600" /></div>
                        <div>
                            <p className="text-sm text-slate-500 font-medium">Tasks Completed</p>
                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{stats.completed}</h3>
                        </div>
                    </div>
                </Card>
                <Card className="border-l-4 border-l-yellow-500">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-yellow-50 rounded-lg"><Clock className="w-6 h-6 text-yellow-600" /></div>
                        <div>
                            <p className="text-sm text-slate-500 font-medium">Pending Tasks</p>
                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{stats.pending}</h3>
                        </div>
                    </div>
                </Card>
                <Card className="border-l-4 border-l-red-500">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-red-50 rounded-lg"><AlertTriangle className="w-6 h-6 text-red-600" /></div>
                        <div>
                            <p className="text-sm text-slate-500 font-medium">Overdue Tasks</p>
                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{stats.overdue}</h3>
                        </div>
                    </div>
                </Card>
            </div>

            <Card title="Staff Performance Leaderboard">
                <div className="mt-4 space-y-4">
                    {stats.performance?.map((staff, i) => (
                        <div key={staff.name} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border dark:border-slate-700">
                            <div className="flex items-center gap-4">
                                <div className="w-8 h-8 flex items-center justify-center bg-white dark:bg-slate-700 rounded-full shadow-sm text-xs font-bold text-[#8e68e5]">
                                    #{i + 1}
                                </div>
                                <div>
                                    <p className="font-bold text-slate-900 dark:text-white">{staff.name}</p>
                                    <p className="text-xs text-slate-500">{staff.completed} of {staff.tasks} tasks completed</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="text-right mr-4">
                                    <p className="text-sm font-bold text-slate-900 dark:text-white">{Math.round((staff.completed / staff.tasks) * 100)}%</p>
                                    <div className="w-24 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full mt-1">
                                        <div 
                                            className="h-full bg-green-500 rounded-full" 
                                            style={{ width: `${(staff.completed / staff.tasks) * 100}%` }}
                                        ></div>
                                    </div>
                                </div>
                                {i === 0 && <Award className="w-5 h-5 text-yellow-500" />}
                            </div>
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    );
};

export default TaskReports;
