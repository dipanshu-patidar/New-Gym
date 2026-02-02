import React, { useState, useEffect } from 'react';
import { Save } from 'lucide-react';
import { fetchGlobalSettings, updateGlobalSettings } from '../../api/superAdminApi';
import './TailwindFallback.css';

const GeneralSettings = () => {
    const [formData, setFormData] = useState({
        orgName: '',
        address: '',
        email: '',
        phone: ''
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadSettings();
    }, []);

    const loadSettings = async () => {
        setLoading(true);
        const data = await fetchGlobalSettings();
        setFormData({
            orgName: data.siteName,
            address: data.contactAddress,
            email: data.supportEmail,
            phone: data.contactPhone
        });
        setLoading(false);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSave = async () => {
        try {
            await updateGlobalSettings({
                siteName: formData.orgName,
                contactAddress: formData.address,
                supportEmail: formData.email,
                contactPhone: formData.phone
            });
            alert('Settings updated successfully!');
        } catch (error) {
            console.error('Error saving settings:', error);
            alert('Failed to save settings');
        }
    };

    if (loading) {
        return <div className="p-6 text-center">Loading settings...</div>;
    }

    return (
        <div className="saas-container">
            <h1 className="text-xl font-bold text-gray-800 mb-8 animate-slide-up">General Settings</h1>

            <div className="saas-card max-w-3xl animate-slide-up delay-100">
                <div className="flex items-center gap-4 mb-8 pb-4 border-b border-gray-100">
                    <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center">
                        <Save className="text-blue-600" size={24} />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-gray-800">Organization Details</h2>
                        <p className="text-sm text-gray-500">Manage your main organization profile info</p>
                    </div>
                </div>

                <div className="saas-form-group">
                    <label className="saas-label" htmlFor="orgName">Organization Name</label>
                    <input
                        type="text"
                        id="orgName"
                        name="orgName"
                        className="saas-input"
                        value={formData.orgName}
                        onChange={handleChange}
                        placeholder="Enter organization name"
                    />
                </div>

                <div className="saas-form-group">
                    <label className="saas-label" htmlFor="address">Address</label>
                    <textarea
                        id="address"
                        name="address"
                        className="saas-textarea"
                        value={formData.address}
                        onChange={handleChange}
                        placeholder="Enter full address"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="saas-form-group">
                        <label className="saas-label" htmlFor="email">Contact Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            className="saas-input"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="support@example.com"
                        />
                    </div>

                    <div className="saas-form-group">
                        <label className="saas-label" htmlFor="phone">Contact Phone</label>
                        <input
                            type="tel"
                            id="phone"
                            name="phone"
                            className="saas-input"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="+91 00000 00000"
                        />
                    </div>
                </div>

                <div className="flex justify-end mt-8 pt-6 border-t border-gray-50">
                    <button
                        onClick={handleSave}
                        className="saas-btn saas-btn-primary"
                    >
                        <Save className="w-4 h-4 mr-2" />
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
};

export default GeneralSettings;
