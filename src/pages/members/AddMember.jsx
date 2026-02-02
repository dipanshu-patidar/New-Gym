import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, User, Mail, Phone, Calendar } from 'lucide-react';
import Card from '../../components/Card';
import Input from '../../components/Input';
import Select from '../../components/Select';
import Button from '../../components/Button';
import { addMember, fetchMembershipPlans } from '../../api/branchAdminApi';

const AddMember = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [plans, setPlans] = useState([]);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        gender: '',
        planId: '',
        frequency: 'monthly',
        startDate: new Date().toISOString().split('T')[0],
        status: 'active',
        notes: ''
    });

    useEffect(() => {
        const loadPlans = async () => {
            try {
                const data = await fetchMembershipPlans();
                setPlans(data.map(p => ({ value: p.id.toString(), label: `${p.name} (${p.price}/${p.duration === '1 Month' ? 'mo' : p.duration})` })));
            } catch (error) {
                console.error("Failed to load plans:", error);
            }
        };
        loadPlans();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSelectChange = (name, value) => {
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async () => {
        setLoading(true);
        try {
            const response = await addMember(formData);
            if (response.success) {
                alert("Member added successfully!");
                navigate('/members/all');
            }
        } catch (error) {
            alert("Failed to add member");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-5xl mx-auto space-y-6 pb-12">
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="!p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full">
                    <ArrowLeft className="w-5 h-5" />
                </Button>
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Add New Member</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Create a new member profile and assign membership</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Main Info */}
                <div className="lg:col-span-2 space-y-6">
                    <Card title="Basic Information">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input label="Full Name" name="name" placeholder="e.g. John Doe" icon={User} value={formData.name} onChange={handleChange} />
                            <Input label="Email Address" name="email" placeholder="john@example.com" type="email" icon={Mail} value={formData.email} onChange={handleChange} />
                            <Input label="Phone Number" name="phone" placeholder="+1 (555) 000-0000" icon={Phone} value={formData.phone} onChange={handleChange} />
                            <Select 
                                label="Gender"
                                value={formData.gender}
                                onChange={(val) => handleSelectChange('gender', val)}
                                options={[
                                    { value: 'male', label: 'Male' },
                                    { value: 'female', label: 'Female' },
                                    { value: 'other', label: 'Other' }
                                ]}
                            />
                        </div>
                    </Card>

                    <Card title="Membership Details">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Select 
                                label="Membership Plan"
                                placeholder="Choose a plan"
                                value={formData.plan}
                                onChange={(val) => handleSelectChange('plan', val)}
                                options={plans}
                            />
                            <Input label="Start Date" name="startDate" type="date" icon={Calendar} value={formData.startDate} onChange={handleChange} />
                        </div>
                    </Card>
                </div>

                {/* Right Column - Secondary Info */}
                <div className="space-y-6">
                    <Card title="Account Info">
                        <div className="space-y-4">
                            <Select 
                                label="Status"
                                value={formData.status}
                                onChange={(val) => handleSelectChange('status', val)}
                                options={[
                                    { value: 'active', label: 'Active' },
                                    { value: 'pending', label: 'Pending' }
                                ]}
                            />
                        </div>
                    </Card>

                    <Card title="Notes">
                        <textarea 
                            name="notes"
                            className="w-full rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm p-3 focus:outline-none focus:ring-1 focus:ring-[#8e68e5] min-h-[120px]"
                            placeholder="Add any internal notes..."
                            value={formData.notes}
                            onChange={handleChange}
                        ></textarea>
                    </Card>
                </div>
            </div>

            <div className="flex flex-col-reverse sm:flex-row items-center justify-end gap-3 pt-6 border-t border-slate-200 dark:border-slate-700">
                <Button variant="ghost" className="w-full sm:w-auto" onClick={() => navigate(-1)}>Cancel</Button>
                <Button icon={Save} className="w-full sm:w-auto" onClick={handleSubmit} isLoading={loading}>Create Member</Button>
            </div>
        </div>
    );
};

export default AddMember;
