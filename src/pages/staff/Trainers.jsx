import React, { useState, useEffect, useCallback } from 'react';
import { Search, Dumbbell, Users, X, UserPlus, Mail, Phone, Building2 } from 'lucide-react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/Button';
import Input from '../../components/Input';
import Select from '../../components/Select';
import { fetchTrainers, addTrainer } from '../../api/branchAdminApi';

const Trainers = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [trainers, setTrainers] = useState([]);
    const [loading, setLoading] = useState(true);

    // Modal State
    const [showAddModal, setShowAddModal] = useState(false);
    const [adding, setAdding] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        specialization: 'Personal Training',
        branch: '',
        bio: ''
    });

    const loadTrainers = useCallback(async () => {
        setLoading(true);
        try {
            const data = await fetchTrainers();
            setTrainers(data);
        } catch (error) {
            console.error("Failed to fetch trainers:", error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadTrainers();
    }, [loadTrainers]);

    const handleAddTrainer = async (e) => {
        e.preventDefault();
        if (!formData.name) return;

        setAdding(true);
        try {
            const response = await addTrainer(formData);
            if (response.success) {
                alert("Trainer added successfully!");
                setShowAddModal(false);
                setFormData({ name: '', specialization: 'Personal Training', branch: '', bio: '' });
                loadTrainers();
            }
        } catch (error) {
            alert("Failed to add trainer");
        } finally {
            setAdding(false);
        }
    };

    const filteredData = trainers.filter(row => {
        const matchesSearch = (row.name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
                              (row.specialization?.toLowerCase() || '').includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'All' || row.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const columns = [
        { header: 'Trainer', accessor: 'name', render: (row) => (
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-600 border border-slate-200">
                    {row.name?.charAt(0)}
                </div>
                <div>
                    <p className="font-bold text-slate-900 dark:text-white leading-none">{row.name}</p>
                    <p className="text-[10px] text-slate-400 font-mono mt-1 uppercase tracking-wider">{row.id || 'TRN-NEW'}</p>
                </div>
            </div>
        )},
        { header: 'Specialization', accessor: 'specialization', render: (row) => (
            <div className="flex items-center gap-2">
                <Dumbbell className="w-3.5 h-3.5 text-[#8e68e5]" />
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">{row.specialization}</span>
            </div>
        )},
        { header: 'Branch', accessor: 'branch', render: (row) => <span className="text-sm font-medium text-slate-500">{row.branch}</span> },
        { header: 'Clients', accessor: 'clients', render: (row) => (
            <div className="flex items-center gap-1.5">
                <div className="flex -space-x-2">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="w-6 h-6 rounded-full border-2 border-white dark:border-slate-800 bg-slate-200" />
                    ))}
                </div>
                <span className="text-xs font-bold text-slate-900 dark:text-white ml-1">{row.clients} Active</span>
            </div>
        )},
        { header: 'Status', accessor: 'status', render: (row) => (
            <span className={`text-[10px] px-2 py-1 rounded-full font-bold uppercase tracking-widest
                ${row.status === 'Active' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700'}`}>
                {row.status}
            </span>
        )},
    ];

    const actions = (row) => (
        <div className="flex justify-end gap-2">
           <Button variant="ghost" size="sm" className="text-[#8e68e5] hover:bg-[#8e68e5]/5 font-bold text-xs uppercase tracking-wider">Assignments</Button>
        </div>
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Fitness Trainers</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Personal trainers and fitness coaches</p>
                </div>
                <Button icon={Dumbbell} onClick={() => setShowAddModal(true)} className="shadow-lg shadow-[#8e68e5]/20">
                    Add Trainer
                </Button>
            </div>

            <Card className="shadow-sm">
                <div className="flex flex-col lg:flex-row gap-4 mb-6 lg:items-center">
                    <div className="flex-1 w-full lg:max-w-md flex flex-col sm:flex-row gap-2">
                        <Input 
                            containerClassName="flex-1 w-full"
                            placeholder="Search by name or skill..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            icon={Search}
                            className="bg-white"
                        />
                        <Button variant="secondary" className="w-full sm:w-auto px-6 shadow-sm">Search</Button>
                    </div>
                    <div className="flex gap-2 w-full sm:w-auto">
                        <Button variant={statusFilter === 'All' ? 'primary' : 'outline'} onClick={() => setStatusFilter('All')} className="flex-1 sm:flex-none shadow-sm text-xs px-3">All</Button>
                        <Button variant={statusFilter === 'Active' ? 'primary' : 'outline'} onClick={() => setStatusFilter('Active')} className="flex-1 sm:flex-none shadow-sm text-xs px-3">Active</Button>
                    </div>
                </div>

                <Table 
                    columns={columns} 
                    data={filteredData}
                    actions={actions}
                    isLoading={loading}
                    emptyMessage="No trainers found"
                />
            </Card>

            {/* Add Trainer Modal */}
            {showAddModal && (
                <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
                    <Card className="w-full max-w-lg shadow-2xl scale-in-center">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Add New Trainer</h2>
                            <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        
                        <form onSubmit={handleAddTrainer} className="space-y-5">
                            <Input 
                                label="Full Name"
                                placeholder="e.g. Mark Robinson"
                                value={formData.name}
                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                                icon={UserPlus}
                                required
                            />
                            
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Select 
                                    label="Specialization"
                                    options={[
                                        { value: 'Personal Training', label: 'Personal Training' },
                                        { value: 'Yoga & Pilates', label: 'Yoga & Pilates' },
                                        { value: 'HIIT & Group', label: 'HIIT & Group' },
                                        { value: 'Strength & Conditioning', label: 'Strength & Conditioning' }
                                    ]}
                                    value={formData.specialization}
                                    onChange={(val) => setFormData({...formData, specialization: val})}
                                />
                                <Input 
                                    label="Branch"
                                    placeholder="Main Downtown"
                                    value={formData.branch}
                                    onChange={(e) => setFormData({...formData, branch: e.target.value})}
                                    icon={Building2}
                                />
                            </div>

                            <Input 
                                label="Brief Bio"
                                placeholder="Short description of experience and certifications..."
                                value={formData.bio}
                                onChange={(e) => setFormData({...formData, bio: e.target.value})}
                                icon={Users}
                            />

                            <div className="bg-[#8e68e5]/5 dark:bg-[#8e68e5]/10 p-4 rounded-xl border border-[#8e68e5]/20">
                                <p className="text-xs text-[#8e68e5] font-medium leading-relaxed">
                                    New trainers will be automatically set to Active status and will appear in the member assignment list.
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
                                    Add Trainer
                                </Button>
                            </div>
                        </form>
                    </Card>
                </div>
            )}
        </div>
    );
};

export default Trainers;
