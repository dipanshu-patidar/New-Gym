import React, { useState, useEffect } from 'react';
import { Search, Eye, RefreshCw, Trash2 } from 'lucide-react';
import '../SubscriptionManagement/SubscriptionManagement.css';
import { fetchSubscriptions, toggleSubscriptionStatus } from '../../api/superAdminApi';

const ExpiredSubscriptions = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [currentPage, setCurrentPage] = useState(1);
    const [subscriptionsData, setSubscriptionsData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadSubscriptions();
    }, []);

    const loadSubscriptions = async () => {
        setLoading(true);
        const data = await fetchSubscriptions();
        // Map API data and filter for expired or due ones
        const nonActiveSubs = data.filter(s => s.status.toLowerCase() !== 'active').map(s => ({
            id: s.id,
            planName: s.plan,
            subscriberName: s.subscriber,
            gymName: s.gym,
            startDate: s.startDate,
            endDate: s.endDate,
            status: s.status.toLowerCase(),
            paymentStatus: s.paymentStatus.toLowerCase()
        }));
        setSubscriptionsData(nonActiveSubs);
        setLoading(false);
    };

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
    };

    const handleRenew = async (subId) => {
        if (window.confirm('Are you sure you want to renew this subscription?')) {
            await toggleSubscriptionStatus(subId);
            loadSubscriptions();
        }
    };

    const handleDelete = async (subId) => {
        if (window.confirm('Are you sure you want to delete this subscription record?')) {
            // Mock delete: just log and alert
            console.log('Delete subscription:', subId);
            alert('Record ' + subId + ' deleted (mock)');
        }
    };

    if (loading) {
        return <div className="p-6 text-center">Loading subscriptions...</div>;
    }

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
