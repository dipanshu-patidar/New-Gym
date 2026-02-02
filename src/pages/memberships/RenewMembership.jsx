import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, RefreshCw, CheckCircle2, User } from 'lucide-react';
import Card from '../../components/Card';
import Input from '../../components/Input';
import Select from '../../components/Select';
import Button from '../../components/Button';
import { fetchAllMembers, fetchMembershipPlans, upgradeMembership } from '../../api/branchAdminApi';

const RenewMembership = () => {
    const navigate = useNavigate();
    const [members, setMembers] = useState([]);
    const [plans, setPlans] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    
    const [selectedMemberId, setSelectedMemberId] = useState('');
    const [selectedPlanId, setSelectedPlanId] = useState('');
    const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
    const [duration, setDuration] = useState('12 Months');

    useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            try {
                const [membersData, plansData] = await Promise.all([
                    fetchAllMembers(),
                    fetchMembershipPlans()
                ]);
                setMembers(membersData);
                setPlans(plansData);
            } catch (error) {
                console.error("Failed to load renewal data:", error);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    const selectedMember = members.find(m => m.id.toString() === selectedMemberId);

    const handleProcessRenewal = async () => {
        if (!selectedMemberId || !selectedPlanId) {
            alert("Please select a member and a plan");
            return;
        }

        setSubmitting(true);
        try {
            const plan = plans.find(p => p.id.toString() === selectedPlanId);
            await upgradeMembership(selectedMemberId, plan?.name || 'Premium');
            alert("Membership renewed successfully!");
            navigate('/members/active');
        } catch (error) {
            alert("Failed to process renewal");
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <div className="p-8 text-center text-slate-500">Loading renewal details...</div>;

    return (
        <div className="max-w-4xl mx-auto space-y-6 py-6 font-sans animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="!p-2">
                    <ArrowLeft className="w-5 h-5" />
                </Button>
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Upgrade / Renew Plan</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Extend validity or upgrade membership tier</p>
                </div>
            </div>

            <Card>
                <div className="space-y-6">
                    <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl">
                        <Select 
                            label="Search Member to Renew" 
                            value={selectedMemberId}
                            onChange={(e) => setSelectedMemberId(e.target.value)}
                            options={members.map(m => ({ 
                                value: m.id.toString(), 
                                label: `${m.name} (${m.status})` 
                            }))}
                            placeholder="Select member..."
                        />
                    </div>

                    <div className="grid gap-6 md:grid-cols-2">
                        <div className="space-y-4 p-5 border rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm transition-all duration-300">
                            <h3 className="font-bold text-slate-800 dark:text-white flex items-center gap-2">
                                <User className="w-4 h-4 text-[#8e68e5]" />
                                Client Profile
                            </h3>
                            {selectedMember ? (
                                <div className="space-y-3 divide-y dark:divide-slate-800">
                                    <div className="py-2">
                                        <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Name</p>
                                        <p className="font-semibold text-slate-900 dark:text-white">{selectedMember.name}</p>
                                    </div>
                                    <div className="py-2">
                                        <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Current Plan</p>
                                        <p className="font-semibold text-slate-900 dark:text-white">{selectedMember.plan}</p>
                                    </div>
                                    <div className="py-2">
                                        <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Status</p>
                                        <span className={`inline-block mt-1 px-2 py-0.5 rounded text-xs font-bold
                                            ${selectedMember.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                            {selectedMember.status}
                                        </span>
                                    </div>
                                    <div className="py-2">
                                        <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Expiry Date</p>
                                        <p className="font-semibold text-slate-900 dark:text-white">{selectedMember.expiryDate}</p>
                                    </div>
                                </div>
                            ) : (
                                <div className="py-8 text-center bg-slate-50 dark:bg-slate-800/30 rounded-lg border border-dashed border-slate-200 dark:border-slate-700">
                                    <p className="text-sm text-slate-400">Select a member to view details</p>
                                </div>
                            )}
                        </div>

                        <div className="space-y-4">
                            <h3 className="font-bold text-slate-800 dark:text-white">Renewal Details</h3>
                            <Select 
                                label="Choose New Plan" 
                                value={selectedPlanId}
                                onChange={(e) => setSelectedPlanId(e.target.value)}
                                options={plans.map(p => ({ 
                                    value: p.id.toString(), 
                                    label: `${p.name} (${p.price}/${p.duration})` 
                                }))}
                                placeholder="Select Plan"
                            />
                            <div className="grid grid-cols-2 gap-4">
                                 <Input 
                                    label="New Start Date" 
                                    type="date" 
                                    value={startDate}
                                    onChange={(e) => setStartDate(e.target.value)}
                                 />
                                 <Input 
                                    label="Duration" 
                                    value={duration}
                                    onChange={(e) => setDuration(e.target.value)}
                                 />
                            </div>
                            <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-lg text-xs text-blue-700 dark:text-blue-300">
                                <strong>Note:</strong> Renewing will extend the membership from the current expiry date or start date, whichever is later.
                            </div>
                        </div>
                    </div>
                </div>
            </Card>

            <div className="flex items-center justify-end gap-3 pt-4">
                <Button variant="secondary" onClick={() => navigate(-1)}>Cancel</Button>
                <Button 
                    icon={submitting ? null : RefreshCw} 
                    onClick={handleProcessRenewal}
                    isLoading={submitting}
                    disabled={!selectedMemberId || !selectedPlanId}
                    className="bg-[#8e68e5] hover:bg-[#7a56c7]"
                >
                    {submitting ? "Processing..." : "Process Renewal"}
                </Button>
            </div>
        </div>
    );
};

export default RenewMembership;
