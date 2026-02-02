import React, { useState, useEffect } from 'react';
import { Search, Eye, Download, Filter } from 'lucide-react';
import { fetchInvoices } from '../../api/superAdminApi';

const Invoices = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [invoicesData, setInvoicesData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedInvoice, setSelectedInvoice] = useState(null);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const itemsPerPage = 5;

    useEffect(() => {
        loadInvoices();
    }, []);

    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, statusFilter]);

    const loadInvoices = async () => {
        setLoading(true);
        const data = await fetchInvoices();
        setInvoicesData(data);
        setLoading(false);
    };

    // Filter invoices
    const filteredInvoices = invoicesData.filter(invoice => {
        const matchesSearch =
            invoice.invoiceNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
            invoice.gymName.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'all' || invoice.status.toLowerCase() === statusFilter.toLowerCase();
        return matchesSearch && matchesStatus;
    });

    // Pagination Logic
    const totalPages = Math.ceil(filteredInvoices.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedInvoices = filteredInvoices.slice(startIndex, startIndex + itemsPerPage);

    const handlePrevPage = () => {
        if (currentPage > 1) setCurrentPage(currentPage - 1);
    };

    const handleNextPage = () => {
        if (currentPage < totalPages) setCurrentPage(currentPage + 1);
    };

    const handlePageClick = (page) => {
        setCurrentPage(page);
    };

    const handleView = (invoice) => {
        setSelectedInvoice(invoice);
        setIsViewModalOpen(true);
    };

    const handleDownload = (invoiceNo) => {
        // Triggering mock download as per API exportTable
        console.log('Downloading invoice:', invoiceNo);
        alert(`Initiating download for Invoice: ${invoiceNo}`);
    };

    const getStatusBadge = (status) => {
        const lowerStatus = status.toLowerCase();
        const statusClasses = {
            paid: 'bg-green-100 text-green-700',
            pending: 'bg-yellow-100 text-yellow-700',
            overdue: 'bg-red-100 text-red-700'
        };
        return (
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusClasses[lowerStatus] || 'bg-gray-100 text-gray-700'}`}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
            </span>
        );
    };

    if (loading) {
        return <div className="p-6 text-center">Loading invoices...</div>;
    }

    return (
        <div className="superadmindashboard-invoices-container p-6">
            {/* Header */}
            <h1 className="text-xl font-bold text-gray-800 mb-6">Invoices</h1>

            {/* Search and Filter Bar */}
            <div className="bg-white rounded-lg shadow-md p-4 mb-6">
                <div className="flex flex-col md:flex-row gap-4">
                    {/* Search */}
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search by invoice number or gym name..."
                            className="superadmindashboard-invoices-search w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    {/* Status Filter */}
                    <div className="flex items-center gap-2">
                        <Filter className="text-gray-400 w-5 h-5" />
                        <select
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="all">All Status</option>
                            <option value="paid">Paid</option>
                            <option value="pending">Pending</option>
                            <option value="overdue">Overdue</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Invoices Table */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="saas-table-wrapper">
                    <table className="saas-table saas-table-responsive">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th>Invoice No</th>
                                <th>Gym Name</th>
                                <th>Amount</th>
                                <th>Status</th>
                                <th>Date</th>
                                <th className="text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {paginatedInvoices.length > 0 ? (
                                paginatedInvoices.map((invoice) => (
                                    <tr key={invoice.invoiceNo} className="hover:bg-gray-50 transition-colors">
                                        <td data-label="Invoice No">
                                            <span className="text-sm font-semibold text-blue-600">
                                                {invoice.invoiceNo}
                                            </span>
                                        </td>
                                        <td data-label="Gym Name">
                                            <span className="text-sm text-gray-800 font-medium">
                                                {invoice.gymName}
                                            </span>
                                        </td>
                                        <td data-label="Amount">
                                            <span className="text-sm font-semibold text-gray-900">
                                                {invoice.amount}
                                            </span>
                                        </td>
                                        <td data-label="Status">
                                            {getStatusBadge(invoice.status)}
                                        </td>
                                        <td data-label="Date">
                                            <span className="text-sm text-gray-600">
                                                {new Date(invoice.date).toLocaleDateString('en-IN')}
                                            </span>
                                        </td>
                                        <td data-label="Actions" className="text-right">
                                            <div className="flex gap-2 justify-end">
                                                <button
                                                    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1"
                                                    onClick={() => handleView(invoice)}
                                                >
                                                    <Eye className="w-3.5 h-3.5" />
                                                    View
                                                </button>
                                                <button
                                                    className="bg-green-500 hover:bg-green-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1"
                                                    onClick={() => handleDownload(invoice.invoiceNo)}
                                                >
                                                    <Download className="w-3.5 h-3.5" />
                                                    Download
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="px-6 py-12 text-center">
                                        <div className="text-gray-400">
                                            <Search className="w-12 h-12 mx-auto mb-3 opacity-50" />
                                            <p className="text-sm font-medium">No invoices found</p>
                                            <p className="text-xs mt-1">Try adjusting your search or filters</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {filteredInvoices.length > 0 && (
                    <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex items-center justify-between">
                        <div className="text-sm text-gray-600">
                            Showing <span className="font-semibold">{startIndex + 1}</span> to <span className="font-semibold">{Math.min(startIndex + itemsPerPage, filteredInvoices.length)}</span> of{' '}
                            <span className="font-semibold">{filteredInvoices.length}</span> invoices
                        </div>
                        <div className="flex gap-2">
                            <button
                                className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors disabled:opacity-50"
                                onClick={handlePrevPage}
                                disabled={currentPage === 1}
                            >
                                Previous
                            </button>
                            {[...Array(totalPages)].map((_, index) => (
                                <button
                                    key={index + 1}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${currentPage === index + 1 ? 'bg-blue-500 text-white' : 'border border-gray-300 text-gray-700 hover:bg-gray-100'}`}
                                    onClick={() => handlePageClick(index + 1)}
                                >
                                    {index + 1}
                                </button>
                            ))}
                            <button
                                className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors disabled:opacity-50"
                                onClick={handleNextPage}
                                disabled={currentPage === totalPages}
                            >
                                Next
                            </button>
                        </div>
                    </div>
                )}
            </div>
            {/* Invoice Details Modal */}
            {isViewModalOpen && selectedInvoice && (
                <div className="fixed inset-0 z-50 overflow-y-auto" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
                        <span className="hidden sm:inline-block sm:align-middle sm:h-screen">&#8203;</span>
                        <div className="inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
                            <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                                <div className="sm:flex sm:items-start text-indigo-600 border-b border-gray-100 pb-4 mb-4">
                                    <div className="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-indigo-100 sm:mx-0 sm:h-10 sm:w-10">
                                        <Eye size={20} />
                                    </div>
                                    <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                                        <h3 className="text-xl leading-6 font-bold text-gray-900">
                                            Invoice Summary
                                        </h3>
                                        <p className="text-sm text-gray-500 mt-1">Details for Invoice {selectedInvoice.invoiceNo}</p>
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    {/* Info Grid */}
                                    <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                                        <div>
                                            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-1">Gym Name</label>
                                            <p className="text-sm font-bold text-gray-900">{selectedInvoice.gymName}</p>
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-1">Status</label>
                                            <div>{getStatusBadge(selectedInvoice.status)}</div>
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-1">Invoice Date</label>
                                            <p className="text-sm font-medium text-gray-900">{new Date(selectedInvoice.date).toLocaleDateString('en-IN')}</p>
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-1">Amount Due</label>
                                            <p className="text-sm font-bold text-indigo-600">{selectedInvoice.amount}</p>
                                        </div>
                                    </div>

                                    {/* Breakdown Box */}
                                    <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="text-sm text-gray-600">Base Amount</span>
                                            <span className="text-sm font-medium text-gray-900">
                                                ₹{(parseFloat(selectedInvoice.amount.replace(/[^0-9.-]+/g, "")) / 1.18).toFixed(2)}
                                            </span>
                                        </div>
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="text-sm text-gray-600">GST (18%)</span>
                                            <span className="text-sm font-medium text-gray-900">
                                                ₹{(parseFloat(selectedInvoice.amount.replace(/[^0-9.-]+/g, "")) * 0.18 / 1.18).toFixed(2)}
                                            </span>
                                        </div>
                                        <div className="border-t border-gray-200 mt-2 pt-2 flex justify-between items-center">
                                            <span className="text-sm font-bold text-gray-900">Total</span>
                                            <span className="text-sm font-bold text-indigo-600">{selectedInvoice.amount}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse rounded-b-2xl">
                                <button
                                    type="button"
                                    onClick={() => handleDownload(selectedInvoice.invoiceNo)}
                                    className="w-full inline-flex justify-center rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-base font-medium shadow-sm px-4 py-2 sm:ml-3 sm:w-auto sm:text-sm transition-all flex items-center gap-2"
                                >
                                    <Download size={16} />
                                    Download PDF
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setIsViewModalOpen(false)}
                                    className="mt-3 w-full inline-flex justify-center rounded-lg border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm transition-colors"
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Invoices;
