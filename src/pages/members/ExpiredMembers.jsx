import React, { useState, useEffect } from 'react';
import { Search, RefreshCw, CalendarOff } from 'lucide-react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/Button';
import Input from '../../components/Input';
import StatusBadge from '../../components/StatusBadge';
import { fetchAllMembers, upgradeMembership } from '../../api/branchAdminApi';

const ExpiredMembers = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);

    const loadExpiredMembers = async () => {
        setLoading(true);
        try {
            const data = await fetchAllMembers();
            setMembers(data.filter(m => m.status === 'Expired'));
        } catch (error) {
            console.error("Failed to fetch expired members:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadExpiredMembers();
    }, []);

    const handleRenew = async (id) => {
        if (window.confirm("Renew this membership?")) {
            try {
                await upgradeMembership(id, 'premium'); // Mock plan ID
                loadExpiredMembers(); // Refresh list
            } catch (error) {
                alert("Renewal failed");
            }
        }
    };

    const filteredData = members.filter(member => 
        member.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const columns = [
        { header: 'Member Name', accessor: 'name', render: (row) => <span className="font-medium text-slate-900 dark:text-white">{row.name}</span> },
        { header: 'Previous Plan', accessor: 'plan', render: (row) => <span className="text-slate-500">{row.plan}</span> },
        { header: 'Expired On', accessor: 'expiryDate', render: (row) => (
            <div className="flex items-center gap-2 text-slate-500">
                <CalendarOff className="w-3 h-3" />
                <span>{row.expiryDate}</span>
            </div>
        )},
        { header: 'Status', accessor: 'status', render: () => <StatusBadge status="Expired" /> },
    ];

    const actions = (row) => (
        <div className="flex justify-end">
            <Button size="sm" icon={RefreshCw} variant="outline" className="text-[#8e68e5] border-[#8e68e5]/20 hover:bg-[#8e68e5]/5" onClick={() => handleRenew(row.id)}>Renew</Button>
        </div>
    );

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Expired Memberships</h1>
                <p className="text-slate-500 dark:text-slate-400 mt-1">Former members available for renewal</p>
            </div>

            <Card>
                <div className="flex flex-col sm:flex-row gap-4 mb-6 items-center">
                    <div className="flex-1 max-w-md flex gap-2">
                        <Input 
                            containerClassName="flex-1"
                            placeholder="Search member name..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            icon={Search}
                        />
                        <Button variant="secondary" className="px-4">Search</Button>
                    </div>
                </div>

                <Table 
                    columns={columns} 
                    data={filteredData}
                    actions={actions} 
                    isLoading={loading}
                />
            </Card>
        </div>
    );
};

export default ExpiredMembers;
