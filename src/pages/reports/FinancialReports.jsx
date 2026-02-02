import React, { useState, useEffect } from 'react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { Download, DollarSign, TrendingUp, CreditCard } from 'lucide-react';
import { fetchPayments, exportTable } from '../../api/branchAdminApi';

const FinancialReports = () => {
    const [totalRevenue, setTotalRevenue] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadRevenue = async () => {
            setLoading(true);
            try {
                const data = await fetchPayments();
                const total = data.reduce((acc, curr) => acc + (typeof curr.amount === 'number' ? curr.amount : parseFloat(curr.amount.replace('$', '')) || 0), 0);
                setTotalRevenue(total);
            } catch (error) {
                console.error("Failed to fetch financial stats:", error);
            } finally {
                setLoading(false);
            }
        };
        loadRevenue();
    }, []);

    const handleExport = () => {
        exportTable('financial_report');
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Financial Reports</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Revenue analysis and payment trends</p>
                </div>
                <Button variant="outline" icon={Download} onClick={handleExport}>Download CSV</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-slate-900 text-white">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-white/10 rounded-lg"><DollarSign className="w-6 h-6 text-green-400" /></div>
                        <div>
                            <p className="text-sm text-slate-400 font-medium uppercase tracking-wider">Total Revenue</p>
                            <h3 className="text-3xl font-bold mt-1">${totalRevenue.toLocaleString()}</h3>
                        </div>
                    </div>
                </Card>
                <Card>
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-blue-50 rounded-lg"><TrendingUp className="w-6 h-6 text-blue-600" /></div>
                        <div>
                            <p className="text-sm text-slate-500 font-medium">Avg Transaction</p>
                            <h3 className="text-2xl font-bold text-slate-900">$45.50</h3>
                        </div>
                    </div>
                </Card>
                <Card>
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-purple-50 rounded-lg"><CreditCard className="w-6 h-6 text-purple-600" /></div>
                        <div>
                            <p className="text-sm text-slate-500 font-medium">Pending Dues</p>
                            <h3 className="text-2xl font-bold text-red-600">$1,240</h3>
                        </div>
                    </div>
                </Card>
            </div>

            <Card title="Revenue Stream Distribution">
                <div className="flex flex-col md:flex-row items-center gap-12 pt-4">
                    <div className="relative w-48 h-48 flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90">
                            <circle cx="96" cy="96" r="88" fill="transparent" stroke="currentColor" strokeWidth="16" className="text-slate-100 dark:text-slate-800" />
                            <circle cx="96" cy="96" r="88" fill="transparent" stroke="currentColor" strokeWidth="16" strokeDasharray="552.92" strokeDashoffset="138.23" className="text-[#8e68e5]" />
                            <circle cx="96" cy="96" r="88" fill="transparent" stroke="currentColor" strokeWidth="16" strokeDasharray="552.92" strokeDashoffset="414.69" className="text-green-500" />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-3xl font-bold text-slate-900 dark:text-white">75%</span>
                            <span className="text-xs text-slate-500 font-medium tracking-tight">Projected</span>
                        </div>
                    </div>
                    <div className="flex-1 w-full space-y-4">
                        {[
                            { label: 'Membership Plans', value: '65%', color: 'bg-[#8e68e5]', amount: '$8,092' },
                            { label: 'Add-on Services (Sauna, PT)', value: '25%', color: 'bg-green-500', amount: '$3,112' },
                            { label: 'Others', value: '10%', color: 'bg-slate-300', amount: '$1,245' }
                        ].map((item, idx) => (
                            <div key={idx} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                <div className="flex items-center gap-3">
                                    <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                                    <span className="text-sm font-medium text-slate-600 dark:text-slate-300">{item.label}</span>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-bold text-slate-900 dark:text-white">{item.amount}</p>
                                    <p className="text-[10px] text-slate-400 font-bold uppercase">{item.value}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default FinancialReports;
