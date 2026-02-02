import React, { useState, useEffect } from 'react';
import { Search, Filter, RefreshCw, Clock } from 'lucide-react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { fetchAccessLogs } from '../../api/branchAdminApi';

const LiveEntryLogs = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [autoRefresh, setAutoRefresh] = useState(true);
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);

    const loadLogs = async () => {
        setLoading(true);
        try {
            const data = await fetchAccessLogs();
            setLogs(data);
        } catch (error) {
            console.error("Failed to fetch access logs:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadLogs();
        let interval;
        if (autoRefresh) {
            interval = setInterval(loadLogs, 30000); // Refresh every 30s
        }
        return () => clearInterval(interval);
    }, [autoRefresh]);

    const filteredData = logs.filter(row => {
        const matchesSearch = (row.member?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
                              (row.memberId?.toLowerCase() || '').includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'All' || row.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const columns = [
        { header: 'Timestamp', accessor: 'time', render: (row) => (
            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <Clock className="w-4 h-4" />
                <span className="font-mono text-sm">{row.time}</span>
            </div>
        )},
        { header: 'Member', accessor: 'member', render: (row) => (
            <div>
                <p className="font-bold text-slate-900 dark:text-white">{row.member}</p>
                <p className="text-xs text-slate-500 font-mono">{row.memberId}</p>
            </div>
        )},
        { header: 'Entry Point', accessor: 'gate' },
        { header: 'Status', accessor: 'status', render: (row) => (
            <span className={`text-xs px-2 py-1 rounded-full font-semibold border
                ${row.status === 'Allowed' 
                    ? 'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/30' 
                    : 'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/30'
                }`}>
                {row.status}
            </span>
        )},
        { header: 'Reason', accessor: 'reason', render: (row) => (
            <span className={`text-sm ${row.status === 'Denied' ? 'text-red-600 font-medium' : 'text-slate-400'}`}>
                {row.reason}
            </span>
        )},
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Live Entry Logs</h1>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Real-time monitoring of facility access points</p>
                </div>
                <div className="flex items-center gap-3">
                    <span className="text-sm text-slate-500">Auto-refresh:</span>
                    <div 
                        className={`w-10 h-6 rounded-full p-1 cursor-pointer transition-colors ${autoRefresh ? 'bg-[#8e68e5]' : 'bg-slate-300'}`}
                        onClick={() => setAutoRefresh(!autoRefresh)}
                    >
                        <div className={`w-4 h-4 bg-white rounded-full transition-transform ${autoRefresh ? 'translate-x-4' : 'translate-x-0'}`}></div>
                    </div>
                </div>
            </div>

            <Card className="shadow-sm">
                <div className="flex flex-col sm:flex-row gap-4 mb-6 items-center">
                    <div className="flex-1 max-w-md flex gap-2">
                        <Input 
                            containerClassName="flex-1"
                            placeholder="Search member or ID..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            icon={Search}
                            className="bg-white"
                        />
                        <Button variant="secondary" className="px-6 shadow-sm">Search</Button>
                    </div>
                    <div className="flex gap-2">
                        <Button 
                            variant={statusFilter === 'All' ? 'primary' : 'outline'} 
                            onClick={() => setStatusFilter('All')}
                            className="shadow-sm"
                        >
                            All
                        </Button>
                        <Button 
                            variant={statusFilter === 'Allowed' ? 'primary' : 'outline'} 
                            onClick={() => setStatusFilter('Allowed')}
                            className="shadow-sm"
                        >
                            Allowed
                        </Button>
                        <Button 
                            variant={statusFilter === 'Denied' ? 'primary' : 'outline'} 
                            onClick={() => setStatusFilter('Denied')}
                            className="shadow-sm"
                        >
                            Denied
                        </Button>
                        <Button 
                            variant="ghost" 
                            icon={RefreshCw} 
                            className="text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800" 
                            onClick={loadLogs}
                            title="Refresh logs"
                        >
                            Refresh
                        </Button>
                    </div>
                </div>

                <Table 
                    columns={columns} 
                    data={filteredData}
                    isLoading={loading}
                    emptyMessage="No entry logs available"
                />
            </Card>
        </div>
    );
};

export default LiveEntryLogs;
