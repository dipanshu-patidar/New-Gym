import React, { useState, useEffect, useCallback } from 'react';
import { Plus, Search, Filter, Edit, Trash2, X, DollarSign, Clock, FileText } from 'lucide-react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { fetchMembershipPlans, addMembershipPlan, deleteMembershipPlan } from '../../api/branchAdminApi';

const MembershipPlans = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [plans, setPlans] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // Modal & Form State
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [creating, setCreating] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        duration: '1 Month'
    });

    const loadPlans = useCallback(async () => {
        setLoading(true);
        try {
            const data = await fetchMembershipPlans();
            setPlans(data);
        } catch (error) {
            console.error("Failed to fetch plans:", error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadPlans();
    }, [loadPlans]);

    const handleCreatePlan = async (e) => {
        e.preventDefault();
        if (!formData.name || !formData.price) return;
        
        setCreating(true);
        try {
            await addMembershipPlan({
                ...formData,
                price: formData.price.startsWith('$') ? formData.price : `$${formData.price}`
            });
            setShowCreateModal(false);
            setFormData({ name: '', price: '', duration: '1 Month' });
            loadPlans();
            alert("Membership plan created successfully!");
        } catch (error) {
            alert("Failed to create plan");
        } finally {
            setCreating(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this plan?")) {
            try {
                await deleteMembershipPlan(id);
                loadPlans();
                alert("Plan deleted successfully");
            } catch (error) {
                alert("Failed to delete plan");
            }
        }
    };

    const filteredPlans = plans.filter(plan => 
        plan.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const columns = [
        { header: 'Plan Name', accessor: 'name', render: (row) => <span className="font-bold text-slate-900 dark:text-white">{row.name}</span> },
        { header: 'Price', accessor: 'price', render: (row) => <span className="text-[#8e68e5] font-bold">{row.price}</span> },
        { header: 'Duration', accessor: 'duration' },
        { header: 'Status', accessor: 'status', render: (row) => (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                {row.status || 'Active'}
            </span>
        )},
    ];

    const actions = (row) => (
        <div className="flex items-center justify-end gap-2">
            <Button variant="ghost" size="sm" className="!p-1 text-slate-400 hover:text-[#8e68e5]">
                <Edit className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="!p-1 text-slate-400 hover:text-red-600" onClick={() => handleDelete(row.id)}>
                <Trash2 className="w-4 h-4" />
            </Button>
        </div>
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Membership Plans</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Configure your gym membership packages</p>
                </div>
                <Button icon={Plus} onClick={() => setShowCreateModal(true)} className="shadow-lg shadow-[#8e68e5]/20">
                    Create New Plan
                </Button>
            </div>

            <Card>
                <div className="flex flex-col sm:flex-row gap-4 mb-6 items-center">
                    <div className="flex-1 max-w-md flex gap-2">
                        <Input 
                            containerClassName="flex-1"
                            placeholder="Search by plan name..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            icon={Search}
                        />
                        <Button variant="secondary" className="px-4">Search</Button>
                    </div>
                </div>
                
                <Table 
                    columns={columns} 
                    data={filteredPlans} 
                    actions={actions}
                    isLoading={loading}
                />
            </Card>

            {/* Create Plan Modal */}
            {showCreateModal && (
                <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
                    <Card className="w-full max-w-md shadow-2xl scale-in-center">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white">New Membership Plan</h2>
                            <button onClick={() => setShowCreateModal(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        
                        <form onSubmit={handleCreatePlan} className="space-y-5">
                            <Input 
                                label="Plan Name"
                                placeholder="e.g. Platinum Annual"
                                value={formData.name}
                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                                icon={FileText}
                                required
                            />
                            
                            <div className="grid grid-cols-2 gap-4">
                                <Input 
                                    label="Price ($)"
                                    placeholder="99.99"
                                    type="number"
                                    step="0.01"
                                    value={formData.price}
                                    onChange={(e) => setFormData({...formData, price: e.target.value})}
                                    icon={DollarSign}
                                    required
                                />
                                <div className="space-y-1.5">
                                    <label className="text-xs font-medium uppercase tracking-wide text-slate-500">Duration</label>
                                    <select 
                                        className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-md focus:border-[#8e68e5] outline-none transition-colors"
                                        value={formData.duration}
                                        onChange={(e) => setFormData({...formData, duration: e.target.value})}
                                    >
                                        <option>1 Month</option>
                                        <option>3 Months</option>
                                        <option>6 Months</option>
                                        <option>1 Year</option>
                                    </select>
                                </div>
                            </div>

                            <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-100 dark:border-slate-700/50">
                                <p className="text-xs text-slate-500 leading-relaxed">
                                    Once created, members can be assigned to this plan. You can edit the pricing later, but it won't affect existing active memberships.
                                </p>
                            </div>

                            <div className="flex gap-3 pt-2">
                                <Button variant="ghost" className="flex-1" onClick={() => setShowCreateModal(false)}>Cancel</Button>
                                <Button 
                                    type="submit"
                                    variant="primary" 
                                    className="flex-1 shadow-lg shadow-[#8e68e5]/20" 
                                    isLoading={creating}
                                >
                                    Create Plan
                                </Button>
                            </div>
                        </form>
                    </Card>
                </div>
            )}
        </div>
    );
};

export default MembershipPlans;
