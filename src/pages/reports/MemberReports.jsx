import React, { useState, useEffect } from 'react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/Button';
import { Download, Users, UserCheck, UserMinus } from 'lucide-react';
import { fetchAllMembers, exportTable } from '../../api/branchAdminApi';

const MemberReports = () => {
    const [stats, setStats] = useState({ total: 0, active: 0, expired: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadStats = async () => {
            setLoading(true);
            try {
                const data = await fetchAllMembers();
                setStats({
                    total: data.length,
                    active: data.filter(m => m.status === 'Active').length,
                    expired: data.filter(m => m.status === 'Expired').length
                });
            } catch (error) {
                console.error("Failed to fetch member report stats:", error);
            } finally {
                setLoading(false);
            }
        };
        loadStats();
    }, []);

    const handleExport = () => {
        exportTable('member_report');
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Member Reports</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Analytics and growth tracking insights</p>
                </div>
                <Button variant="outline" icon={Download} onClick={handleExport}>Download Report</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-l-4 border-blue-500">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-blue-50 rounded-lg"><Users className="w-6 h-6 text-blue-600" /></div>
                        <div>
                            <p className="text-sm text-slate-500 font-medium">Total Registrations</p>
                            <h3 className="text-2xl font-bold text-slate-900">{stats.total}</h3>
                        </div>
                    </div>
                </Card>
                <Card className="border-l-4 border-green-500">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-green-50 rounded-lg"><UserCheck className="w-6 h-6 text-green-600" /></div>
                        <div>
                            <p className="text-sm text-slate-500 font-medium">Active Subscriptions</p>
                            <h3 className="text-2xl font-bold text-slate-900">{stats.active}</h3>
                        </div>
                    </div>
                </Card>
                <Card className="border-l-4 border-red-500">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-red-50 rounded-lg"><UserMinus className="w-6 h-6 text-red-600" /></div>
                        <div>
                            <p className="text-sm text-slate-500 font-medium">Expired Accounts</p>
                            <h3 className="text-2xl font-bold text-slate-900">{stats.expired}</h3>
                        </div>
                    </div>
                </Card>
            </div>

            <Card title="Acquisition Trend (Last 6 Months)">
                <div className="pt-4 px-2">
                    <div className="flex items-end justify-between h-48 gap-2 mb-2">
                        {[
                            { month: 'Sep', value: 45 },
                            { month: 'Oct', value: 52 },
                            { month: 'Nov', value: 48 },
                            { month: 'Dec', value: 65 },
                            { month: 'Jan', value: 80 },
                            { month: 'Feb', value: 72 }
                        ].map((data, idx) => (
                            <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                                <div className="w-full bg-blue-100 dark:bg-blue-900/20 rounded-t-md relative flex items-end justify-center overflow-hidden h-full">
                                    <div 
                                        className="w-full bg-blue-500 rounded-t-md transition-all duration-700 ease-out group-hover:bg-blue-600" 
                                        style={{ height: `${data.value}%` }}
                                    >
                                        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white/20 to-transparent"></div>
                                    </div>
                                    <div className="absolute -top-8 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-800 text-white text-[10px] py-1 px-2 rounded font-bold">
                                        {data.value}
                                    </div>
                                </div>
                                <span className="text-[10px] font-medium text-slate-500 uppercase">{data.month}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default MemberReports;
