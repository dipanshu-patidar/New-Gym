import React, { useState, useEffect } from 'react';
import { Search, Eye, RefreshCw, XCircle } from 'lucide-react';
import '../SubscriptionManagement/SubscriptionManagement.css';
import { fetchSubscriptions, toggleSubscriptionStatus } from '../../api/superAdminApi';

const ActiveSubscriptions = () => {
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
        // Map API data to component fields and filter for active ones
        const activeSubs = data.filter(s => s.status.toLowerCase() === 'active').map(s => ({
            id: s.id,
            planName: s.plan,
            subscriberName: s.subscriber,
            gymName: s.gym,
            startDate: s.startDate,
            endDate: s.endDate,
            status: s.status.toLowerCase(),
            paymentStatus: s.paymentStatus.toLowerCase()
        }));
        setSubscriptionsData(activeSubs);
        setLoading(false);
    };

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
    };

    const handleRenew = async (subId) => {
        if (window.confirm('Are you sure you want to renew this subscription?')) {
            // Mock renewal: toggle status twice or just log
            console.log('Renew subscription:', subId);
            alert('Renewal initiated for ' + subId);
        }
    };

    const handleCancel = async (subId) => {
        if (window.confirm('Are you sure you want to cancel this subscription?')) {
            await toggleSubscriptionStatus(subId);
            loadSubscriptions();
        }
    };

    if (loading) {
        return <div className="p-6 text-center">Loading subscriptions...</div>;
    }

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
