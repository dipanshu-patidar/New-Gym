import React, { useState, useEffect, useCallback } from 'react';
import { Search, Filter, ShieldCheck, Mail, Phone, MoreVertical, X, UserPlus, Building2 } from 'lucide-react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { fetchManagers, addManager } from '../../api/branchAdminApi';

const Managers = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [managers, setManagers] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // Modal State
    const [showAddModal, setShowAddModal] = useState(false);
    const [adding, setAdding] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        branch: ''
    });

    const loadManagers = useCallback(async () => {
        setLoading(true);
        try {
            const data = await fetchManagers();
            setManagers(data);
        } catch (error) {
            console.error("Failed to fetch managers:", error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadManagers();
    }, [loadManagers]);

    const handleAddManager = async (e) => {
        e.preventDefault();
        if (!formData.name || !formData.email) return;

        setAdding(true);
        try {
            const response = await addManager(formData);
            if (response.success) {
                alert("Manager added successfully!");
                setShowAddModal(false);
                setFormData({ name: '', email: '', phone: '', branch: '' });
                loadManagers();
            }
        } catch (error) {
            alert("Failed to add manager");
        } finally {
            setAdding(false);
        }
    };

    const filteredData = managers.filter(row => {
        const matchesSearch = (row.name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) || 
                              (row.email?.toLowerCase() || '').includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'All' || row.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const columns = [
        { header: 'Manager', accessor: 'name', render: (row) => (
            <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center font-bold text-sm shadow-sm">
                    {row.name?.charAt(0)}
                </div>
                <div>
                    <p className="font-bold text-slate-900 dark:text-white leading-none">{row.name}</p>
                    <p className="text-[10px] text-slate-400 font-mono mt-1 uppercase tracking-wider">{row.id}</p>
                </div>
            </div>
        )},
        { header: 'Contact', accessor: 'email', render: (row) => (
            <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                    <Mail className="w-3 h-3 text-[#8e68e5]" /> {row.email}
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                    <Phone className="w-3 h-3 text-[#8e68e5]" /> {row.phone}
                </div>
            </div>
        )},
        { header: 'Branch', accessor: 'branch', render: (row) => <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{row.branch}</span> },
        { header: 'Joined', accessor: 'joinedDate', render: (row) => <span className="text-xs font-semibold text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">{row.joinedDate}</span> },
        { header: 'Status', accessor: 'status', render: (row) => (
            <span className={`text-[10px] px-2 py-1 rounded-full font-bold uppercase tracking-widest
                ${row.status === 'Active' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 
                  'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                }`}>
                {row.status}
            </span>
        )},
    ];

    const actions = (row) => (
        <div className="flex justify-end">
           <Button size="sm" variant="ghost" icon={MoreVertical} className="text-slate-400" />
        </div>
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Managers</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Admin-level staff and branch heads</p>
                </div>
                <Button icon={ShieldCheck} onClick={() => setShowAddModal(true)} className="shadow-lg shadow-[#8e68e5]/20">
                    Add Manager
                </Button>
            </div>

            <Card className="shadow-sm">
                <div className="flex flex-col lg:flex-row gap-4 mb-6 lg:items-center">
                    <div className="flex-1 w-full lg:max-w-md flex flex-col sm:flex-row gap-2">
                        <Input 
                            containerClassName="flex-1 w-full"
                            placeholder="Search by name or email..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            icon={Search}
                            className="bg-white"
                        />
                        <Button variant="secondary" className="w-full sm:w-auto px-6 shadow-sm">Search</Button>
                    </div>
                    <div className="flex gap-2 w-full lg:w-auto">
                        <Button variant={statusFilter === 'All' ? 'primary' : 'outline'} onClick={() => setStatusFilter('All')} className="flex-1 sm:flex-none shadow-sm text-xs px-3">All</Button>
                        <Button variant={statusFilter === 'Active' ? 'primary' : 'outline'} onClick={() => setStatusFilter('Active')} className="flex-1 sm:flex-none shadow-sm text-xs px-3">Active</Button>
                    </div>
                </div>

                <Table 
                    columns={columns} 
                    data={filteredData}
                    actions={actions}
                    isLoading={loading}
                    emptyMessage="No managers found"
                />
            </Card>

            {/* Add Manager Modal */}
            {showAddModal && (
                <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
                    <Card className="w-full max-w-md shadow-2xl scale-in-center">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Add New Manager</h2>
                            <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        
                        <form onSubmit={handleAddManager} className="space-y-5">
                            <Input 
                                label="Full Name"
                                placeholder="e.g. Robert Fox"
                                value={formData.name}
                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                                icon={UserPlus}
                                required
                            />
                            
                            <Input 
                                label="Email Address"
                                type="email"
                                placeholder="robert@example.com"
                                value={formData.email}
                                onChange={(e) => setFormData({...formData, email: e.target.value})}
                                icon={Mail}
                                required
                            />

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Input 
                                    label="Phone Number"
                                    placeholder="+1 (555) 000-0000"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                    icon={Phone}
                                />
                                <Input 
                                    label="Assigned Branch"
                                    placeholder="Main Downtown"
                                    value={formData.branch}
                                    onChange={(e) => setFormData({...formData, branch: e.target.value})}
                                    icon={Building2}
                                />
                            </div>

                            <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-100 dark:border-slate-700/50">
                                <p className="text-xs text-slate-500 leading-relaxed">
                                    New managers will receive an email to set their password. They will have full access to branch analytics and staff management.
                                </p>
                            </div>

                            <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2">
                                <Button variant="ghost" className="w-full sm:flex-1" onClick={() => setShowAddModal(false)}>Cancel</Button>
                                <Button 
                                    type="submit"
                                    variant="primary" 
                                    className="w-full sm:flex-1 shadow-lg shadow-[#8e68e5]/20" 
                                    isLoading={adding}
                                >
                                    Add Manager
                                </Button>
                            </div>
                        </form>
                    </Card>
                </div>
            )}
        </div>
    );
};

export default Managers;
