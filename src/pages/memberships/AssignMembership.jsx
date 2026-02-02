import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, UserPlus } from 'lucide-react';
import Card from '../../components/Card';
import Input from '../../components/Input';
import Select from '../../components/Select';
import Button from '../../components/Button';
import { fetchAllMembers, fetchMembershipPlans, assignMembership } from '../../api/branchAdminApi';

const AssignMembership = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [members, setMembers] = useState([]);
    const [plans, setPlans] = useState([]);
    const [formData, setFormData] = useState({
        memberId: '',
        planId: '',
        startDate: new Date().toISOString().split('T')[0],
        paymentStatus: 'paid'
    });

    useEffect(() => {
        const loadInitialData = async () => {
            try {
                const [membersData, plansData] = await Promise.all([
                    fetchAllMembers(),
                    fetchMembershipPlans()
                ]);
                setMembers(membersData.map(m => ({ value: m.id.toString(), label: `${m.name} - ${m.id}` })));
                setPlans(plansData.map(p => ({ value: p.id.toString(), label: `${p.name} (${p.price})` })));
            } catch (error) {
                console.error("Failed to load initial data:", error);
            }
        };
        loadInitialData();
    }, []);

    const handleSelectChange = (name, value) => {
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async () => {
        setLoading(true);
        try {
            const response = await assignMembership(formData.memberId, formData.planId);
            if (response.success) {
                alert("Membership assigned successfully!");
                navigate('/memberships/plans');
            }
        } catch (error) {
            alert("Assignment failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6 py-6 font-sans">
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="!p-2">
                    <ArrowLeft className="w-5 h-5" />
                </Button>
                <div>
                    <h1 className="text-2xl font-bold text-slate-800 dark:text-white tracking-tight">Assign Membership</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Assign a new plan to a member</p>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <Card title="Selection" className="h-full">
                    <div className="space-y-4">
                        <Select 
                            label="Select Member" 
                            options={members}
                            placeholder="Search or select member"
                            value={formData.memberId}
                            onChange={(val) => handleSelectChange('memberId', val)}
                        />
                        <div className="text-center text-xs text-slate-400 font-medium">OR</div>
                        <Button variant="outline" className="w-full border-dashed" icon={UserPlus} onClick={() => navigate('/members/add')}>Register New Member</Button>
                        
                        <div className="pt-4 border-t border-slate-100">
                            <Select 
                                label="Select Plan" 
                                options={plans}
                                placeholder="Choose a plan"
                                value={formData.planId}
                                onChange={(val) => handleSelectChange('planId', val)}
                            />
                        </div>
                    </div>
                </Card>

                <Card title="Plan Details" className="h-full">
                    <div className="space-y-4">
                        <Input label="Start Date" name="startDate" type="date" value={formData.startDate} onChange={handleInputChange} />
                        <Input label="End Date" type="date" disabled value="2026-02-01" />
                        <div className="grid grid-cols-2 gap-4">
                            <Input label="Amount" placeholder="$50.00" disabled />
                            <Input label="Discount" placeholder="$0.00" />
                        </div>
                         <Select 
                            label="Payment Status" 
                            options={[
                                { value: 'paid', label: 'Paid' },
                                { value: 'pending', label: 'Pending' },
                                { value: 'due', label: 'Due Later' },
                            ]}
                            placeholder="Select Status"
                            value={formData.paymentStatus}
                            onChange={(val) => handleSelectChange('paymentStatus', val)}
                        />
                    </div>
                </Card>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4">
                <Button variant="secondary" onClick={() => navigate(-1)}>Cancel</Button>
                <Button icon={Save} onClick={handleSubmit} isLoading={loading}>Confirm Assignment</Button>
            </div>
        </div>
    );
};

export default AssignMembership;
