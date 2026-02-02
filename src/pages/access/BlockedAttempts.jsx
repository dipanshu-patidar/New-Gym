import React, { useState, useEffect } from 'react';
import { Search, ShieldAlert, UserX, Calendar } from 'lucide-react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { fetchAccessLogs } from '../../api/branchAdminApi';

const BlockedAttempts = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadBlockedLogs = async () => {
            setLoading(true);
            try {
                const data = await fetchAccessLogs();
                setLogs(data.filter(log => log.status === 'Denied'));
            } catch (error) {
                console.error("Failed to fetch blocked attempts:", error);
            } finally {
                setLoading(false);
            }
        };
        loadBlockedLogs();
    }, []);

    const filteredData = logs.filter(row => 
        (row.member?.toLowerCase() || '').includes(searchTerm.toLowerCase())
    );

    const columns = [
        { header: 'Timestamp', accessor: 'time', render: (row) => <span className="font-mono text-slate-600 dark:text-slate-400">{row.time}</span> },
        { header: 'Member', accessor: 'member', render: (row) => (
            <div>
                <p className="font-bold text-slate-900 dark:text-white">{row.member}</p>
                <p className="text-xs text-slate-500 font-mono">{row.memberId}</p>
            </div>
        )},
        { header: 'Entry Point', accessor: 'gate' },
        { header: 'Block Reason', accessor: 'reason', render: (row) => (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/30">
                {row.reason}
            </span>
        )},
        { header: 'Status', accessor: 'status', render: () => (
            <div className="flex items-center gap-1 text-red-600 text-sm font-semibold">
                <UserX className="w-4 h-4" />
                <span>Blocked</span>
            </div>
        )},
    ];

    const handleViewProfile = (member) => {
        alert(`Opening profile for ${member.member}\nMember ID: ${member.memberId}\nLast Blocked: ${member.time}\nReason: ${member.reason}`);
        console.log("View Member Profile:", member);
        // In production, this would navigate to the member's profile page
    };

    const actions = (row) => (
        <div className="flex justify-end gap-2">
           <Button 
               size="sm" 
               variant="outline"
               className="hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 hover:border-blue-300 transition-colors shadow-sm"
               onClick={() => handleViewProfile(row)}
               title={`View profile for ${row.member}`}
           >
               View Profile
           </Button>
        </div>
    );

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-red-100 dark:bg-red-900/20 rounded-lg">
                    <ShieldAlert className="w-6 h-6 text-red-600 dark:text-red-400" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Blocked Attempts</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Review security alerts and denied entry logs</p>
                </div>
            </div>

            <Card>
                <div className="flex flex-col sm:flex-row gap-4 mb-6 items-center">
                    <div className="flex-1 max-w-md flex gap-2">
                        <Input 
                            containerClassName="flex-1"
                            placeholder="Search by name or ID..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            icon={Search}
                        />
                        <Button variant="secondary" className="px-4">Search</Button>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" icon={Calendar}>Today</Button>
                        <Button variant="outline" icon={ShieldAlert}>Filter Reason</Button>
                    </div>
                </div>

                <Table 
                    columns={columns} 
                    data={filteredData}
                    actions={actions}
                    isLoading={loading}
                    emptyMessage="No blocked attempts found"
                />
            </Card>
        </div>
    );
};

export default BlockedAttempts;
