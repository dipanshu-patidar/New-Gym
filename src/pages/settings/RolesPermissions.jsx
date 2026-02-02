import React, { useState, useEffect } from 'react';
import { Shield, ShieldCheck, UserPlus, Save, ChevronRight, Lock, Users, CreditCard, Activity, Settings, X } from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { fetchRoles, updateRolePermissions } from '../../api/branchAdminApi';

const RolesPermissions = () => {
    const [roles, setRoles] = useState([]);
    const [selectedRole, setSelectedRole] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    
    // Role modal state
    const [showAddRoleModal, setShowAddRoleModal] = useState(false);
    const [newRoleName, setNewRoleName] = useState('');
    
    // Permission state for the selected role
    const [currentPermissions, setCurrentPermissions] = useState([]);

    useEffect(() => {
        const loadRoles = async () => {
            setLoading(true);
            try {
                const data = await fetchRoles();
                setRoles(data);
                if (data.length > 0) {
                    setSelectedRole(data[0]);
                    setCurrentPermissions(data[0].permissions || []);
                }
            } catch (error) {
                console.error("Failed to load roles:", error);
            } finally {
                setLoading(false);
            }
        };
        loadRoles();
    }, []);

    const handleRoleSelect = (role) => {
        setSelectedRole(role);
        setCurrentPermissions(role.permissions || []);
    };

    const togglePermission = (perm) => {
        setCurrentPermissions(prev => 
            prev.includes(perm) ? prev.filter(p => p !== perm) : [...prev, perm]
        );
    };

    const handleSave = async () => {
        if (!selectedRole) return;
        setSaving(true);
        try {
            await updateRolePermissions(selectedRole.id, currentPermissions);
            alert(`Permissions updated for ${selectedRole.name}`);
            // Update local state
            setRoles(roles.map(r => r.id === selectedRole.id ? { ...r, permissions: currentPermissions } : r));
        } catch (error) {
            alert("Failed to save permissions");
        } finally {
            setSaving(false);
        }
    };

    const handleCreateRole = () => {
        if (!newRoleName.trim()) return;
        const newId = Date.now();
        const newRole = {
            id: newId,
            name: newRoleName,
            members: 0,
            permissions: []
        };
        setRoles([...roles, newRole]);
        setSelectedRole(newRole);
        setCurrentPermissions([]);
        setNewRoleName('');
        setShowAddRoleModal(false);
        alert("New role created successfully!");
    };

    const PERMISSION_GROUPS = [
        {
            title: 'Member Management',
            icon: Users,
            permissions: [
                { id: 'view_members', label: 'View Member Directory' },
                { id: 'add_members', label: 'Add New Members' },
                { id: 'edit_members', label: 'Edit Member Profiles' },
                { id: 'delete_members', label: 'Suspend/Delete Members' },
            ]
        },
        {
            title: 'Financial Access',
            icon: CreditCard,
            permissions: [
                { id: 'view_invoices', label: 'View Invoices' },
                { id: 'collect_payments', label: 'Collect Payments' },
                { id: 'view_financial_reports', label: 'View Financial Reports' },
                { id: 'manage_subscriptions', label: 'Manage SaaS Subscriptions' },
            ]
        },
        {
            title: 'Operations & Access',
            icon: Activity,
            permissions: [
                { id: 'gate_controls', label: 'Manual Gate Override' },
                { id: 'manage_lockers', label: 'Locker Assignment' },
                { id: 'staff_management', label: 'Manage Staff & Trainers' },
                { id: 'view_attendance', label: 'View Attendance Logs' },
            ]
        },
        {
            title: 'System Settings',
            icon: Settings,
            permissions: [
                { id: 'hardware_config', label: 'Configure Hardware' },
                { id: 'branch_settings', label: 'Edit Branch Info' },
                { id: 'role_management', label: 'Manage Roles & Permissions' },
            ]
        }
    ];

    if (loading) return <div className="p-8 text-center text-slate-500">Loading Access Matrix...</div>;

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Roles & Permissions</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Manage user access levels and system permissions.</p>
                </div>
                <Button icon={ShieldCheck} onClick={() => setShowAddRoleModal(true)} className="w-full sm:w-auto">Create New Role</Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Roles Sidebar */}
                <Card title="Available Roles" className="lg:col-span-1 h-fit">
                    <div className="space-y-2 mt-4">
                        {roles.map(role => (
                            <div 
                                key={role.id}
                                onClick={() => handleRoleSelect(role)}
                                className={`p-3 rounded-xl cursor-pointer transition-all border flex items-center justify-between group
                                    ${selectedRole?.id === role.id 
                                        ? 'bg-[#8e68e5]/10 border-[#8e68e5]/30' 
                                        : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center
                                        ${selectedRole?.id === role.id ? 'bg-[#8e68e5] text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                                        <Shield className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <p className={`font-bold text-sm ${selectedRole?.id === role.id ? 'text-[#8e68e5]' : 'text-slate-700 dark:text-slate-300'}`}>
                                            {role.name}
                                        </p>
                                        <p className="text-[10px] text-slate-500">{role.members} assigned</p>
                                    </div>
                                </div>
                                {selectedRole?.id === role.id && <ChevronRight className="w-4 h-4 text-[#8e68e5]" />}
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Permissions Management */}
                <div className="lg:col-span-3 space-y-6">
                    <Card>
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                            <div className="flex items-center gap-3">
                                <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-xl">
                                    <Shield className="w-6 h-6 text-[#8e68e5]" />
                                </div>
                                <div>
                                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">{selectedRole?.name} Permissions</h2>
                                    <p className="text-sm text-slate-500">Configure access levels for this staff category</p>
                                </div>
                            </div>
                            <Button 
                                icon={Save} 
                                variant="primary" 
                                onClick={handleSave} 
                                isLoading={saving}
                                className="w-full sm:w-auto px-8"
                            >
                                Save Changes
                            </Button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {PERMISSION_GROUPS.map((group, gIdx) => (
                                <div key={gIdx} className="space-y-4">
                                    <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
                                        <group.icon className="w-4 h-4 text-slate-400" />
                                        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">{group.title}</h3>
                                    </div>
                                    <div className="space-y-3">
                                        {group.permissions.map(perm => {
                                            const isChecked = currentPermissions.includes(perm.id) || currentPermissions.includes('All Access');
                                            const isAllAccess = currentPermissions.includes('All Access') && perm.id !== 'All Access';
                                            
                                            return (
                                                <label 
                                                    key={perm.id}
                                                    className={`flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 rounded-xl border transition-all cursor-pointer gap-3
                                                        ${isChecked 
                                                            ? 'bg-slate-50 dark:bg-slate-800/40 border-[#8e68e5]/20' 
                                                            : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/20'
                                                        } ${isAllAccess ? 'opacity-60 cursor-not-allowed' : ''}`}
                                                >
                                                    <span className={`text-sm font-medium ${isChecked ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'}`}>
                                                        {perm.label}
                                                    </span>
                                                    <div className="relative inline-flex items-center self-end sm:self-auto">
                                                        <input 
                                                            type="checkbox" 
                                                            className="sr-only peer"
                                                            checked={isChecked}
                                                            onChange={() => !isAllAccess && togglePermission(perm.id)}
                                                            disabled={isAllAccess}
                                                        />
                                                        <div className="w-11 h-6 bg-slate-200 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#8e68e5]"></div>
                                                    </div>
                                                </label>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
            </div>

            {/* Create Role Modal */}
            {showAddRoleModal && (
                <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
                    <Card className="w-full max-w-md shadow-2xl scale-in-center overflow-visible">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Create New Role</h2>
                            <button onClick={() => setShowAddRoleModal(false)} className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Role Name</label>
                                <input 
                                    type="text"
                                    value={newRoleName}
                                    onChange={(e) => setNewRoleName(e.target.value)}
                                    placeholder="e.g. Senior Receptionist"
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 focus:border-[#8e68e5] focus:outline-none focus:ring-1 focus:ring-[#8e68e5] transition-all"
                                />
                            </div>

                            <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-xl border border-purple-100 dark:border-purple-800/50">
                                <p className="text-xs text-purple-700 dark:text-purple-300 leading-relaxed">
                                    After creating the role, you can configure its specific access permissions using the toggle switches.
                                </p>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-3 pt-2">
                                <Button variant="ghost" className="flex-1 order-2 sm:order-1" onClick={() => setShowAddRoleModal(false)}>Cancel</Button>
                                <Button 
                                    variant="primary" 
                                    className="flex-1 order-1 sm:order-2 shadow-lg shadow-[#8e68e5]/20" 
                                    onClick={handleCreateRole}
                                    disabled={!newRoleName.trim()}
                                >
                                    Create Role
                                </Button>
                            </div>
                        </div>
                    </Card>
                </div>
            )}
        </div>
    );
};

export default RolesPermissions;
