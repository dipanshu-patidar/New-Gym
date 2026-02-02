import React, { useState, useEffect, useCallback } from 'react';
import { Search, Filter, UserPlus, Clock, X, Mail, Phone, Building2 } from 'lucide-react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/Button';
import Input from '../../components/Input';
import Select from '../../components/Select';
import { fetchStaff, addStaff } from '../../api/branchAdminApi';

const Staff = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterRole, setFilterRole] = useState('All');
    const [staff, setStaff] = useState([]);
    const [loading, setLoading] = useState(true);

    // Modal State
    const [showAddModal, setShowAddModal] = useState(false);
    const [adding, setAdding] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        role: 'Front Desk',
        branch: '',
        shift: 'Morning (6AM - 2PM)'
    });

    const loadStaff = useCallback(async () => {
        setLoading(true);
        try {
            const data = await fetchStaff();
            setStaff(data);
        } catch (error) {
            console.error("Failed to fetch staff:", error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadStaff();
    }, [loadStaff]);

    const handleAddStaff = async (e) => {
        e.preventDefault();
        if (!formData.name) return;

        setAdding(true);
        try {
            const response = await addStaff(formData);
            if (response.success) {
                alert("Staff member added successfully!");
                setShowAddModal(false);
                setFormData({ name: '', role: 'Front Desk', branch: '', shift: 'Morning (6AM - 2PM)' });
                loadStaff();
            }
        } catch (error) {
            alert("Failed to add staff member");
        } finally {
            setAdding(false);
        }
    };

    const filteredData = staff.filter(row => {
        const matchesSearch = (row.name?.toLowerCase() || '').includes(searchTerm.toLowerCase());
        const matchesRole = filterRole === 'All' || row.role === filterRole;
        return matchesSearch && matchesRole;
    });

    const columns = [
        { header: 'Staff Name', accessor: 'name', render: (row) => (
            <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm">
                    {row.name?.charAt(0)}
                </div>
                <div>
                    <p className="font-bold text-slate-900 dark:text-white leading-none">{row.name}</p>
                    <p className="text-[10px] text-slate-400 font-mono mt-1 uppercase tracking-wider">{row.id || 'STF-NEW'}</p>
                </div>
            </div>
        )},
        { header: 'Role', accessor: 'role', render: (row) => (
            <span className="inline-flex items-center px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                {row.role}
            </span>
        )},
        { header: 'Branch', accessor: 'branch', render: (row) => <span className="text-sm font-medium text-slate-600 dark:text-slate-400">{row.branch}</span> },
        { header: 'Shift', accessor: 'shift', render: (row) => (
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                <Clock className="w-3 h-3 text-[#8e68e5]" /> {row.shift}
            </div>
        )},
        { header: 'Status', accessor: 'status', render: (row) => (
            <span className={`text-[10px] px-2 py-1 rounded-full font-bold uppercase tracking-widest
                ${row.status === 'Active' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-slate-100 text-slate-600'}`}>
                {row.status}
            </span>
        )},
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Staff Members</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">General employees and operations team</p>
                </div>
                <Button icon={UserPlus} onClick={() => setShowAddModal(true)} className="shadow-lg shadow-blue-500/10">
                    Add Staff
                </Button>
            </div>

            <Card className="shadow-sm">
                <div className="flex flex-col lg:flex-row gap-4 mb-6 lg:items-center">
                    <div className="flex-1 w-full lg:max-w-md flex flex-col sm:flex-row gap-2">
                        <Input 
                            containerClassName="flex-1 w-full"
                            placeholder="Search staff by name..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            icon={Search}
                            className="bg-white"
                        />
                        <Button variant="secondary" className="w-full sm:w-auto px-6 shadow-sm">Search</Button>
                    </div>
                    <div className="flex flex-wrap gap-2 w-full lg:w-auto">
                        <Button variant={filterRole === 'All' ? 'primary' : 'outline'} onClick={() => setFilterRole('All')} className="flex-1 sm:flex-none shadow-sm text-xs px-3">All</Button>
                        <Button variant={filterRole === 'Front Desk' ? 'primary' : 'outline'} onClick={() => setFilterRole('Front Desk')} className="flex-1 sm:flex-none shadow-sm text-xs px-3">Reception</Button>
                        <Button variant={filterRole === 'Operations' ? 'primary' : 'outline'} onClick={() => setFilterRole('Operations')} className="flex-1 sm:flex-none shadow-sm text-xs px-3">Operations</Button>
                    </div>
                </div>

                <Table 
                    columns={columns} 
                    data={filteredData}
                    isLoading={loading}
                    emptyMessage="No staff members found"
                />
            </Card>

            {/* Add Staff Modal */}
            {showAddModal && (
                <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
                    <Card className="w-full max-w-md shadow-2xl scale-in-center">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Register New Staff</h2>
                            <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        
                        <form onSubmit={handleAddStaff} className="space-y-5">
                            <Input 
                                label="Full Name"
                                placeholder="e.g. Alice Johnson"
                                value={formData.name}
                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                                icon={UserPlus}
                                required
                            />
                            
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Select 
                                    label="Role"
                                    options={[
                                        { value: 'Front Desk', label: 'Receptionist' },
                                        { value: 'Operations', label: 'Operations' },
                                        { value: 'Maintenance', label: 'Maintenance' },
                                        { value: 'Security', label: 'Security' }
                                    ]}
                                    value={formData.role}
                                    onChange={(val) => setFormData({...formData, role: val})}
                                />
                                <Input 
                                    label="Branch"
                                    placeholder="Main Downtown"
                                    value={formData.branch}
                                    onChange={(e) => setFormData({...formData, branch: e.target.value})}
                                    icon={Building2}
                                />
                            </div>

                            <Select 
                                label="Assigned Shift"
                                options={[
                                    { value: 'Morning (6AM - 2PM)', label: 'Morning (6AM - 2PM)' },
                                    { value: 'Afternoon (2PM - 10PM)', label: 'Afternoon (2PM - 10PM)' },
                                    { value: 'Night (10PM - 6AM)', label: 'Night (10PM - 6AM)' }
                                ]}
                                value={formData.shift}
                                onChange={(val) => setFormData({...formData, shift: val})}
                            />

                            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-100 dark:border-blue-900/50">
                                <p className="text-xs text-blue-700 dark:text-blue-300 leading-relaxed">
                                    New staff will be able to check-in members and manage locker assignments once their account is verified.
                                </p>
                            </div>

                            <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2">
                                <Button variant="ghost" className="w-full sm:flex-1" onClick={() => setShowAddModal(false)}>Cancel</Button>
                                <Button 
                                    type="submit"
                                    variant="primary" 
                                    className="w-full sm:flex-1 shadow-lg shadow-blue-500/20" 
                                    isLoading={adding}
                                >
                                    Confirm Staff
                                </Button>
                            </div>
                        </form>
                    </Card>
                </div>
            )}
        </div>
    );
};

export default Staff;
