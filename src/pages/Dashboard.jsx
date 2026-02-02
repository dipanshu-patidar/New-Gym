import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, DollarSign, Activity, TrendingUp, Calendar, CreditCard, Plus } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import StatusBadge from '../components/StatusBadge';
import { fetchBranchDashboardCards, fetchLiveEntryLogs } from '../api/branchAdminApi';

const Dashboard = () => {
    const navigate = useNavigate();
    const [stats, setStats] = useState([]);
    const [recentActivity, setRecentActivity] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadDashboardData = async () => {
            setLoading(true);
            try {
                const [cardsData, logsData] = await Promise.all([
                    fetchBranchDashboardCards(),
                    fetchLiveEntryLogs()
                ]);

                // Map API icons string to Lucide components
                const iconMap = {
                    'users': Users,
                    'file-text': CreditCard, // Using CreditCard as placeholder for file-text if needed
                    'dollar-sign': DollarSign,
                    'activity': Activity,
                    'trending-up': TrendingUp
                };

                const mappedStats = cardsData.map(stat => ({
                    ...stat,
                    icon: iconMap[stat.icon] || InfoIcon,
                    bg: stat.color === 'blue' ? 'bg-[#8e68e5]/10' : 
                        stat.color === 'green' ? 'bg-green-100 dark:bg-green-900/20' : 
                        stat.color === 'purple' ? 'bg-purple-100 dark:bg-purple-900/20' : 'bg-orange-100 dark:bg-orange-900/20',
                    color: stat.color === 'blue' ? 'text-[#8e68e5]' : 
                           stat.color === 'green' ? 'text-green-600' : 
                           stat.color === 'purple' ? 'text-purple-500' : 'text-orange-500'
                }));

                setStats(mappedStats);
                setRecentActivity(logsData);
            } catch (error) {
                console.error("Failed to load dashboard data:", error);
            } finally {
                setLoading(false);
            }
        };

        loadDashboardData();
    }, []);

    if (loading) {
        return <div className="flex items-center justify-center min-h-[400px]">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#8e68e5]"></div>
        </div>;
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Dashboard Overview</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Welcome back, here is what's happening today.</p>
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                    <Button variant="outline" icon={Calendar} className="flex-1 sm:flex-none">Reports</Button>
                    <Button icon={Plus} onClick={() => navigate('/members/add')} className="flex-1 sm:flex-none">New Member</Button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, idx) => (
                    <Card key={idx} className="border-none shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wide">{stat.title}</p>
                                <h3 className="text-2xl font-bold mt-2 text-slate-900 dark:text-white">{stat.value}</h3>
                                <p className="text-green-600 text-xs mt-1 font-medium">{stat.change} <span className="text-slate-400 font-normal">vs last month</span></p>
                            </div>
                            <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                                <stat.icon className="w-6 h-6" />
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Chart Area */}
                <Card className="lg:col-span-2 h-96 flex flex-col justify-center items-center bg-slate-50 dark:bg-slate-800/50 border border-dashed border-slate-300 dark:border-slate-700">
                     <div className="text-center">
                        <Activity className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                        <h3 className="text-lg font-medium text-slate-900 dark:text-white">Revenue Analytics</h3>
                        <p className="text-slate-500 text-sm">Chart visualization would render here using Recharts or ApexCharts</p>
                     </div>
                </Card>

                {/* Recent Activity Feed */}
                <Card title="Recent Activity">
                    <div className="space-y-6">
                        {recentActivity.map((item, idx) => (
                            <div key={idx} className="flex gap-4 items-start relative">
                                {idx !== recentActivity.length - 1 && (
                                    <div className="absolute left-[19px] top-8 bottom-[-24px] w-0.5 bg-slate-100 dark:bg-slate-700"></div>
                                )}
                                <div className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center shrink-0 
                                    ${item.status === 'Approved' || item.status === 'Completed' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                                    {(item.status === 'Approved' || item.status === 'Completed') ? <CheckCircleIcon /> : <AlertIcon />}
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{item.member || item.user}</p>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">{item.action || `Accessed ${item.door}`}</p>
                                    <p className="text-xs text-slate-400 mt-0.5">{item.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700 text-center">
                        <Button variant="ghost" size="sm" className="w-full text-slate-500" onClick={() => navigate('/access/live')}>View All Activity</Button>
                    </div>
                </Card>
            </div>
        </div>
    );
};

const CheckCircleIcon = () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
);

const AlertIcon = () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
);

const InfoIcon = () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

export default Dashboard;
