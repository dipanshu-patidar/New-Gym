import React, { useState, useEffect } from 'react';
import { Search, Filter, Calendar } from 'lucide-react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { fetchWalletUsageHistory } from '../../api/branchAdminApi';

const UsageHistory = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadHistory = async () => {
            setLoading(true);
            try {
                const data = await fetchWalletUsageHistory();
                setHistory(data);
            } catch (error) {
                console.error("Failed to fetch usage history:", error);
            } finally {
                setLoading(false);
            }
        };
        loadHistory();
    }, []);

    const filteredData = history.filter(row => 
        (row.member?.toLowerCase() || '').includes(searchTerm.toLowerCase()) || 
        (row.description?.toLowerCase() || '').includes(searchTerm.toLowerCase())
    );

    const columns = [
        { header: 'Date', accessor: 'date' },
        { header: 'Description', accessor: 'description', render: (row) => <span className="font-medium text-slate-900 dark:text-white">{row.description}</span> },
        { header: 'Amount', accessor: 'amount', render: (row) => <span className="font-bold text-red-600">{row.amount}</span> },
    ];

    return (
        <div className="space-y-6 animate-in fade-in zoom-in duration-300">
            <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Usage History</h1>
                <p className="text-slate-500 dark:text-slate-400 mt-1">Log of all credit redemptions</p>
            </div>

            <Card>
                <div className="flex flex-col sm:flex-row gap-4 mb-6 items-center">
                    <div className="flex-1 max-w-md flex gap-2">
                        <Input 
                            containerClassName="flex-1"
                            placeholder="Search history..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            icon={Search}
                        />
                        <Button variant="secondary" className="px-4">Search</Button>
                    </div>
                    <div className="flex gap-2 w-full sm:w-auto">
                        <Button variant="outline" icon={Calendar}>Date Range</Button>
                        <Button variant="outline" icon={Filter}>Filters</Button>
                    </div>
                </div>

                <Table columns={columns} data={filteredData} isLoading={loading} emptyMessage="No history found" />
            </Card>
        </div>
    );
};

export default UsageHistory;
