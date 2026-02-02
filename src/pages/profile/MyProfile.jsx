import React, { useState, useEffect } from 'react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { User, Mail, Shield, Save, Camera } from 'lucide-react';
import { fetchProfile, updateProfile } from '../../api/branchAdminApi';

const MyProfile = () => {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    useEffect(() => {
        const loadProfile = async () => {
            setLoading(true);
            try {
                const data = await fetchProfile();
                setProfile(data);
                setFormData(prev => ({
                    ...prev,
                    name: data.name || '',
                    email: data.email || ''
                }));
            } catch (error) {
                console.error("Failed to fetch profile:", error);
            } finally {
                setLoading(false);
            }
        };
        loadProfile();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = async () => {
        if (formData.newPassword && formData.newPassword !== formData.confirmPassword) {
            alert("New passwords do not match!");
            return;
        }

        setSaving(true);
        try {
            const response = await updateProfile(formData);
            if (response.success) {
                alert("Profile updated successfully");
            }
        } catch (error) {
            alert("Failed to update profile");
        } finally {
            setSaving(false);
        }
    };

    const handleAvatarChange = () => {
        alert("Upload new profile picture - choosing file...");
    };

    if (loading) return <div className="p-8 text-center text-slate-500">Loading profile...</div>;

    return (
        <div className="max-w-4xl mx-auto space-y-6 pb-12 animate-in fade-in zoom-in duration-300">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">My Profile</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Manage your administrator account details</p>
                </div>
                <Button icon={Save} onClick={handleSave} isLoading={saving} className="w-full sm:w-auto">
                    Save Profile
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="md:col-span-1 text-center py-8">
                    <div className="relative inline-block">
                        <div className="w-24 h-24 rounded-full bg-[#8e68e5]/10 flex items-center justify-center border-2 border-[#8e68e5]/20">
                            <User className="w-12 h-12 text-[#8e68e5]" />
                        </div>
                        <button 
                            className="absolute bottom-0 right-0 p-1.5 bg-white dark:bg-slate-800 rounded-full shadow-lg border dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                            onClick={handleAvatarChange}
                        >
                            <Camera className="w-4 h-4 text-slate-500" />
                        </button>
                    </div>
                    <h3 className="mt-4 font-bold text-lg dark:text-white">{profile?.name}</h3>
                    <p className="text-sm text-slate-500">{profile?.role}</p>
                    <div className="mt-6 pt-6 border-t dark:border-slate-700 flex flex-col gap-2">
                        <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 justify-center">
                            <Shield className="w-4 h-4" /> 2FA Enabled
                        </div>
                    </div>
                </Card>

                <div className="md:col-span-2 space-y-6">
                    <Card title="Account Information">
                        <div className="grid gap-4">
                            <Input 
                                label="Full Name" 
                                name="name"
                                value={formData.name} 
                                onChange={handleChange}
                                icon={User} 
                            />
                            <Input 
                                label="Email Address" 
                                name="email"
                                value={formData.email} 
                                onChange={handleChange}
                                icon={Mail} 
                            />
                            <Input label="Branch Assignment" value={profile?.branch} disabled icon={Shield} />
                        </div>
                    </Card>

                    <Card title="Change Password">
                        <div className="grid gap-4">
                            <Input 
                                label="Current Password" 
                                type="password" 
                                name="currentPassword"
                                value={formData.currentPassword}
                                onChange={handleChange}
                            />
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Input 
                                    label="New Password" 
                                    type="password" 
                                    name="newPassword"
                                    value={formData.newPassword}
                                    onChange={handleChange}
                                />
                                <Input 
                                    label="Confirm New Password" 
                                    type="password" 
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>
                    </Card>
                    
                    <div className="md:hidden">
                        <Button icon={Save} onClick={handleSave} isLoading={saving} className="w-full">
                            Save Changes
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MyProfile;
