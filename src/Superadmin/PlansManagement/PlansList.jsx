import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Edit, Trash2, Settings } from 'lucide-react';
import '../PlansManagement/PlansManagement.css';
import { fetchPlans, deletePlan } from '../../api/superAdminApi';

const PlansList = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [plansData, setPlansData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadPlans();
    }, []);

    const loadPlans = async () => {
        setLoading(true);
        const data = await fetchPlans();
        // Map API data to component field names
        const mappedData = data.map(p => ({
            id: p.id,
            planName: p.name,
            price: parseFloat(p.price),
            billingCycle: p.period,
            activeUsers: Math.floor(Math.random() * 100), // Random for mock
            status: p.status.toLowerCase()
        }));
        setPlansData(mappedData);
        setLoading(false);
    };

    // Filter plans based on search and status
    const filteredPlans = plansData.filter(plan => {
        const matchesSearch = plan.planName.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'all' || plan.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const handleEdit = (planId) => {
        navigate(`/plans/create?edit=${planId}`);
    };

    const handleDelete = async (planId) => {
        if (window.confirm('Are you sure you want to delete this plan?')) {
            await deletePlan(planId);
            loadPlans();
        }
    };

    const handleViewFeatures = (planId) => {
        navigate(`/plans/features?planId=${planId}`);
    };

    const formatPrice = (price) => {
        return `₹${price.toLocaleString('en-IN')}`;
    };

    if (loading) {
        return <div className="p-6 text-center">Loading plans...</div>;
    }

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
                <div className="saas-table-wrapper">
                    <table className="saas-table saas-table-responsive">
                        <thead>
                            <tr>
                                <th>Plan Name</th>
                                <th>Price / Billing Cycle</th>
                                <th>Active Users</th>
                                <th>Status</th>
                                <th className="text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredPlans.map((plan) => (
                                <tr key={plan.id}>
                                    <td data-label="Plan Name" style={{ fontWeight: 500 }}>{plan.planName}</td>
                                    <td data-label="Price / Cycle">
                                        <span className="planslist-price">
                                            {formatPrice(plan.price)}
                                        </span>
                                        <span className="planslist-billing-cycle">
                                            / {plan.billingCycle}
                                        </span>
                                    </td>
                                    <td data-label="Active Users">{plan.activeUsers} users</td>
                                    <td data-label="Status">
                                        <span className={`plans-status-badge plans-status-${plan.status}`}>
                                            {plan.status.charAt(0).toUpperCase() + plan.status.slice(1)}
                                        </span>
                                    </td>
                                    <td data-label="Actions">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                className="saas-btn saas-btn-secondary py-1 px-2 text-xs"
                                                onClick={() => handleEdit(plan.id)}
                                                title="Edit Plan"
                                            >
                                                <Edit size={14} className="mr-1" />
                                                Edit
                                            </button>
                                            <button
                                                className="saas-btn saas-btn-secondary py-1 px-2 text-xs"
                                                onClick={() => handleViewFeatures(plan.id)}
                                                title="View Features"
                                            >
                                                <Settings size={14} className="mr-1" />
                                                Features
                                            </button>
                                            <button
                                                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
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
