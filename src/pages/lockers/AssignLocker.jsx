import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Lock, User, Calendar } from 'lucide-react';
import Card from '../../components/Card';
import Input from '../../components/Input';
import Select from '../../components/Select';
import Button from '../../components/Button';
import { fetchAllMembers, fetchLockers, assignLocker } from '../../api/branchAdminApi';

const AssignLocker = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [members, setMembers] = useState([]);
    const [lockers, setLockers] = useState([]);
    const [formData, setFormData] = useState({
        memberId: '',
        lockerId: '',
        startDate: new Date().toISOString().split('T')[0],
        endDate: '',
        remarks: ''
    });

    useEffect(() => {
        const loadInitialData = async () => {
            try {
                const [membersData, lockersData] = await Promise.all([
                    fetchAllMembers(),
                    fetchLockers()
                ]);
                setMembers(membersData.map(m => ({ value: m.id.toString(), label: m.name })));
                setLockers(lockersData
                    .filter(l => l.status === 'Available')
                    .map(l => ({ value: l.id.toString(), label: `${l.id} (${l.type})` }))
                );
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
            const response = await assignLocker(formData.memberId, formData.lockerId);
            if (response.success) {
                alert("Locker assigned successfully!");
                navigate('/lockers/list');
            }
        } catch (error) {
            alert("Locker assignment failed");
        } finally {
            setLoading(false);
        }
    };

    const selectedLockerType = lockers.find(l => l.value === formData.lockerId)?.label.includes('Paid') ? 'Paid' : 'Free';

    return (
        <div className="max-w-3xl mx-auto space-y-6 pb-12 animate-in fade-in zoom-in duration-300">
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="!p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full">
                    <ArrowLeft className="w-5 h-5" />
                </Button>
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Assign Locker</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Allocate a locker to a member</p>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
                <Card title="Assignment Details" className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Select Member</label>
                            <Select 
                                placeholder="Search member..." 
                                options={members}
                                value={formData.memberId}
                                onChange={(val) => handleSelectChange('memberId', val)}
                                icon={User}
                            />
                        </div>
                         <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Select Locker</label>
                            <Select 
                                placeholder="Choose available locker..." 
                                options={lockers}
                                value={formData.lockerId}
                                onChange={(val) => handleSelectChange('lockerId', val)}
                                icon={Lock}
                            />
                        </div>
                    </div>

                    {selectedLockerType === 'Paid' && formData.lockerId && (
                        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r">
                            <div className="flex">
                                <div className="ml-3">
                                    <p className="text-sm text-blue-700 font-medium">Note: Paid Locker</p>
                                    <p className="text-xs text-blue-600 mt-1">Selecting a Paid locker will automatically generate an invoice of <strong>$50.00</strong>.</p>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="grid md:grid-cols-2 gap-6">
                         <div>
                             <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Start Date</label>
                             <Input name="startDate" type="date" icon={Calendar} value={formData.startDate} onChange={handleInputChange} />
                         </div>
                         <div>
                             <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">End Date (Optional)</label>
                             <Input name="endDate" type="date" icon={Calendar} value={formData.endDate} onChange={handleInputChange} />
                         </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Remarks</label>
                        <textarea 
                            name="remarks"
                            className="w-full rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm p-3 focus:outline-none focus:ring-1 focus:ring-[#8e68e5] min-h-[80px]"
                            placeholder="Any notes about key handover or condition..."
                            value={formData.remarks}
                            onChange={handleInputChange}
                        ></textarea>
                    </div>
                </Card>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-700">
                <Button variant="ghost" onClick={() => navigate(-1)}>Cancel</Button>
                <Button icon={Save} onClick={handleSubmit} isLoading={loading}>Confirm Assignment</Button>
            </div>
        </div>
    );
};

export default AssignLocker;
