import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Filter } from 'lucide-react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/Button';
import Input from '../../components/Input';
import StatusBadge from '../../components/StatusBadge';
import { fetchAllMembers, upgradeMembership } from '../../api/branchAdminApi';

const ActiveMembers = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadActiveMembers = async () => {
            setLoading(true);
            try {
                // Fetch all and filter client-side for now, or use API filter if it supports it
                const data = await fetchAllMembers({ status: 'Active' });
                setMembers(data.filter(m => m.status === 'Active'));
            } catch (error) {
                console.error("Failed to fetch active members:", error);
            } finally {
                setLoading(false);
            }
        };
        loadActiveMembers();
    }, []);

    const filteredData = members.filter(member => 
        member.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleUpgrade = async (id) => {
        if (window.confirm("Upgrade this membership?")) {
            try {
                await upgradeMembership(id, 'premium');
                const data = await fetchAllMembers();
                setMembers(data.filter(m => m.status === 'Active'));
            } catch (error) {
                alert("Upgrade failed");
            }
        }
    };

    const columns = [
        { header: 'Member Name', accessor: 'name', render: (row) => <span className="font-medium text-slate-900 dark:text-white">{row.name}</span> },
        { header: 'Current Plan', accessor: 'plan' },
        { header: 'Status', accessor: 'status', render: (row) => <StatusBadge status={row.status} /> },
        { header: 'Expiry Date', accessor: 'expiryDate' },
        { header: 'Last Visit', accessor: 'lastVisit', render: () => <span className="text-slate-500">2 days ago</span> }, 
    ];

    const actions = (row) => (
        <div className="flex justify-end">
            <Button size="sm" variant="outline" className="text-[#8e68e5] border-[#8e68e5]/20 hover:bg-[#8e68e5]/5" onClick={() => handleUpgrade(row.id)}>Upgrade</Button>
        </div>
    );

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Active Members</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Currently active subscriptions ({filteredData.length})</p>
                </div>
                <Button onClick={() => navigate('/members/add')} icon={Plus}>Add Member</Button>
            </div>

            <Card>
                <div className="flex flex-col sm:flex-row gap-4 mb-6 items-center">
                    <div className="flex-1 max-w-md flex gap-2">
                        <Input 
                            containerClassName="flex-1"
                            placeholder="Search active members..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            icon={Search}
                        />
                        <Button variant="secondary" className="px-4">Search</Button>
                    </div>
                    <Button variant="outline" icon={Filter}>Filters</Button>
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

export default ActiveMembers;
