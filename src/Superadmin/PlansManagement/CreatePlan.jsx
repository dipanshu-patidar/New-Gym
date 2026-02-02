import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import '../PlansManagement/PlansManagement.css';
import { addPlan, editPlan, fetchPlans } from '../../api/superAdminApi';

const CreatePlan = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const editId = queryParams.get('edit');

    const [formData, setFormData] = useState({
        planName: '',
        price: '',
        billingCycle: 'Monthly',
        description: '',
        status: true,
        features: []
    });

    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (editId) {
            loadPlan(parseInt(editId));
        }
    }, [editId]);

    const loadPlan = async (id) => {
        const allPlans = await fetchPlans();
        const plan = allPlans.find(p => p.id === id);
        if (plan) {
            setFormData({
                planName: plan.name,
                price: plan.price,
                billingCycle: plan.period,
                description: plan.description || '',
                status: plan.status === 'Active',
                features: plan.features || []
            });
        }
    };

    // Available features
    const availableFeatures = [
        { id: 'gym_management', label: 'Gym Management' },
        { id: 'trainer_management', label: 'Trainer Management' },
        { id: 'member_management', label: 'Member Management' },
        { id: 'payment_reports', label: 'Payment Reports' },
        { id: 'analytics_dashboard', label: 'Analytics Dashboard' },
        { id: 'access_control', label: 'Access Control' },
        { id: 'locker_management', label: 'Locker Management' },
        { id: 'booking_system', label: 'Booking System' },
        { id: 'wallet_management', label: 'Wallet Management' },
        { id: 'task_management', label: 'Task Management' }
    ];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear error for this field
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const handleToggleChange = () => {
        setFormData(prev => ({
            ...prev,
            status: !prev.status
        }));
    };

    const handleFeatureChange = (featureId) => {
        setFormData(prev => {
            const features = prev.features.includes(featureId)
                ? prev.features.filter(id => id !== featureId)
                : [...prev.features, featureId];
            return { ...prev, features };
        });
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.planName.trim()) {
            newErrors.planName = 'Plan name is required';
        }

        if (!formData.price) {
            newErrors.price = 'Price is required';
        } else if (isNaN(formData.price) || parseFloat(formData.price) <= 0) {
            newErrors.price = 'Price must be a positive number';
        }

        if (!formData.description.trim()) {
            newErrors.description = 'Description is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);
        try {
            const planData = {
                name: formData.planName,
                price: formData.price,
                period: formData.billingCycle,
                features: formData.features,
                status: formData.status ? 'Active' : 'Inactive',
                description: formData.description
            };

            if (editId) {
                await editPlan(parseInt(editId), planData);
            } else {
                await addPlan(planData);
            }

            navigate('/plans/list');
        } catch (error) {
            console.error('Error saving plan:', error);
            alert('Failed to save plan');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleCancel = () => {
        navigate('/plans/list');
    };

    return (
        <div className="createplan-container">
            {/* Page Header */}
            <div className="createplan-header">
                <button
                    className="createplan-btn-cancel"
                    onClick={handleCancel}
                    style={{ padding: '0.5rem' }}
                >
                    <ArrowLeft size={20} />
                </button>
                <h1 className="createplan-title">Create New Plan</h1>
            </div>

            {/* Form Card */}
            <div className="createplan-form">
                <form onSubmit={handleSubmit}>
                    {/* Plan Name */}
                    <div className="createplan-form-group">
                        <label className="createplan-label createplan-label-required">
                            Plan Name
                        </label>
                        <input
                            type="text"
                            name="planName"
                            className={`createplan-input ${errors.planName ? 'error' : ''}`}
                            placeholder="e.g., Professional Plan"
                            value={formData.planName}
                            onChange={handleInputChange}
                        />
                        {errors.planName && (
                            <span className="createplan-error">{errors.planName}</span>
                        )}
                    </div>

                    {/* Price */}
                    <div className="createplan-form-group">
                        <label className="createplan-label createplan-label-required">
                            Price (₹)
                        </label>
                        <input
                            type="number"
                            name="price"
                            className={`createplan-input ${errors.price ? 'error' : ''}`}
                            placeholder="e.g., 1999"
                            value={formData.price}
                            onChange={handleInputChange}
                            min="0"
                            step="1"
                        />
                        {errors.price && (
                            <span className="createplan-error">{errors.price}</span>
                        )}
                    </div>

                    {/* Billing Cycle */}
                    <div className="createplan-form-group">
                        <label className="createplan-label createplan-label-required">
                            Billing Cycle
                        </label>
                        <select
                            name="billingCycle"
                            className="createplan-select"
                            value={formData.billingCycle}
                            onChange={handleInputChange}
                        >
                            <option value="Monthly">Monthly</option>
                            <option value="Yearly">Yearly</option>
                        </select>
                    </div>

                    {/* Description */}
                    <div className="createplan-form-group">
                        <label className="createplan-label createplan-label-required">
                            Description
                        </label>
                        <textarea
                            name="description"
                            className={`createplan-textarea ${errors.description ? 'error' : ''}`}
                            placeholder="Describe the plan benefits and features..."
                            value={formData.description}
                            onChange={handleInputChange}
                            rows="4"
                        />
                        {errors.description && (
                            <span className="createplan-error">{errors.description}</span>
                        )}
                    </div>

                    {/* Status Toggle */}
                    <div className="createplan-form-group">
                        <label className="createplan-label">
                            Status
                        </label>
                        <div className="createplan-toggle-wrapper">
                            <label className="createplan-toggle">
                                <input
                                    type="checkbox"
                                    checked={formData.status}
                                    onChange={handleToggleChange}
                                />
                                <span className="createplan-toggle-slider"></span>
                            </label>
                            <span className="createplan-toggle-label">
                                {formData.status ? 'Active' : 'Inactive'}
                            </span>
                        </div>
                    </div>

                    {/* Features Section */}
                    <div className="createplan-features-section">
                        <h3 className="createplan-features-title">Included Features</h3>
                        <div className="createplan-checkbox-group">
                            {availableFeatures.map((feature) => (
                                <div key={feature.id} className="createplan-checkbox-item">
                                    <input
                                        type="checkbox"
                                        id={feature.id}
                                        className="createplan-checkbox"
                                        checked={formData.features.includes(feature.id)}
                                        onChange={() => handleFeatureChange(feature.id)}
                                    />
                                    <label
                                        htmlFor={feature.id}
                                        className="createplan-checkbox-label"
                                    >
                                        {feature.label}
                                    </label>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Form Actions */}
                    <div className="createplan-form-actions">
                        <button
                            type="submit"
                            className="createplan-btn-save"
                            disabled={isSubmitting}
                        >
                            <Save size={18} />
                            {isSubmitting ? 'Creating...' : 'Create Plan'}
                        </button>
                        <button
                            type="button"
                            className="createplan-btn-cancel"
                            onClick={handleCancel}
                            disabled={isSubmitting}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreatePlan;
