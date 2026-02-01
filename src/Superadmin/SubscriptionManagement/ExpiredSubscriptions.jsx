import React, { useState } from 'react';
import { Search, Eye, RefreshCw, Trash2 } from 'lucide-react';
import '../SubscriptionManagement/SubscriptionManagement.css';

const ExpiredSubscriptions = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [currentPage, setCurrentPage] = useState(1);

    // Mock data - replace with actual API call
    const subscriptionsData = [
        {
            id: 'SUB-101',
            planName: 'Premium Monthly',
            subscriberName: 'Anita Rao',
            gymName: 'PowerFit Gym - Downtown',
            startDate: '2025-11-15',
            endDate: '2025-12-15',
            status: 'expired',
            paymentStatus: 'overdue'
        },
        {
            id: 'SUB-102',
            planName: 'Basic Quarterly',
            subscriberName: 'Rohan Mehta',
            gymName: 'FitZone - Andheri',
            startDate: '2025-10-01',
            endDate: '2026-01-01',
            status: 'expired',
            paymentStatus: 'pending'
        },
        {
            id: 'SUB-103',
            planName: 'Elite Monthly',
            subscriberName: 'Kavita Sen',
            gymName: 'Elite Fitness - Bandra',
            startDate: '2025-12-20',
            endDate: '2026-01-20',
            status: 'due',
            paymentStatus: 'pending'
        },
        {
            id: 'SUB-104',
            planName: 'Premium Annual',
            subscriberName: 'Sanjay Gupta',
            gymName: 'GymNation - Pune',
            startDate: '2025-02-01',
            endDate: '2026-02-01',
            status: 'due',
            paymentStatus: 'pending'
        },
        {
            id: 'SUB-105',
            planName: 'Basic Monthly',
            subscriberName: 'Meera Iyer',
            gymName: 'BodyBuilders Hub - Delhi',
            startDate: '2025-12-01',
            endDate: '2026-01-01',
            status: 'expired',
            paymentStatus: 'overdue'
        }
    ];

    // Filter subscriptions based on search and status
    const filteredSubscriptions = subscriptionsData.filter(subscription => {
        const matchesSearch =
            subscription.planName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            subscription.subscriberName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            subscription.gymName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            subscription.id.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus = statusFilter === 'all' || subscription.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const handleView = (subId) => {
        console.log('View subscription:', subId);
        // Navigate to details page or open modal
    };

    const handleRenew = (subId) => {
        console.log('Renew subscription:', subId);
        // Show renewal modal or navigate to renewal page
    };

    const handleDelete = (subId) => {
        console.log('Delete subscription:', subId);
        // Show confirmation and delete subscription
    };

    return (
        <div className="expiredsub-container">
            {/* Page Header */}
            <div className="expiredsub-page-header">
                <h1 className="expiredsub-page-title">Expired / Due Subscriptions</h1>
            </div>

            {/* Filter Bar */}
            <div className="expiredsub-filter-bar">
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
                        placeholder="Search by plan, subscriber, gym, or subscription ID..."
                        className="expiredsub-search-input"
                        style={{ paddingLeft: '2.5rem' }}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <select
                    className="expiredsub-select"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                >
                    <option value="all">All Status</option>
                    <option value="expired">Expired</option>
                    <option value="due">Due for Renewal</option>
                </select>
            </div>

            {/* Table */}
            {filteredSubscriptions.length > 0 ? (
                <>
                    <div className="expiredsub-table-wrapper">
                        <table className="expiredsub-table">
                            <thead>
                                <tr>
                                    <th>Subscription ID</th>
                                    <th>Plan Name</th>
                                    <th>Subscriber</th>
                                    <th>Gym / Branch</th>
                                    <th>Start Date</th>
                                    <th>End Date</th>
                                    <th>Status</th>
                                    <th>Payment</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredSubscriptions.map((subscription) => (
                                    <tr key={subscription.id}>
                                        <td style={{ fontWeight: 500, color: '#ea5455' }}>
                                            {subscription.id}
                                        </td>
                                        <td style={{ fontWeight: 500 }}>
                                            {subscription.planName}
                                        </td>
                                        <td>{subscription.subscriberName}</td>
                                        <td>{subscription.gymName}</td>
                                        <td>
                                            {new Date(subscription.startDate).toLocaleDateString('en-IN')}
                                        </td>
                                        <td>
                                            {new Date(subscription.endDate).toLocaleDateString('en-IN')}
                                        </td>
                                        <td>
                                            <span
                                                className={`expiredsub-status-badge expiredsub-status-${subscription.status}`}
                                            >
                                                {subscription.status.charAt(0).toUpperCase() +
                                                    subscription.status.slice(1)}
                                            </span>
                                        </td>
                                        <td>
                                            <span
                                                className={`expiredsub-status-badge expiredsub-status-${subscription.paymentStatus}`}
                                            >
                                                {subscription.paymentStatus.charAt(0).toUpperCase() +
                                                    subscription.paymentStatus.slice(1)}
                                            </span>
                                        </td>
                                        <td>
                                            <div className="expiredsub-table-actions">
                                                <button
                                                    className="expiredsub-btn expiredsub-btn-success expiredsub-btn-action"
                                                    onClick={() => handleRenew(subscription.id)}
                                                    title="Renew"
                                                >
                                                    <RefreshCw size={16} />
                                                </button>
                                                <button
                                                    className="expiredsub-btn expiredsub-btn-secondary expiredsub-btn-action"
                                                    onClick={() => handleView(subscription.id)}
                                                    title="View Details"
                                                >
                                                    <Eye size={16} />
                                                </button>
                                                <button
                                                    className="expiredsub-btn expiredsub-btn-danger expiredsub-btn-action"
                                                    onClick={() => handleDelete(subscription.id)}
                                                    title="Delete"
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

                    {/* Pagination */}
                    <div className="expiredsub-pagination">
                        <div className="expiredsub-pagination-info">
                            Showing {filteredSubscriptions.length} of {subscriptionsData.length} subscriptions
                        </div>
                        <div className="expiredsub-pagination-controls">
                            <button
                                className="expiredsub-pagination-btn"
                                disabled={currentPage === 1}
                            >
                                Previous
                            </button>
                            <button className="expiredsub-pagination-btn active">1</button>
                            <button className="expiredsub-pagination-btn">2</button>
                            <button className="expiredsub-pagination-btn">3</button>
                            <button className="expiredsub-pagination-btn">Next</button>
                        </div>
                    </div>
                </>
            ) : (
                <div className="expiredsub-empty-state">
                    <div className="expiredsub-empty-icon">
                        <Search size={64} />
                    </div>
                    <h3 className="expiredsub-empty-title">No Expired or Due Subscriptions Found</h3>
                    <p className="expiredsub-empty-description">
                        {searchTerm || statusFilter !== 'all'
                            ? 'Try adjusting your search or filter criteria'
                            : 'Great! All subscriptions are currently active'}
                    </p>
                </div>
            )}
        </div>
    );
};

export default ExpiredSubscriptions;
