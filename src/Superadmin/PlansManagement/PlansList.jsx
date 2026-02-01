import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Edit, Trash2, Settings } from 'lucide-react';
import '../PlansManagement/PlansManagement.css';

const PlansList = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

    // Mock data - replace with actual API call
    const plansData = [
        {
            id: 1,
            planName: 'Basic Plan',
            price: 999,
            billingCycle: 'Monthly',
            activeUsers: 45,
            status: 'active'
        },
        {
            id: 2,
            planName: 'Professional Plan',
            price: 1999,
            billingCycle: 'Monthly',
            activeUsers: 128,
            status: 'active'
        },
        {
            id: 3,
            planName: 'Enterprise Plan',
            price: 4999,
            billingCycle: 'Monthly',
            activeUsers: 67,
            status: 'active'
        },
        {
            id: 4,
            planName: 'Starter Plan',
            price: 499,
            billingCycle: 'Monthly',
            activeUsers: 12,
            status: 'inactive'
        },
        {
            id: 5,
            planName: 'Premium Yearly',
            price: 19999,
            billingCycle: 'Yearly',
            activeUsers: 89,
            status: 'active'
        }
    ];

    // Filter plans based on search and status
    const filteredPlans = plansData.filter(plan => {
        const matchesSearch = plan.planName.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'all' || plan.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const handleEdit = (planId) => {
        console.log('Edit plan:', planId);
        // Navigate to edit page
    };

    const handleDelete = (planId) => {
        console.log('Delete plan:', planId);
        // Show confirmation and delete
    };

    const handleViewFeatures = (planId) => {
        console.log('View features for plan:', planId);
        navigate(`/plans/features?planId=${planId}`);
    };

    const formatPrice = (price) => {
        return `₹${price.toLocaleString('en-IN')}`;
    };

    return (
        <div className="planslist-container">
            {/* Page Header */}
            <div className="planslist-header">
                <h1 className="planslist-title">Plans List</h1>
                <button
                    className="createplan-btn-save"
                    onClick={() => navigate('/plans/create')}
                >
                    <Plus size={18} />
                    Create Plan
                </button>
            </div>

            {/* Filter Bar */}
            <div className="planslist-filter-bar">
                <div style={{ position: 'relative', flex: 1, minWidth: '250px' }}>
                    <Search
                        size={18}
                        style={{
                            position: 'absolute',
                            left: '12px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            color: 'var(--text-secondary)'
                        }}
                    />
                    <input
                        type="text"
                        placeholder="Search plans..."
                        className="planslist-search-input"
                        style={{ paddingLeft: '2.5rem' }}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <select
                    className="planslist-select"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                >
                    <option value="all">All Status</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="suspended">Suspended</option>
                </select>
            </div>

            {/* Table */}
            {filteredPlans.length > 0 ? (
                <div className="planslist-table-wrapper">
                    <table className="planslist-table">
                        <thead>
                            <tr>
                                <th>Plan Name</th>
                                <th>Price / Billing Cycle</th>
                                <th>Active Users</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredPlans.map((plan) => (
                                <tr key={plan.id}>
                                    <td style={{ fontWeight: 500 }}>{plan.planName}</td>
                                    <td>
                                        <span className="planslist-price">
                                            {formatPrice(plan.price)}
                                        </span>
                                        <span className="planslist-billing-cycle">
                                            / {plan.billingCycle}
                                        </span>
                                    </td>
                                    <td>{plan.activeUsers} users</td>
                                    <td>
                                        <span className={`plans-status-badge plans-status-${plan.status}`}>
                                            {plan.status.charAt(0).toUpperCase() + plan.status.slice(1)}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="planslist-row-actions">
                                            <button
                                                className="planslist-btn-edit"
                                                onClick={() => handleEdit(plan.id)}
                                                title="Edit Plan"
                                            >
                                                <Edit size={16} />
                                                Edit
                                            </button>
                                            <button
                                                className="planslist-btn-viewfeatures"
                                                onClick={() => handleViewFeatures(plan.id)}
                                                title="View Features"
                                            >
                                                <Settings size={16} />
                                                Features
                                            </button>
                                            <button
                                                className="planslist-btn-delete"
                                                onClick={() => handleDelete(plan.id)}
                                                title="Delete Plan"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="plans-empty-state">
                    <div className="plans-empty-icon">
                        <Search size={64} />
                    </div>
                    <h3 className="plans-empty-title">No Plans Found</h3>
                    <p className="plans-empty-description">
                        {searchTerm || statusFilter !== 'all'
                            ? 'Try adjusting your search or filter criteria'
                            : 'Get started by creating your first subscription plan'}
                    </p>
                    {!searchTerm && statusFilter === 'all' && (
                        <button
                            className="createplan-btn-save"
                            onClick={() => navigate('/plans/create')}
                        >
                            <Plus size={18} />
                            Create Plan
                        </button>
                    )}
                </div>
            )}
        </div>
    );
};

export default PlansList;
