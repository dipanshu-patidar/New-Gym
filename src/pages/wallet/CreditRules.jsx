import React, { useState, useEffect } from 'react';
import { Save, Info, AlertCircle, CheckCircle, X, UserPlus, CreditCard } from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Input from '../../components/Input';
import Select from '../../components/Select';
import { fetchAllMembers, updateCreditRules } from '../../api/branchAdminApi';

const CreditRules = () => {
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [members, setMembers] = useState([]);
  const [exceptions, setExceptions] = useState([
    { id: 1, name: 'Gold Membership', type: 'plan', value: 100 },
    { id: 2, name: 'Silver Membership', type: 'plan', value: 50 },
    { id: 3, name: 'Platinum Membership', type: 'plan', value: 200 }
  ]);

  const [formData, setFormData] = useState({
    memberId: '',
    credits: ''
  });

  useEffect(() => {
    const loadMembers = async () => {
      try {
        const data = await fetchAllMembers();
        setMembers(data);
      } catch (error) {
        console.error("Failed to load members:", error);
      }
    };
    loadMembers();
  }, []);

  const handleAddException = async () => {
    if (!formData.memberId || !formData.credits) return;
    
    const member = members.find(m => m.id === parseInt(formData.memberId));
    if (!member) return;

    const newException = {
      id: Date.now(),
      name: member.name,
      type: 'member',
      value: parseInt(formData.credits)
    };

    setExceptions([...exceptions, newException]);
    setShowModal(false);
    setFormData({ memberId: '', credits: '' });
    alert(`Custom allocation set for ${member.name}`);
  };

  const handleSaveGlobal = async () => {
    setSaving(true);
    try {
      await updateCreditRules(exceptions);
      alert("Global configuration saved successfully!");
    } catch (error) {
      alert("Failed to save configuration");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div>
           <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Credit Allocation Rules</h1>
           <p className="text-slate-500 dark:text-slate-400 mt-1">Configure how credits are assigned and used</p>
        </div>
        <Button icon={Save} onClick={handleSaveGlobal} isLoading={saving}>Save Config</Button>
      </div>

       <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/50 p-4 rounded-xl flex gap-3 text-blue-800 dark:text-blue-300">
            <Info className="flex-shrink-0 w-5 h-5 mt-0.5" />
            <div>
                <h4 className="font-bold text-sm">Pooled Credit System</h4>
                <p className="text-sm mt-1 opacity-90 leading-relaxed">
                    Credits allocated to a member are pooled for the entire duration of their membership plan. 
                    They do not expire monthly unless configured otherwise.
                </p>
            </div>
       </div>

      <div className="grid gap-6">
        <Card title="Global Configuration">
            <div className="grid md:grid-cols-2 gap-6">
                 <Select 
                    label="Credit Validity" 
                    options={[
                        {value: 'duration', label: 'Match Membership Duration'},
                        {value: 'monthly', label: 'Reset Monthly'},
                        {value: 'quarterly', label: 'Reset Quarterly'}
                    ]}
                    defaultValue="duration"
                 />
                 <Select 
                     label="Rollover Policy"
                     options={[
                         {value: 'none', label: 'No Rollover (Strict)'},
                         {value: 'limited', label: 'Cap Rollover at 50%'},
                         {value: 'unlimited', label: 'Unlimited Rollover'}
                     ]}
                     defaultValue="none"
                 />
            </div>
            <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Redemption Costs (Credits per Session)</h4>
                <div className="grid md:grid-cols-2 gap-6">
                     <Input label="Sauna Session" type="number" defaultValue={10} />
                     <Input label="Ice Bath Session" type="number" defaultValue={15} />
                     <Input label="Normatec Compression" type="number" defaultValue={20} />
                     <Input label="Oxygen Therapy" type="number" defaultValue={25} />
                </div>
            </div>
        </Card>
      
        <Card title="Plan & Member Specific Overrides">
             <div className="space-y-3">
                {exceptions.map(exc => (
                  <div key={exc.id} className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl hover:border-slate-200 dark:hover:border-slate-700 transition-all">
                      <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg ${exc.type === 'plan' ? 'bg-purple-100 text-purple-600' : 'bg-blue-100 text-blue-600'}`}>
                              {exc.type === 'plan' ? <CreditCard className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
                          </div>
                          <div>
                              <h4 className="font-bold text-slate-900 dark:text-white text-sm">{exc.name}</h4>
                              <p className="text-[10px] text-slate-500 uppercase font-semibold">{exc.type} override</p>
                          </div>
                      </div>
                      <div className="flex items-center gap-4">
                          <div className="text-right">
                              <p className="font-bold text-[#8e68e5]">{exc.value} Credits</p>
                              <p className="text-[10px] text-slate-400">Fixed Allocation</p>
                          </div>
                      </div>
                  </div>
                ))}
             </div>
             <div className="mt-6">
                 <Button variant="outline" icon={AlertCircle} onClick={() => setShowModal(true)} className="w-full">
                    Add Custom Exception
                 </Button>
             </div>
        </Card>
      </div>

      {/* Exception Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <Card className="w-full max-w-md shadow-2xl scale-in-center">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Add Rule Exception</h2>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-5">
              <Select 
                label="Select Member"
                options={members.map(m => ({ value: m.id, label: m.name }))}
                value={formData.memberId}
                onChange={(e) => setFormData({...formData, memberId: e.target.value})}
                placeholder="Choose a member..."
              />

              <Input 
                label="Custom Credit Allocation"
                type="number"
                placeholder="e.g. 150"
                value={formData.credits}
                onChange={(e) => setFormData({...formData, credits: e.target.value})}
              />

              <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-xl border border-amber-100 dark:border-amber-900/50">
                <p className="text-xs text-amber-700 dark:text-amber-300 leading-relaxed">
                  Member-specific exceptions override plan-wide rules. This will take effect on the next credit renewal cycle for this member.
                </p>
              </div>

              <div className="flex gap-3 pt-2">
                <Button variant="ghost" className="flex-1" onClick={() => setShowModal(false)}>Cancel</Button>
                <Button 
                    variant="primary" 
                    className="flex-1 shadow-lg shadow-[#8e68e5]/20" 
                    onClick={handleAddException}
                    disabled={!formData.memberId || !formData.credits}
                >
                    Apply Exception
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default CreditRules;
