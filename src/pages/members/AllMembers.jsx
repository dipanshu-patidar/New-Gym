import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Filter, FilterX, Edit, Eye, Download, Trash2 } from 'lucide-react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/Button';
import Input from '../../components/Input';
import StatusBadge from '../../components/StatusBadge';
import { fetchAllMembers, deleteMember, exportTable } from '../../api/branchAdminApi';

const AllMembers = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);

    const loadMembers = async () => {
        setLoading(true);
        try {
            const data = await fetchAllMembers({ search: searchTerm });
            setMembers(data);
        } catch (error) {
            console.error("Failed to fetch members:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadMembers();
    }, []);

    const handleSearch = (e) => {
        const value = e.target.value;
        setSearchTerm(value);
    };

    const handleApplyFilter = () => {
        loadMembers();
    };

    const handleClearFilter = () => {
        setSearchTerm('');
        loadMembers();
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this member?")) {
            try {
                await deleteMember(id);
                setMembers(prev => prev.filter(m => m.id !== id));
            } catch (error) {
                alert("Failed to delete member");
            }
        }
    };

    const handleExport = () => {
        exportTable('members');
    };

    const columns = [
        { header: 'Member', accessor: 'name', render: (row) => (
            <div>
                <p className="font-medium text-slate-900 dark:text-white">{row.name}</p>
                <p className="text-xs text-slate-500">ID: #{row.id.toString().substring(0, 4)}</p>
            </div>
        )},
        { header: 'Membership', accessor: 'plan', render: (row) => <span className="text-slate-700 dark:text-slate-300">{row.plan}</span> },
        { header: 'Status', accessor: 'status', render: (row) => <StatusBadge status={row.status} /> },
        { header: 'Joined', accessor: 'joinDate' },
        { header: 'Expires', accessor: 'expiryDate' },
        { header: 'Balance', accessor: 'balance', render: (row) => (
            <span className={row.balance !== '$0.00' ? 'text-red-600 font-medium' : 'text-slate-500'}>
                {row.balance}
            </span>
        )},
    ];

    const actions = (row) => (
        <div className="flex justify-end gap-2">
            <Button variant="ghost" size="sm" icon={Eye} className="!px-2 text-slate-500" onClick={() => navigate(`/members/view/${row.id}`)} />
            <Button variant="ghost" size="sm" icon={Edit} className="!px-2 text-[#8e68e5]" onClick={() => navigate(`/members/edit/${row.id}`)} />
            <Button variant="ghost" size="sm" icon={Trash2} className="!px-2 text-red-500" onClick={() => handleDelete(row.id)} />
        </div>
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">All Members</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Manage and view all registered members</p>
                </div>
                <div className="flex gap-3 w-full sm:w-auto">
                    <Button variant="outline" icon={Download} onClick={handleExport}>Export CSV</Button>
                    <Button onClick={() => navigate('/members/add')} icon={Plus}>Add Member</Button>
                </div>
            </div>

            <Card className="overflow-hidden">
                <div className="flex flex-col gap-4 mb-6 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg border border-slate-100 dark:border-slate-700/50">
                    <div className="flex flex-col sm:flex-row gap-2 w-full">
                        <Input 
                            containerClassName="flex-1 w-full"
                            placeholder="Search by name, email or ID..." 
                            value={searchTerm}
                            onChange={handleSearch}
                            icon={Search}
                            className="bg-white dark:bg-slate-800"
                        />
                        <Button variant="secondary" onClick={loadMembers} className="w-full sm:w-auto px-6">Search</Button>
                    </div>
                    <div className="flex gap-2 w-full justify-between items-center sm:justify-start">
                        <div className="flex gap-2 w-full sm:w-auto">
                            <Button variant="outline" icon={Filter} className="flex-1 sm:flex-none bg-white dark:bg-slate-800" onClick={handleApplyFilter}>Advanced</Button>
                            <Button variant="ghost" icon={FilterX} className="flex-1 sm:flex-none text-slate-400" onClick={handleClearFilter}>Reset</Button>
                        </div>
                    </div>
                </div>

                <Table 
                    columns={columns} 
                    data={members} 
                    actions={actions} 
                    isLoading={loading}
                />
            </Card>
        </div>
    );
};

export default AllMembers;
