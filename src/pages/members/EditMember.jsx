import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, User, Mail, Phone, Calendar, Loader2 } from 'lucide-react';
import Card from '../../components/Card';
import Input from '../../components/Input';
import Select from '../../components/Select';
import Button from '../../components/Button';
import { updateMember, fetchMembershipPlans, fetchAllMembers } from '../../api/branchAdminApi';

const EditMember = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [plans, setPlans] = useState([]);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        gender: '',
        plan: '',
        startDate: '',
        status: '',
        notes: ''
    });

    useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            try {
                const [membersData, plansData] = await Promise.all([
                    fetchAllMembers(),
                    fetchMembershipPlans()
                ]);
                
                const member = membersData.find(m => m.id.toString() === id);
                if (member) {
                    setFormData({
                        name: member.name || '',
                        email: member.email || '',
                        phone: member.phone || '',
                        gender: member.gender || 'male',
                        plan: member.plan || '',
                        startDate: member.joinDate || new Date().toISOString().split('T')[0],
                        status: member.status?.toLowerCase() || 'active',
                        notes: member.notes || ''
                    });
                } else {
                    alert("Member not found");
                    navigate('/members/all');
                }

                setPlans(plansData.map(p => ({ 
                    value: p.name, 
                    label: `${p.name} (${p.price}/${p.duration})` 
                })));
            } catch (error) {
                console.error("Failed to load member data:", error);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, [id, navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSelectChange = (name, value) => {
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async () => {
        setSubmitting(true);
        try {
            await updateMember(id, formData);
            alert("Member updated successfully!");
            navigate('/members/all');
        } catch (error) {
            alert("Failed to update member");
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center p-20 space-y-4">
                <Loader2 className="w-10 h-10 text-[#8e68e5] animate-spin" />
                <p className="text-slate-500 font-medium">Loading profile details...</p>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto space-y-6 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="!p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full">
                    <ArrowLeft className="w-5 h-5" />
                </Button>
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Edit Member Profile</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Update details for {formData.name}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <Card title="Basic Information">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input label="Full Name" name="name" icon={User} value={formData.name} onChange={handleChange} />
                            <Input label="Email Address" name="email" type="email" icon={Mail} value={formData.email} onChange={handleChange} />
                            <Input label="Phone Number" name="phone" icon={Phone} value={formData.phone} onChange={handleChange} />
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
                                label="Current Plan"
                                value={formData.plan}
                                onChange={(val) => handleSelectChange('plan', val)}
                                options={plans}
                            />
                            <Input label="Join Date" name="startDate" type="date" icon={Calendar} value={formData.startDate} onChange={handleChange} />
                        </div>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card title="Account Status">
                        <div className="space-y-4">
                            <Select 
                                label="Status"
                                value={formData.status}
                                onChange={(val) => handleSelectChange('status', val)}
                                options={[
                                    { value: 'active', label: 'Active' },
                                    { value: 'blocked', label: 'Blocked' },
                                    { value: 'expired', label: 'Expired' }
                                ]}
                            />
                        </div>
                    </Card>

                    <Card title="Notes">
                        <textarea 
                            name="notes"
                            className="w-full rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm p-3 focus:outline-none focus:ring-1 focus:ring-[#8e68e5] min-h-[120px]"
                            placeholder="Internal notes..."
                            value={formData.notes}
                            onChange={handleChange}
                        ></textarea>
                    </Card>
                </div>
            </div>

            <div className="flex flex-col-reverse sm:flex-row items-center justify-end gap-3 pt-6 border-t border-slate-200 dark:border-slate-700">
                <Button variant="ghost" className="w-full sm:w-auto" onClick={() => navigate(-1)}>Cancel</Button>
                <Button 
                    icon={submitting ? null : Save} 
                    onClick={handleSubmit} 
                    isLoading={submitting}
                    className="w-full sm:w-auto bg-[#8e68e5] hover:bg-[#7a56c7]"
                >
                    Save Changes
                </Button>
            </div>
        </div>
    );
};

export default EditMember;
