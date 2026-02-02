import React, { useState } from 'react';
import { Search, Unlock, AlertTriangle, UserCheck, Activity } from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Input from '../../components/Input';
import Select from '../../components/Select';
import { fetchAllMembers, manualAccessOverride } from '../../api/branchAdminApi';

const ManualOverride = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedMember, setSelectedMember] = useState(null);
    const [searching, setSearching] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [reason, setReason] = useState('');
    const [duration, setDuration] = useState('Single Entry (One-time)');

    const handleSearch = async () => {
        if (!searchTerm || searchTerm.trim() === '') {
            alert("Please enter a member name or ID to search");
            return;
        }
        
        setSearching(true);
        try {
            const members = await fetchAllMembers();
            const found = members.find(m => 
                m.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                m.id.toString() === searchTerm
            );
            
            if (found) {
                setSelectedMember({
                    name: found.name,
                    id: found.id,
                    status: found.status,
                    avatar: found.name.charAt(0).toUpperCase()
                });
            } else {
                alert(`No member found matching "${searchTerm}". Please try a different name or ID.`);
                setSelectedMember(null);
            }
        } catch (error) {
            console.error("Search failed:", error);
            alert("Search failed. Please try again.");
        } finally {
            setSearching(false);
        }
    };

    const handleGrantAccess = async () => {
        if (!reason) {
            alert("Please provide a reason for override");
            return;
        }
        setSubmitting(true);
        try {
            await manualAccessOverride('Main Door');
            alert(`Access granted to ${selectedMember.name}`);
            setSelectedMember(null);
            setSearchTerm('');
            setReason('');
        } catch (error) {
            alert("Override failed");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4 mb-2">
                <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-xl shadow-sm">
                    <Unlock className="w-7 h-7 text-orange-600 dark:text-orange-400" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Manual Access Override</h1>
                    <p className="text-slate-500 dark:text-slate-400">Emergency gateway protocols and staff override controls</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card title="Find Member" className="shadow-sm">
                    <div className="flex gap-2 mb-4">
                        <Input 
                            containerClassName="flex-1"
                            placeholder="Enter Member Name or ID..." 
                            value={searchTerm} 
                            onChange={(e) => setSearchTerm(e.target.value)}
                            icon={Search}
                            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                            className="bg-white dark:bg-slate-900 border-2"
                        />
                        <Button 
                            variant="secondary" 
                            className="px-6 shadow-sm" 
                            onClick={handleSearch} 
                            isLoading={searching}
                        >
                            Search
                        </Button>
                    </div>

                    {selectedMember ? (
                        <div className="mt-4 p-4 border-2 border-[#8e68e5]/20 dark:border-[#8e68e5]/30 rounded-xl bg-gradient-to-br from-purple-50 to-blue-50 dark:from-slate-800/50 dark:to-slate-800/30 flex items-center gap-4 shadow-sm">
                             <div className="w-14 h-14 bg-gradient-to-br from-[#8e68e5] to-[#6b4ec4] text-white rounded-full flex items-center justify-center font-bold text-xl shadow-lg">
                                {selectedMember.avatar}
                             </div>
                             <div className="flex-1">
                                 <h3 className="font-bold text-lg text-slate-900 dark:text-white">{selectedMember.name}</h3>
                                 <p className="text-sm text-slate-600 dark:text-slate-400 font-mono">ID: {selectedMember.id}</p>
                                 <div className="flex items-center gap-2 mt-2">
                                     <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm uppercase tracking-wider
                                        ${selectedMember.status === 'Active' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
                                        {selectedMember.status}
                                     </span>
                                 </div>
                             </div>
                        </div>
                    ) : (
                        <div className="mt-4 text-center py-16 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50/50 dark:bg-slate-900/20">
                            <Activity className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Search for a member to enable controls</p>
                            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Enter name or member ID above</p>
                        </div>
                    )}
                </Card>

                <Card 
                    title="Override Controls" 
                    className={`shadow-sm transition-all duration-300 relative ${!selectedMember ? 'opacity-50 pointer-events-none' : ''}`}
                >
                    {!selectedMember && (
                        <div className="absolute inset-0 bg-slate-100/50 dark:bg-slate-900/50 backdrop-blur-[2px] rounded-xl flex items-center justify-center z-10">
                            <div className="text-center p-6">
                                <Unlock className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-3" />
                                <p className="text-slate-500 dark:text-slate-400 font-semibold">Select a member first</p>
                                <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Search and select a member to enable override controls</p>
                            </div>
                        </div>
                    )}
                    
                    <div className="bg-orange-50 dark:bg-orange-900/10 border-l-4 border-orange-500 p-4 mb-6 rounded-r-lg shadow-sm">
                        <div className="flex">
                            <div className="flex-shrink-0">
                                <AlertTriangle className="h-5 w-5 text-orange-500" />
                            </div>
                            <div className="ml-3">
                                <p className="text-sm text-orange-800 dark:text-orange-300 font-bold">
                                    Warning: Use Caution
                                </p>
                                <p className="text-[11px] text-orange-700 dark:text-orange-400 mt-1 font-medium italic">
                                    Manual overrides are logged and audited. Only use this for verified exceptions.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-5">
                        <div>
                            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2 uppercase tracking-wider">
                                Reason for Override <span className="text-red-500">*</span>
                            </label>
                            <textarea 
                                className="w-full rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm p-4 focus:outline-none focus:ring-2 focus:ring-[#8e68e5]/30 focus:border-[#8e68e5] transition-all min-h-[100px] resize-none"
                                placeholder="e.g. Forgot ID card, System error, Emergency access required..."
                                value={reason}
                                onChange={(e) => setReason(e.target.value)}
                                disabled={!selectedMember}
                            ></textarea>
                            <p className="text-xs text-slate-400 mt-1">Provide a detailed explanation for audit purposes</p>
                        </div>
                        
                        <div>
                            <Select 
                                label="Access Duration"
                                value={duration}
                                onChange={(val) => setDuration(val)}
                                options={[
                                    { value: 'Single Entry (One-time)', label: 'Single Entry (One-time)' },
                                    { value: '1 Hour Pass', label: '1 Hour Pass' },
                                    { value: 'Full Day Pass', label: 'Full Day Pass' }
                                ]}
                                disabled={!selectedMember}
                            />
                        </div>

                        <div className="pt-4 flex justify-end gap-3 border-t-2 dark:border-slate-700">
                            <Button 
                                variant="ghost" 
                                onClick={() => {
                                    setSelectedMember(null);
                                    setReason('');
                                    setSearchTerm('');
                                }}
                                className="hover:bg-slate-100 dark:hover:bg-slate-800"
                            >
                                Cancel
                            </Button>
                            <Button 
                                icon={submitting ? null : UserCheck} 
                                onClick={handleGrantAccess} 
                                isLoading={submitting}
                                disabled={!reason || !selectedMember}
                                className="bg-green-600 hover:bg-green-700 text-white font-bold shadow-lg shadow-green-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Grant Access
                            </Button>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default ManualOverride;
