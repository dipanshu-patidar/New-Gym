import React, { useState, useEffect } from 'react';
import { CreditCard, AlertCircle, XCircle, Filter } from 'lucide-react';
import { fetchPayments, updatePaymentStatus } from '../../api/superAdminApi';
import './TailwindFallback.css';

const Payments = () => {
    const [paymentMethodFilter, setPaymentMethodFilter] = useState('all');
    const [statusFilter, setStatusFilter] = useState('all');
    const [paymentsData, setPaymentsData] = useState([]);
    const [summaryData, setSummaryData] = useState({
        total: '₹0',
        pending: '₹0',
        failed: '₹0'
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadPayments();
    }, []);

    const loadPayments = async () => {
        setLoading(true);
        const data = await fetchPayments();
        setPaymentsData(data);

        // Calculate summary
        const sucessAmt = data.filter(p => p.status === 'Success').reduce((acc, p) => acc + parseFloat(p.amount.replace(/[^0-9.-]+/g, "")), 0);
        const pendingAmt = data.filter(p => p.status === 'Pending').reduce((acc, p) => acc + parseFloat(p.amount.replace(/[^0-9.-]+/g, "")), 0);
        const failedAmt = data.filter(p => p.status === 'Failed').reduce((acc, p) => acc + parseFloat(p.amount.replace(/[^0-9.-]+/g, "")), 0);

        setSummaryData({
            total: `₹${sucessAmt.toLocaleString('en-IN')}`,
            pending: `₹${pendingAmt.toLocaleString('en-IN')}`,
            failed: `₹${failedAmt.toLocaleString('en-IN')}`
        });
        setLoading(false);
    };

    // Filter payments
    const filteredPayments = paymentsData.filter(payment => {
        const matchesMethod = paymentMethodFilter === 'all' || payment.method === paymentMethodFilter;
        const matchesStatus = statusFilter === 'all' || payment.status.toLowerCase() === statusFilter.toLowerCase();
        return matchesMethod && matchesStatus;
    });

    const handleUpdateStatus = async (paymentId, newStatus) => {
        await updatePaymentStatus(paymentId, newStatus);
        loadPayments();
    };

    const getStatusBadge = (status) => {
        const lowerStatus = status.toLowerCase();
        const statusClasses = {
            success: 'bg-green-100 text-green-700',
            pending: 'bg-yellow-100 text-yellow-700',
            failed: 'bg-red-100 text-red-700'
        };
        return (
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusClasses[lowerStatus] || 'bg-gray-100 text-gray-700'}`}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
            </span>
        );
    };

    if (loading) {
        return <div className="p-6 text-center">Loading payments...</div>;
    }

    return (
        <div className="superadmindashboard-payments-container p-6">
            {/* Header */}
            <h1 className="text-xl font-bold text-gray-800 mb-6">Payments</h1>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                {/* Total Payments */}
                <div className="bg-green-500 text-white shadow-lg rounded-lg p-6 transform transition hover:scale-105">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-semibold opacity-90">Total Payments</h3>
                        <CreditCard className="w-8 h-8 opacity-80" />
                    </div>
                    <p className="text-3xl font-bold">{summaryData.total}</p>
                    <p className="text-sm opacity-75 mt-2">Successfully processed</p>
                </div>

                {/* Pending Payments */}
                <div className="bg-yellow-500 text-white shadow-lg rounded-lg p-6 transform transition hover:scale-105">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-semibold opacity-90">Pending Payments</h3>
                        <AlertCircle className="w-8 h-8 opacity-80" />
                    </div>
                    <p className="text-3xl font-bold">{summaryData.pending}</p>
                    <p className="text-sm opacity-75 mt-2">Awaiting confirmation</p>
                </div>

                {/* Failed Payments */}
                <div className="bg-red-500 text-white shadow-lg rounded-lg p-6 transform transition hover:scale-105">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-semibold opacity-90">Failed Payments</h3>
                        <XCircle className="w-8 h-8 opacity-80" />
                    </div>
                    <p className="text-3xl font-bold">{summaryData.failed}</p>
                    <p className="text-sm opacity-75 mt-2">Requires attention</p>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg shadow-md p-4 mb-6">
                <div className="flex flex-col md:flex-row gap-4 items-center">
                    <Filter className="text-gray-400 w-5 h-5" />

                    {/* Payment Method Filter */}
                    <div className="flex-1">
                        <label className="block text-xs font-semibold text-gray-600 mb-1">Payment Method</label>
                        <select
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                            value={paymentMethodFilter}
                            onChange={(e) => setPaymentMethodFilter(e.target.value)}
                        >
                            <option value="all">All Methods</option>
                            <option value="UPI">UPI</option>
                            <option value="Card">Card</option>
                            <option value="Bank Transfer">Bank Transfer</option>
                        </select>
                    </div>

                    {/* Status Filter */}
                    <div className="flex-1">
                        <label className="block text-xs font-semibold text-gray-600 mb-1">Status</label>
                        <select
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="all">All Status</option>
                            <option value="success">Success</option>
                            <option value="pending">Pending</option>
                            <option value="failed">Failed</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Payments Table */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="superadmindashboard-payments-table w-full">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                    Payment ID
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                    Gym Name
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                    Amount
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                    Method
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                    Status
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                    Date
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {filteredPayments.length > 0 ? (
                                filteredPayments.map((payment) => (
                                    <tr key={payment.paymentId} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="text-sm font-semibold text-blue-600">
                                                {payment.paymentId}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="text-sm text-gray-800 font-medium">
                                                {payment.gymName}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="text-sm font-semibold text-gray-900">
                                                {payment.amount}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="text-sm text-gray-600">
                                                {payment.method}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {getStatusBadge(payment.status)}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="text-sm text-gray-600">
                                                {new Date(payment.date).toLocaleDateString('en-IN')}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="px-6 py-12 text-center">
                                        <div className="text-gray-400">
                                            <CreditCard className="w-12 h-12 mx-auto mb-3 opacity-50" />
                                            <p className="text-sm font-medium">No payments found</p>
                                            <p className="text-xs mt-1">Try adjusting your filters</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {filteredPayments.length > 0 && (
                    <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex items-center justify-between">
                        <div className="text-sm text-gray-600">
                            Showing <span className="font-semibold">{filteredPayments.length}</span> of{' '}
                            <span className="font-semibold">{paymentsData.length}</span> payments
                        </div>
                        <div className="flex gap-2">
                            <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors">
                                Previous
                            </button>
                            <button className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors">
                                1
                            </button>
                            <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors">
                                Next
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Payments;
