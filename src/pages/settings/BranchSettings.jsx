import React, { useState } from 'react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { Save, Building2, MapPin, Phone, CheckCircle2, Users } from 'lucide-react';

const BranchSettings = () => {
    const [saved, setSaved] = useState(false);

    const handleSave = () => {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Branch Settings</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Configure your gym branch profile and settings</p>
                </div>
                <Button 
                    icon={saved ? CheckCircle2 : Save} 
                    onClick={handleSave} 
                    className={`w-full sm:w-auto ${saved ? "bg-green-600 hover:bg-green-700" : ""}`}
                >
                    {saved ? "Settings Saved" : "Save Changes"}
                </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card title="General Information">
                    <div className="space-y-4">
                        <Input label="Branch Name" placeholder="Main Downtown Gym" icon={Building2} defaultValue="Main City Branch" />
                        <Input label="Location Address" placeholder="123 Gym Street" icon={MapPin} defaultValue="New York Central Park" />
                        <Input label="Contact Number" placeholder="+1 (555) 000-0000" icon={Phone} defaultValue="+91 9876543210" />
                    </div>
                </Card>

                <Card title="Operational Settings">
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                            <div>
                                <p className="font-medium text-slate-900 dark:text-white text-sm sm:text-base">Allow Guest Entries</p>
                                <p className="text-xs text-slate-500">Enable non-members to pay for day passes</p>
                            </div>
                            <input type="checkbox" className="w-10 h-5 accent-[#8e68e5]" defaultChecked />
                        </div>
                        <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                            <div>
                                <p className="font-medium text-slate-900 dark:text-white text-sm sm:text-base">Auto-Locker Assignment</p>
                                <p className="text-xs text-slate-500">Automatically assign lockers on check-in</p>
                            </div>
                            <input type="checkbox" className="w-10 h-5 accent-[#8e68e5]" />
                        </div>
                         <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                            <div>
                                <p className="font-medium text-slate-900 dark:text-white text-sm sm:text-base">Biometric Auto-Sync</p>
                                <p className="text-xs text-slate-500">Sync fingerprint data across all gates</p>
                            </div>
                            <input type="checkbox" className="w-10 h-5 accent-[#8e68e5]" defaultChecked />
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default BranchSettings;
