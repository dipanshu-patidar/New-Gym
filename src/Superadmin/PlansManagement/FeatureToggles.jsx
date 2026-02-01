import React, { useState } from 'react';
import { Save } from 'lucide-react';
import '../PlansManagement/PlansManagement.css';

const FeatureToggles = () => {
    const [selectedPlan, setSelectedPlan] = useState('');
    const [isSaving, setIsSaving] = useState(false);

    // Mock plans data
    const plans = [
        { id: 1, name: 'Basic Plan' },
        { id: 2, name: 'Professional Plan' },
        { id: 3, name: 'Enterprise Plan' },
        { id: 4, name: 'Starter Plan' },
        { id: 5, name: 'Premium Yearly' }
    ];

    // Features with descriptions and toggle states
    const [features, setFeatures] = useState([
        {
            id: 'gym_management',
            name: 'Gym Management',
            description: 'Manage gym branches, locations, and settings',
            enabled: false
        },
        {
            id: 'trainer_management',
            name: 'Trainer Management',
            description: 'Assign and manage trainers, track sessions',
            enabled: false
        },
        {
            id: 'member_management',
            name: 'Member Management',
            description: 'Complete member lifecycle management',
            enabled: false
        },
        {
            id: 'payment_reports',
            name: 'Payment Reports',
            description: 'Financial reports, invoices, and GST reports',
            enabled: false
        },
        {
            id: 'analytics_dashboard',
            name: 'Analytics Dashboard',
            description: 'Advanced analytics and business insights',
            enabled: false
        },
        {
            id: 'access_control',
            name: 'Access Control',
            description: 'Entry/exit logs and access management',
            enabled: false
        },
        {
            id: 'locker_management',
            name: 'Locker Management',
            description: 'Assign and manage lockers for members',
            enabled: false
        },
        {
            id: 'booking_system',
            name: 'Booking System',
            description: 'Sauna, ice bath, and facility bookings',
            enabled: false
        },
        {
            id: 'wallet_management',
            name: 'Wallet Management',
            description: 'Member benefit wallet and credit system',
            enabled: false
        },
        {
            id: 'task_management',
            name: 'Task Management',
            description: 'Assign and track staff tasks',
            enabled: false
        }
    ]);

    const handlePlanChange = (e) => {
        const planId = e.target.value;
        setSelectedPlan(planId);

        // Simulate loading plan features from API
        if (planId) {
            // Mock: Enable different features based on plan
            const planFeatureMap = {
                '1': ['member_management', 'access_control'], // Basic
                '2': ['member_management', 'access_control', 'payment_reports', 'locker_management'], // Professional
                '3': ['gym_management', 'trainer_management', 'member_management', 'payment_reports', 'analytics_dashboard', 'access_control', 'locker_management', 'booking_system', 'wallet_management', 'task_management'], // Enterprise
                '4': ['member_management'], // Starter
                '5': ['member_management', 'access_control', 'payment_reports', 'analytics_dashboard', 'locker_management', 'booking_system'] // Premium
            };

            const enabledFeatureIds = planFeatureMap[planId] || [];

            setFeatures(prevFeatures =>
                prevFeatures.map(feature => ({
                    ...feature,
                    enabled: enabledFeatureIds.includes(feature.id)
                }))
            );
        } else {
            // Reset all features
            setFeatures(prevFeatures =>
                prevFeatures.map(feature => ({
                    ...feature,
                    enabled: false
                }))
            );
        }
    };

    const handleFeatureToggle = (featureId) => {
        setFeatures(prevFeatures =>
            prevFeatures.map(feature =>
                feature.id === featureId
                    ? { ...feature, enabled: !feature.enabled }
                    : feature
            )
        );
    };

    const handleSave = () => {
        if (!selectedPlan) {
            alert('Please select a plan first');
            return;
        }

        setIsSaving(true);

        // Simulate API call
        setTimeout(() => {
            const enabledFeatures = features
                .filter(f => f.enabled)
                .map(f => f.name);

            console.log('Saving features for plan:', selectedPlan);
            console.log('Enabled features:', enabledFeatures);

            setIsSaving(false);
            alert('Features updated successfully!');
        }, 1500);
    };

    const handleCancel = () => {
        setSelectedPlan('');
        setFeatures(prevFeatures =>
            prevFeatures.map(feature => ({
                ...feature,
                enabled: false
            }))
        );
    };

    return (
        <div className="featuretoggle-container">
            {/* Page Header */}
            <div className="featuretoggle-header">
                <h1 className="featuretoggle-title">Feature Toggles</h1>
                <p style={{
                    fontSize: '0.875rem',
                    color: 'var(--text-secondary)',
                    marginTop: '0.5rem'
                }}>
                    Manage which features are available for each subscription plan
                </p>
            </div>

            {/* Feature Toggles Card */}
            <div className="featuretoggle-card">
                {/* Plan Selector */}
                <div className="featuretoggle-selectplan-group">
                    <label className="featuretoggle-selectplan-label">
                        Select Plan
                    </label>
                    <select
                        className="featuretoggle-selectplan"
                        value={selectedPlan}
                        onChange={handlePlanChange}
                    >
                        <option value="">Choose a plan to manage features...</option>
                        {plans.map((plan) => (
                            <option key={plan.id} value={plan.id}>
                                {plan.name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Features List */}
                {selectedPlan ? (
                    <>
                        <div className="featuretoggle-features-list">
                            {features.map((feature) => (
                                <div key={feature.id} className="featuretoggle-item">
                                    <div className="featuretoggle-item-info">
                                        <div className="featuretoggle-item-name">
                                            {feature.name}
                                        </div>
                                        <div className="featuretoggle-item-description">
                                            {feature.description}
                                        </div>
                                    </div>
                                    <div className="featuretoggle-switch-wrapper">
                                        <span className="featuretoggle-switch-label">
                                            {feature.enabled ? 'ON' : 'OFF'}
                                        </span>
                                        <label className="featuretoggle-switch">
                                            <input
                                                type="checkbox"
                                                checked={feature.enabled}
                                                onChange={() => handleFeatureToggle(feature.id)}
                                            />
                                            <span className="featuretoggle-switch-slider"></span>
                                        </label>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Actions */}
                        <div className="featuretoggle-actions">
                            <button
                                className="featuretoggle-btn-save"
                                onClick={handleSave}
                                disabled={isSaving}
                            >
                                <Save size={18} />
                                {isSaving ? 'Saving...' : 'Save Changes'}
                            </button>
                            <button
                                className="featuretoggle-btn-cancel"
                                onClick={handleCancel}
                                disabled={isSaving}
                            >
                                Cancel
                            </button>
                        </div>
                    </>
                ) : (
                    <div style={{
                        textAlign: 'center',
                        padding: '3rem 1rem',
                        color: 'var(--text-secondary)'
                    }}>
                        <p style={{ fontSize: '0.9375rem' }}>
                            Select a plan from the dropdown above to manage its features
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default FeatureToggles;
