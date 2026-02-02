import React, { useState, useEffect } from 'react';
import { Save, FileText, Loader2 } from 'lucide-react';
import { fetchInvoiceSettings, updateInvoiceSettings } from '../../api/superAdminApi';
import './GeneralSettings.css';
import './TailwindFallback.css';

const InvoiceSettings = () => {
    const [formData, setFormData] = useState({
        prefix: 'INV-',
        startNumber: '1001',
        gstPercent: '18'
    });
    const [loading, setLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        loadSettings();
    }, []);

    const loadSettings = async () => {
        setLoading(true);
        try {
            const data = await fetchInvoiceSettings();
            setFormData(data);
        } catch (error) {
            console.error('Error fetching invoice settings:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            await updateInvoiceSettings(formData);
            alert('Invoice settings updated successfully!');
        } catch (error) {
            console.error('Error saving invoice settings:', error);
            alert('Failed to save invoice settings.');
        } finally {
            setIsSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <Loader2 className="animate-spin text-indigo-600" size={48} />
                <span className="ml-3 text-lg font-medium text-gray-600">Loading settings...</span>
            </div>
        );
    }

    return (
        <div className="superadmindashboard-invoice-container p-6">
            <h1 className="text-xl font-bold text-gray-800 mb-6 animate-slide-up">Invoice Settings</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Settings Form */}
                <div className="superadmindashboard-card p-8 animate-slide-up delay-100">
                    <div className="flex items-center gap-4 mb-6 pb-4 border-b border-gray-100">
                        <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center">
                            <FileText className="text-indigo-600" size={20} />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-gray-800">Configuration</h2>
                            <p className="text-sm text-gray-500">Set up invoice numbering and tax details</p>
                        </div>
                    </div>

                    <div className="superadmindashboard-form-group">
                        <label className="superadmindashboard-label" htmlFor="prefix">Invoice Prefix</label>
                        <input
                            type="text"
                            id="prefix"
                            name="prefix"
                            className="superadmindashboard-input"
                            value={formData.prefix}
                            onChange={handleChange}
                            placeholder="e.g. INV-"
                        />
                        <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
                            <span className="w-1 h-1 rounded-full bg-blue-400 inline-block"></span>
                            Prefix for all generated invoice numbers
                        </p>
                    </div>

                    <div className="superadmindashboard-form-group">
                        <label className="superadmindashboard-label" htmlFor="startNumber">Starting Number</label>
                        <input
                            type="number"
                            id="startNumber"
                            name="startNumber"
                            className="superadmindashboard-input"
                            value={formData.startNumber}
                            onChange={handleChange}
                            placeholder="e.g. 1001"
                        />
                    </div>

                    <div className="superadmindashboard-form-group">
                        <label className="superadmindashboard-label" htmlFor="gstPercent">Tax Settings (GST %)</label>
                        <select
                            id="gstPercent"
                            name="gstPercent"
                            className="superadmindashboard-select"
                            value={formData.gstPercent}
                            onChange={handleChange}
                        >
                            <option value="0">0% (Tax Exempt)</option>
                            <option value="5">5%</option>
                            <option value="12">12%</option>
                            <option value="18">18% (Standard)</option>
                            <option value="28">28%</option>
                        </select>
                    </div>

                    <div className="flex justify-end mt-8 pt-6 border-t border-gray-50">
                        <button
                            onClick={handleSave}
                            disabled={isSaving}
                            className={`superadmindashboard-btn superadmindashboard-btn-primary w-full md:w-auto flex items-center justify-center gap-2 ${isSaving ? 'opacity-70 cursor-not-allowed' : ''}`}
                        >
                            {isSaving ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                                <Save className="w-4 h-4" />
                            )}
                            {isSaving ? 'Saving...' : 'Save Configuration'}
                        </button>
                    </div>
                </div>

                {/* Template Preview */}
                <div className="superadmindashboard-card p-8 animate-slide-up delay-200">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                            <span>Live Preview</span>
                            <span className="text-xs font-normal px-2 py-0.5 bg-green-100 text-green-700 rounded-full">Updated</span>
                        </h2>
                        <div className="flex gap-2">
                            <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Print Preview">
                                <FileText size={18} />
                            </button>
                        </div>
                    </div>

                    <div className="superadmindashboard-invoice-template">
                        <div className="w-full">
                            <div className="invoice-preview-header flex justify-between items-start">
                                <div className="text-left">
                                    <div className="flex items-center gap-2 mb-3">
                                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                                            <span className="text-white font-bold text-xs">G</span>
                                        </div>
                                        <span className="font-bold text-gray-700">GymName</span>
                                    </div>
                                    <div className="h-2 w-32 bg-gray-100 rounded mb-1"></div>
                                    <div className="h-2 w-24 bg-gray-100 rounded"></div>
                                </div>
                                <div className="text-right">
                                    <h3 className="text-xl font-bold text-gray-300">INVOICE</h3>
                                    <p className="font-mono text-sm text-blue-600 font-bold mt-1">
                                        #{formData.prefix}{formData.startNumber}
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="flex justify-between border-b border-gray-100 pb-2 hover:bg-gray-50 px-2 -mx-2 rounded transition-colors cursor-default">
                                    <span className="text-sm text-gray-400">Date Issued</span>
                                    <span className="text-sm font-medium text-gray-700">{new Date().toLocaleDateString()}</span>
                                </div>
                                <div className="flex justify-between border-b border-gray-100 pb-2 hover:bg-gray-50 px-2 -mx-2 rounded transition-colors cursor-default">
                                    <span className="text-sm text-gray-400">Total Amount</span>
                                    <span className="text-sm font-bold text-gray-900">₹0.00</span>
                                </div>
                                <div className="flex justify-between pt-2 hover:bg-gray-50 px-2 -mx-2 rounded transition-colors cursor-default">
                                    <span className="text-sm text-gray-400">Tax ({formData.gstPercent}%)</span>
                                    <span className="text-sm font-medium text-gray-700">Included</span>
                                </div>
                            </div>

                            <div className="mt-8 p-4 bg-gray-50 rounded-lg border border-gray-100 text-center">
                                <p className="text-xs text-gray-400">This is how your invoice header will look to customers.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InvoiceSettings;
