import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Building2, MapPin, Phone, Mail, Users, CheckCircle } from 'lucide-react';
import Card from '../../components/Card';
import Input from '../../components/Input';
import Select from '../../components/Select';
import Button from '../../components/Button';
import { addGym } from '../../api/branchAdminApi';

const AddGym = () => {
    const navigate = useNavigate();
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        address: '',
        city: '',
        zip: '',
        status: 'active',
        manager: '',
        phone: '',
        email: '',
        capacity: ''
    });

    const handleSave = async (e) => {
        e.preventDefault();
        if (!formData.name || !formData.city || !formData.manager) {
            alert("Please fill in all required fields (Branch Name, City, Manager Name)");
            return;
        }

        setSaving(true);
        try {
            const response = await addGym(formData);
            if (response.success) {
                alert("Gym branch registered successfully!");
                navigate('/gyms/all');
            }
        } catch (error) {
            alert("Failed to register gym branch");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6 py-6 font-sans animate-in fade-in zoom-in duration-300">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="!p-2 hover:bg-slate-100 dark:hover:bg-slate-800">
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-800 dark:text-white tracking-tight">Add New Branch</h1>
                        <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm font-medium">Register a new gym location</p>
                    </div>
                </div>
                <div className="hidden sm:flex items-center gap-2 text-green-600 bg-green-50 dark:bg-green-900/20 px-3 py-1.5 rounded-full border border-green-100 dark:border-green-900/50">
                    <CheckCircle className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-widest">Enterprise Mode</span>
                </div>
            </div>

            <form onSubmit={handleSave} className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                    <Card title="Branch Details" className="h-full shadow-sm">
                        <div className="space-y-4">
                            <Input 
                                label="Branch Name *" 
                                placeholder="e.g. Downtown Fitness" 
                                value={formData.name}
                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                                icon={Building2}
                                required
                            />
                            <Input 
                                label="Address" 
                                placeholder="123 Main St" 
                                value={formData.address}
                                onChange={(e) => setFormData({...formData, address: e.target.value})}
                                icon={MapPin}
                            />
                            <div className="grid grid-cols-2 gap-4">
                                <Input 
                                    label="City *" 
                                    placeholder="New York" 
                                    value={formData.city}
                                    onChange={(e) => setFormData({...formData, city: e.target.value})}
                                    required
                                />
                                <Input 
                                    label="Zip Code" 
                                    placeholder="10001" 
                                    value={formData.zip}
                                    onChange={(e) => setFormData({...formData, zip: e.target.value})}
                                />
                            </div>
                            <Select 
                                label="Operational Status" 
                                options={[
                                    { value: 'active', label: 'Active' },
                                    { value: 'inactive', label: 'Inactive' },
                                    { value: 'maintenance', label: 'Under Maintenance' },
                                ]}
                                value={formData.status}
                                onChange={(val) => setFormData({...formData, status: val})}
                            />
                        </div>
                    </Card>

                    <Card title="Contact Information" className="h-full shadow-sm">
                        <div className="space-y-4">
                            <Input 
                                label="Manager Name *" 
                                placeholder="John Doe" 
                                value={formData.manager}
                                onChange={(e) => setFormData({...formData, manager: e.target.value})}
                                icon={Users}
                                required
                            />
                            <Input 
                                label="Phone Number" 
                                placeholder="+1 (555) 000-0000" 
                                value={formData.phone}
                                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                icon={Phone}
                            />
                            <Input 
                                label="Email Address" 
                                type="email" 
                                placeholder="branch@example.com" 
                                value={formData.email}
                                onChange={(e) => setFormData({...formData, email: e.target.value})}
                                icon={Mail}
                            />
                            <Input 
                                label="Max Capacity" 
                                type="number" 
                                placeholder="500" 
                                value={formData.capacity}
                                onChange={(e) => setFormData({...formData, capacity: e.target.value})}
                            />
                        </div>
                    </Card>
                </div>

                <div className="flex items-center justify-end gap-3 pt-4">
                    <Button variant="secondary" onClick={() => navigate(-1)} disabled={saving}>Cancel</Button>
                    <Button 
                        type="submit"
                        variant="primary"
                        icon={Save} 
                        isLoading={saving}
                        className="px-8 shadow-lg shadow-[#8e68e5]/20"
                    >
                        Save Branch
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default AddGym;
