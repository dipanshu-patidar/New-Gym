import React, { useState, useEffect } from 'react';
import { UserPlus, User, ChevronRight, Activity, X } from 'lucide-react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/Button';
import Select from '../../components/Select';
import { fetchTrainers, fetchTrainerAssignments, fetchAllMembers, assignTrainer } from '../../api/branchAdminApi';

const TrainerAssignments = () => {
    const [trainers, setTrainers] = useState([]);
    const [selectedTrainer, setSelectedTrainer] = useState(null);
    const [assignments, setAssignments] = useState([]);
    const [allMembers, setAllMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [assignmentsLoading, setAssignmentsLoading] = useState(false);
    
    // Assignment modal state
    const [showAssignModal, setShowAssignModal] = useState(false);
    const [selectedMemberId, setSelectedMemberId] = useState('');
    const [assigning, setAssigning] = useState(false);

    useEffect(() => {
        const loadInitialData = async () => {
            setLoading(true);
            try {
                const [trainerData, memberData] = await Promise.all([
                    fetchTrainers(),
                    fetchAllMembers()
                ]);
                setTrainers(trainerData);
                setAllMembers(memberData);
                if (trainerData.length > 0) setSelectedTrainer(trainerData[0]);
            } catch (error) {
                console.error("Failed to fetch initial data:", error);
            } finally {
                setLoading(false);
            }
        };
        loadInitialData();
    }, []);

    const fetchCurrentAssignments = async () => {
        if (!selectedTrainer) return;
        setAssignmentsLoading(true);
        try {
            const id = selectedTrainer.id === 'all' ? null : selectedTrainer.id;
            const data = await fetchTrainerAssignments(id);
            setAssignments(data);
        } catch (error) {
            console.error("Failed to fetch assignments:", error);
        } finally {
            setAssignmentsLoading(false);
        }
    };

    useEffect(() => {
        fetchCurrentAssignments();
    }, [selectedTrainer]);

    const handleAssignMember = async () => {
        if (!selectedMemberId || !selectedTrainer || selectedTrainer.id === 'all') {
            alert("Please select a specific trainer and a member");
            return;
        }
        
        setAssigning(true);
        try {
            await assignTrainer(selectedMemberId, selectedTrainer.id);
            alert("Member assigned successfully!");
            setShowAssignModal(false);
            setSelectedMemberId('');
            fetchCurrentAssignments();
        } catch (error) {
            alert("Failed to assign member");
        } finally {
            setAssigning(false);
        }
    };

    const columns = [
        { header: 'Member Name', accessor: 'member', render: (row) => <span className="font-bold text-slate-900 dark:text-white">{row.member}</span> },
        { header: 'Membership Plan', accessor: 'plan' },
        { header: 'Assigned Since', accessor: 'since', render: (row) => <span className="text-sm text-slate-500">{row.since}</span> },
        { header: 'Status', accessor: 'status', render: (row) => (
            <span className="text-xs px-2 py-1 rounded-full font-semibold bg-green-100 text-green-700">
                {row.status}
            </span>
        )},
    ];

    if (loading) return <div className="p-8 text-center text-slate-500">Loading trainers...</div>;

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Trainer Assignments</h1>
                <p className="text-slate-500 dark:text-slate-400 mt-1">Manage trainer-member relationships</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Trainers List (Sidebar) */}
                <Card title="Select Trainer" className="lg:col-span-1 h-fit">
                    <div className="space-y-2 mt-2">
                        <div 
                            onClick={() => setSelectedTrainer({ id: 'all', name: 'All Trainers', specialization: 'Global Overview' })}
                            className={`p-3 rounded-lg cursor-pointer transition-all flex items-center justify-between group
                                ${selectedTrainer?.id === 'all' 
                                    ? 'bg-[#8e68e5]/10 border border-[#8e68e5]/20 shadow-sm' 
                                    : 'hover:bg-slate-50 border border-transparent dark:hover:bg-slate-800'
                                }`}
                        >
                            <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs
                                     ${selectedTrainer?.id === 'all' ? 'bg-[#8e68e5] text-white' : 'bg-slate-100 text-slate-500 dark:bg-slate-700'}`}>
                                    *
                                </div>
                                <div className="overflow-hidden">
                                    <p className={`font-medium text-sm truncate ${selectedTrainer?.id === 'all' ? 'text-[#8e68e5]' : 'text-slate-700 dark:text-slate-300'}`}>
                                        All Trainers
                                    </p>
                                    <p className="text-[10px] text-slate-500 truncate">Unified View</p>
                                </div>
                            </div>
                            {selectedTrainer?.id === 'all' && <ChevronRight className="w-4 h-4 text-[#8e68e5]" />}
                        </div>

                        {trainers.map(trainer => (
                            <div 
                                key={trainer.id}
                                onClick={() => setSelectedTrainer(trainer)}
                                className={`p-3 rounded-lg cursor-pointer transition-all flex items-center justify-between group
                                    ${selectedTrainer?.id === trainer.id 
                                        ? 'bg-[#8e68e5]/10 border border-[#8e68e5]/20 shadow-sm' 
                                        : 'hover:bg-slate-50 border border-transparent dark:hover:bg-slate-800'
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs
                                         ${selectedTrainer?.id === trainer.id ? 'bg-[#8e68e5] text-white' : 'bg-slate-100 text-slate-500 dark:bg-slate-700'}`}>
                                        {trainer.name?.charAt(0)}
                                    </div>
                                    <div className="overflow-hidden">
                                        <p className={`font-medium text-sm truncate ${selectedTrainer?.id === trainer.id ? 'text-[#8e68e5]' : 'text-slate-700 dark:text-slate-300'}`}>
                                            {trainer.name}
                                        </p>
                                        <p className="text-[10px] text-slate-500 truncate">{trainer.specialization}</p>
                                    </div>
                                </div>
                                {selectedTrainer?.id === trainer.id && <ChevronRight className="w-4 h-4 text-[#8e68e5]" />}
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Assignments Area */}
                <div className="lg:col-span-3 space-y-6">
                     <Card>
                         {selectedTrainer ? (
                             <>
                                 <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                                      <div className="flex items-center gap-3">
                                          <div className="w-12 h-12 bg-[#8e68e5] text-white rounded-lg flex items-center justify-center font-bold text-xl shrink-0">
                                              {selectedTrainer.name?.charAt(0)}
                                          </div>
                                          <div>
                                              <h2 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">{selectedTrainer.name}</h2>
                                              <p className="text-sm text-slate-500">{selectedTrainer.specialization} • {selectedTrainer.branch}</p>
                                          </div>
                                      </div>
                                      <Button icon={UserPlus} className="w-full sm:w-auto" onClick={() => setShowAssignModal(true)} disabled={selectedTrainer.id === 'all'}>
                                          Assign Member
                                      </Button>
                                 </div>
                                 
                                 <div className="flex items-center justify-between mb-3">
                                    <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Assigned Members ({assignments.length})</h3>
                                    {assignmentsLoading && <Activity className="w-4 h-4 text-[#8e68e5] animate-spin" />}
                                 </div>
                                 
                                 {assignments.length > 0 ? (
                                     <Table columns={columns} data={assignments} isLoading={assignmentsLoading} />
                                 ) : (
                                     <div className="text-center py-12 bg-slate-50 dark:bg-slate-800/50 rounded-lg border-2 border-dashed border-slate-200 dark:border-slate-700">
                                         <p className="text-slate-400">No members assigned to this trainer yet.</p>
                                     </div>
                                 )}
                             </>
                         ) : (
                            <div className="text-center py-12">
                                <p className="text-slate-500">Please select a trainer to view assignments.</p>
                            </div>
                         )}
                     </Card>
                </div>
            </div>

            {/* Assignment Modal */}
            {showAssignModal && (
                <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
                    <Card className="w-full max-w-md shadow-2xl scale-in-center overflow-visible">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Assign to {selectedTrainer?.name}</h2>
                            <button onClick={() => setShowAssignModal(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        
                        <div className="space-y-6">
                            <Select 
                                label="Select Member"
                                value={selectedMemberId}
                                onChange={(val) => setSelectedMemberId(val)}
                                options={allMembers.map(m => ({ value: m.id, label: `${m.name} (${m.plan})` }))}
                                placeholder="Choose a member..."
                            />

                            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-100 dark:border-blue-800/50">
                                <p className="text-xs text-blue-700 dark:text-blue-300 leading-relaxed">
                                    Assigning a member to a trainer will grant the trainer access to the member's workout logs and profile.
                                </p>
                            </div>

                            <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2">
                                <Button variant="ghost" className="w-full sm:flex-1" onClick={() => setShowAssignModal(false)}>Cancel</Button>
                                <Button 
                                    variant="primary" 
                                    className="w-full sm:flex-1 shadow-lg shadow-[#8e68e5]/20" 
                                    onClick={handleAssignMember}
                                    isLoading={assigning}
                                    disabled={!selectedMemberId}
                                >
                                    Confirm Assignment
                                </Button>
                            </div>
                        </div>
                    </Card>
                </div>
            )}
        </div>
    );
};

export default TrainerAssignments;
