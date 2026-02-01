import React, { useState } from 'react';
import { Search, Eye, RefreshCw, XCircle } from 'lucide-react';
import '../SubscriptionManagement/SubscriptionManagement.css';

const ActiveSubscriptions = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [currentPage, setCurrentPage] = useState(1);

    // Mock data - replace with actual API call
    const subscriptionsData = [
        {
            id: 'SUB-001',
            planName: 'Premium Monthly',
            subscriberName: 'Rajesh Kumar',
            gymName: 'PowerFit Gym - Downtown',
            startDate: '2026-01-01',
            endDate: '2026-02-01',
            status: 'active',
            paymentStatus: 'paid'
        },
        {
            id: 'SUB-002',
            planName: 'Basic Annual',
            subscriberName: 'Priya Sharma',
            gymName: 'FitZone - Andheri',
            startDate: '2026-01-15',
            endDate: '2027-01-15',
            status: 'active',
            paymentStatus: 'paid'
        },
        {
            id: 'SUB-003',
            planName: 'Elite Quarterly',
            subscriberName: 'Amit Patel',
            gymName: 'Elite Fitness - Bandra',
            startDate: '2026-01-10',
            endDate: '2026-04-10',
            status: 'active',
            paymentStatus: 'unpaid'
        },
        {
            id: 'SUB-004',
            planName: 'Premium Monthly',
            subscriberName: 'Sneha Desai',
            gymName: 'GymNation - Pune',
            startDate: '2026-01-20',
            endDate: '2026-02-20',
            status: 'active',
            paymentStatus: 'paid'
        },
        {
            id: 'SUB-005',
            planName: 'Basic Monthly',
            subscriberName: 'Vikram Singh',
            gymName: 'BodyBuilders Hub - Delhi',
            startDate: '2026-01-25',
            endDate: '2026-02-25',
            status: 'active',
            paymentStatus: 'paid'
        }
    ];

    // Filter subscriptions based on search and payment status
    const filteredSubscriptions = subscriptionsData.filter(subscription => {
        const matchesSearch =
            subscription.planName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            subscription.subscriberName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            subscription.gymName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            subscription.id.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus = statusFilter === 'all' || subscription.paymentStatus === statusFilter;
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

    const handleCancel = (subId) => {
        console.log('Cancel subscription:', subId);
        // Show confirmation and cancel subscription
    };

    return (
        <div className="activesub-container">
            {/* Page Header */}
            <div className="activesub-page-header">
                <h1 className="activesub-page-title">Active Subscriptions</h1>
            </div>

            {/* Filter Bar */}
            <div className="activesub-filter-bar">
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
                        className="activesub-search-input"
                        style={{ paddingLeft: '2.5rem' }}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <select
                    className="activesub-select"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                >
                    <option value="all">All Payment Status</option>
                    <option value="paid">Paid</option>
                    <option value="unpaid">Unpaid</option>
                </select>
            </div>

            {/* Table */}
            {filteredSubscriptions.length > 0 ? (
                <>
                    <div className="activesub-table-wrapper">
                        <table className="activesub-table">
                            <thead>
                                <tr>
                                    <th>Subscription ID</th>
                                    <th>Plan Name</th>
                                    <th>Subscriber</th>
                                    <th>Gym / Branch</th>
                                    <th>Start Date</th>
                                    <th>End Date</th>
                                    <th>Payment Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredSubscriptions.map((subscription) => (
                                    <tr key={subscription.id}>
                                        <td style={{ fontWeight: 500, color: '#8e68e5' }}>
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
                                                className={`activesub-status-badge activesub-status-${subscription.paymentStatus}`}
                                            >
                                                {subscription.paymentStatus.charAt(0).toUpperCase() +
                                                    subscription.paymentStatus.slice(1)}
                                            </span>
                                        </td>
                                        <td>
                                            <div className="activesub-table-actions">
                                                <button
                                                    className="activesub-btn activesub-btn-secondary activesub-btn-action"
                                                    onClick={() => handleView(subscription.id)}
                                                    title="View Details"
                                                >
                                                    <Eye size={16} />
                                                </button>
                                                <button
                                                    className="activesub-btn activesub-btn-success activesub-btn-action"
                                                    onClick={() => handleRenew(subscription.id)}
                                                    title="Renew"
                                                >
                                                    <RefreshCw size={16} />
                                                </button>
                                                <button
                                                    className="activesub-btn activesub-btn-danger activesub-btn-action"
                                                    onClick={() => handleCancel(subscription.id)}
                                                    title="Cancel"
                                                >
                                                    <XCircle size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="activesub-pagination">
                        <div className="activesub-pagination-info">
                            Showing {filteredSubscriptions.length} of {subscriptionsData.length} subscriptions
                        </div>
                        <div className="activesub-pagination-controls">
                            <button
                                className="activesub-pagination-btn"
                                disabled={currentPage === 1}
                            >
                                Previous
                            </button>
                            <button className="activesub-pagination-btn active">1</button>
                            <button className="activesub-pagination-btn">2</button>
                            <button className="activesub-pagination-btn">3</button>
                            <button className="activesub-pagination-btn">Next</button>
                        </div>
                    </div>
                </>
            ) : (
                <div className="activesub-empty-state">
                    <div className="activesub-empty-icon">
                        <Search size={64} />
                    </div>
                    <h3 className="activesub-empty-title">No Active Subscriptions Found</h3>
                    <p className="activesub-empty-description">
                        {searchTerm || statusFilter !== 'all'
                            ? 'Try adjusting your search or filter criteria'
                            : 'There are currently no active subscriptions'}
                    </p>
                </div>
            )}
        </div>
    );
};

export default ActiveSubscriptions;
