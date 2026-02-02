import React, { useState, useEffect } from 'react';
import { Search, Filter, AlertTriangle } from 'lucide-react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/Button';
import Input from '../../components/Input';
import StatusBadge from '../../components/StatusBadge';
import { fetchAllMembers } from '../../api/branchAdminApi';

const DueBlockedMembers = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadProblemMembers = async () => {
            setLoading(true);
            try {
                const data = await fetchAllMembers();
                setMembers(data.filter(m => ['Due', 'Blocked'].includes(m.status)));
            } catch (error) {
                console.error("Failed to fetch due/blocked members:", error);
            } finally {
                setLoading(false);
            }
        };
        loadProblemMembers();
    }, []);

    const filteredData = members.filter(member => 
        member.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const columns = [
        { header: 'Member Name', accessor: 'name', render: (row) => <span className="font-medium text-slate-900 dark:text-white">{row.name}</span> },
        { header: 'Plan', accessor: 'plan' },
        { header: 'Status', accessor: 'status', render: (row) => <StatusBadge status={row.status} /> },
        { header: 'Balance Due', accessor: 'balance', render: (row) => <span className="font-bold text-red-600">{row.balance}</span> },
        { header: 'Issue', accessor: 'issue', render: (row) => (
            <span className="text-xs text-slate-500">
                {row.status === 'Blocked' ? 'Access Denied: Payment' : 'Payment Overdue 15 days'}
            </span>
        )}, 
    ];

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Due / Blocked Members</h1>
                <p className="text-slate-500 dark:text-slate-400 mt-1">Action required for these accounts</p>
            </div>

            {members.length > 0 && (
                <div className="bg-orange-50 dark:bg-orange-900/10 border border-orange-200 dark:border-orange-900/30 rounded-lg p-4 flex gap-3 items-start">
                    <AlertTriangle className="text-orange-600 dark:text-orange-400 shrink-0 mt-0.5" />
                    <div>
                        <h4 className="font-semibold text-orange-900 dark:text-orange-200 text-sm">Attention Needed</h4>
                        <p className="text-orange-700 dark:text-orange-400 text-sm mt-1">
                            You have {members.length} members with payment issues. Please contact them or process payments to restore access.
                        </p>
                    </div>
                </div>
            )}

            <Card>
                <div className="flex flex-col sm:flex-row gap-4 mb-6 items-center">
                    <div className="flex-1 max-w-md flex gap-2">
                        <Input 
                            containerClassName="flex-1"
                            placeholder="Search by member name..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            icon={Search}
                        />
                        <Button variant="secondary" className="px-4">Search</Button>
                    </div>
                </div>

                <Table columns={columns} data={filteredData} isLoading={loading} />
            </Card>
        </div>
    );
};

export default DueBlockedMembers;
