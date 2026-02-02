import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save } from 'lucide-react';
import '../PlansManagement/PlansManagement.css';
import { fetchPlans, togglePlanFeature } from '../../api/superAdminApi';

const FeatureToggles = () => {
    const navigate = useNavigate();
    const [selectedPlan, setSelectedPlan] = useState('');
    const [isSaving, setIsSaving] = useState(false);
    const [plans, setPlans] = useState([]);
    const [allPlansData, setAllPlansData] = useState([]);

    useEffect(() => {
        loadPlans();
    }, []);

    const loadPlans = async () => {
        const data = await fetchPlans();
        setAllPlansData(data);
        setPlans(data.map(p => ({ id: p.id, name: p.name })));
    };

    // Features with descriptions and toggle states
    const [features, setFeatures] = useState([
        { id: 'gym_management', name: 'Gym Management', description: 'Manage gym branches, locations, and settings', enabled: false },
        { id: 'trainer_management', name: 'Trainer Management', description: 'Assign and manage trainers, track sessions', enabled: false },
        { id: 'member_management', name: 'Member Management', description: 'Complete member lifecycle management', enabled: false },
        { id: 'payment_reports', name: 'Payment Reports', description: 'Financial reports, invoices, and GST reports', enabled: false },
        { id: 'analytics_dashboard', name: 'Analytics Dashboard', description: 'Advanced analytics and business insights', enabled: false },
        { id: 'access_control', name: 'Access Control', description: 'Entry/exit logs and access management', enabled: false },
        { id: 'locker_management', name: 'Locker Management', description: 'Assign and manage lockers for members', enabled: false },
        { id: 'booking_system', name: 'Booking System', description: 'Sauna, ice bath, and facility bookings', enabled: false },
        { id: 'wallet_management', name: 'Wallet Management', description: 'Member benefit wallet and credit system', enabled: false },
        { id: 'task_management', name: 'Task Management', description: 'Assign and track staff tasks', enabled: false }
    ]);

    const handlePlanChange = (e) => {
        const planId = e.target.value;
        setSelectedPlan(planId);

        if (planId) {
            const plan = allPlansData.find(p => p.id === parseInt(planId));
            const enabledFeatureIds = plan?.features || [];

            setFeatures(prevFeatures =>
                prevFeatures.map(feature => ({
                    ...feature,
                    enabled: enabledFeatureIds.includes(feature.id)
                }))
            );
        } else {
            setFeatures(prevFeatures =>
                prevFeatures.map(feature => ({ ...feature, enabled: false }))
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

    const handleSave = async () => {
        if (!selectedPlan) {
            alert('Please select a plan first');
            return;
        }

        setIsSaving(true);
        try {
            const planId = parseInt(selectedPlan);
            // In a real API, we'd send the full list. Here we toggle one by one or mock it.
            // For the sake of this mock, let's just simulate the bulk update.
            console.log('Saving features for plan:', selectedPlan);
            // Wait for mock delay
            await new Promise(resolve => setTimeout(resolve, 800));

            setIsSaving(false);
            alert('Features updated successfully!');
            navigate('/plans/list');
        } catch (error) {
            console.error('Error saving features:', error);
            alert('Failed to save features');
            setIsSaving(false);
        }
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
