import React, { useState, useEffect } from 'react';
import { Search, Filter, Wallet, TrendingUp, TrendingDown, Activity, Info } from 'lucide-react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { fetchBenefitWallet } from '../../api/branchAdminApi';

const WalletOverview = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [walletData, setWalletData] = useState(null);
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadWalletData = async () => {
            setLoading(true);
            try {
                const data = await fetchBenefitWallet();
                setWalletData(data);
                // In a real app, this would be a separate API call for member list
                setMembers([]); 
            } catch (error) {
                console.error("Failed to fetch wallet data:", error);
            } finally {
                setLoading(false);
            }
        };
        loadWalletData();
    }, []);

    const filteredMembers = members.filter(member => 
        member.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const columns = [
        { header: 'Member', accessor: 'name', render: (row) => <span className="font-medium text-slate-900 dark:text-white">{row.name}</span> },
        { header: 'Plan', accessor: 'plan' },
        { header: 'Total Credits', accessor: 'total' },
        { header: 'Used', accessor: 'used' },
        { header: 'Remaining', accessor: 'remaining', render: (row) => (
            <span className={`font-bold ${row.remaining < 20 ? 'text-red-600' : 'text-green-600'}`}>
                {row.remaining}
            </span>
        )},
        { header: 'Status', accessor: 'status' },
    ];

    if (loading) {
        return <div className="flex items-center justify-center min-h-[400px]">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#8e68e5]"></div>
        </div>;
    }

    return (
        <div className="space-y-6 animate-in fade-in zoom-in duration-300">
            <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Wallet Overview</h1>
                <p className="text-slate-500 dark:text-slate-400 mt-1">Monitor credit usage and allocation</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-gradient-to-br from-[#8e68e5] to-[#7b59c7] text-white border-none">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-white/80 text-sm font-medium uppercase tracking-wide">Total Balance</p>
                            <h3 className="text-3xl font-bold mt-2">{walletData?.balance || '$0.00'}</h3>
                            <p className="text-white/60 text-xs mt-1">Credits active in system</p>
                        </div>
                        <div className="p-2 bg-white/20 rounded-lg">
                            <Wallet className="w-6 h-6 text-white" />
                        </div>
                    </div>
                </Card>

                <Card>
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium uppercase tracking-wide">Total Credits</p>
                            <h3 className="text-3xl font-bold mt-2 text-slate-900 dark:text-white">{walletData?.credits || 0}</h3>
                            <p className="text-green-600 text-xs mt-1 flex items-center gap-1">
                                <TrendingUp className="w-3 h-3" /> +12% this month
                            </p>
                        </div>
                        <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg">
                            <Activity className="w-6 h-6 text-slate-500" />
                        </div>
                    </div>
                </Card>

                <Card>
                     <div className="flex justify-between items-start">
                        <div>
                            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium uppercase tracking-wide">Usage Efficiency</p>
                            <h3 className="text-3xl font-bold mt-2 text-slate-900 dark:text-white">85%</h3>
                            <p className="text-slate-400 text-xs mt-1">Avg per member</p>
                        </div>
                        <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg">
                            <TrendingDown className="w-6 h-6 text-slate-500" />
                        </div>
                    </div>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card title="Credit Usage Breakdown" className="lg:col-span-1">
                     <div className="space-y-4 pt-2">
                        {[
                            { label: 'Sauna Sessions', value: 45, color: 'bg-orange-500' },
                            { label: 'Ice Baths', value: 30, color: 'bg-cyan-500' },
                            { label: 'Personal Training', value: 20, color: 'bg-[#8e68e5]' },
                            { label: 'Others', value: 5, color: 'bg-slate-400' }
                        ].map((item, idx) => (
                            <div key={idx} className="space-y-1.5">
                                <div className="flex justify-between text-xs font-medium">
                                    <span className="text-slate-500">{item.label}</span>
                                    <span className="text-slate-900 font-bold">{item.value}%</span>
                                </div>
                                <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                                    <div className={`${item.color} h-full rounded-full transition-all duration-500`} style={{ width: `${item.value}%` }}></div>
                                </div>
                            </div>
                        ))}
                        <div className="mt-6 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg flex items-center gap-2">
                            <Info className="w-4 h-4 text-[#8e68e5]" />
                            <p className="text-[11px] text-slate-500 leading-tight">Usage trends based on last 30 days of member activity.</p>
                        </div>
                     </div>
                </Card>

                <Card title="Member Wallets" className="lg:col-span-2">
                    <div className="flex flex-col sm:flex-row gap-4 mb-6 items-center">
                        <div className="flex-1 max-w-md flex gap-2">
                            <Input 
                                containerClassName="flex-1"
                                placeholder="Search member wallets..." 
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                icon={Search}
                            />
                            <Button variant="secondary" className="px-4">Search</Button>
                        </div>
                        <Button variant="outline" icon={Filter}>Filter</Button>
                    </div>
                    <Table columns={columns} data={filteredMembers} emptyMessage="No member wallets found" />
                </Card>
            </div>
        </div>
    );
};

export default WalletOverview;
