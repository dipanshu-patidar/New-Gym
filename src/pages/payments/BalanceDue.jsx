import React, { useState, useEffect, useCallback } from 'react';
import { Search, AlertCircle, DollarSign, UserX, X, CreditCard, Send } from 'lucide-react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { fetchInvoices, recordPayment, sendBulkReminders } from '../../api/branchAdminApi';

const BalanceDue = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [invoices, setInvoices] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // Modal & Action State
    const [selectedInvoice, setSelectedInvoice] = useState(null);
    const [paymentAmount, setPaymentAmount] = useState('');
    const [processing, setProcessing] = useState(false);
    const [sendingReminders, setSendingReminders] = useState(false);

    const loadDueInvoices = useCallback(async () => {
        setLoading(true);
        try {
            const data = await fetchInvoices();
            // Filter for unpaid or partially paid
            setInvoices(data.filter(inv => inv.status !== 'Paid'));
        } catch (error) {
            console.error("Failed to fetch due invoices:", error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadDueInvoices();
    }, [loadDueInvoices]);

    const handleRecordPayment = async (e) => {
        e.preventDefault();
        if (!selectedInvoice || !paymentAmount) return;
        
        setProcessing(true);
        try {
            await recordPayment(selectedInvoice.id, parseFloat(paymentAmount));
            alert(`Payment of $${paymentAmount} recorded for ${selectedInvoice.member}`);
            setSelectedInvoice(null);
            setPaymentAmount('');
            loadDueInvoices();
        } catch (error) {
            alert("Failed to record payment");
        } finally {
            setProcessing(false);
        }
    };

    const handleBulkReminders = async () => {
        if (invoices.length === 0) return;
        const confirm = window.confirm(`Are you sure you want to send reminders to ${invoices.length} members?`);
        if (!confirm) return;

        setSendingReminders(true);
        try {
            await sendBulkReminders(invoices.map(inv => inv.id));
            alert("Reminders sent successfully to all overdue members!");
        } catch (error) {
            alert("Failed to send reminders");
        } finally {
            setSendingReminders(false);
        }
    };

    const filteredData = invoices.filter(row => {
        const matchesSearch = (row.member?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
                              (row.id?.toLowerCase() || '').includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'All' || row.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const totalDue = filteredData.reduce((acc, curr) => {
        const amount = typeof curr.amount === 'number' ? curr.amount : parseFloat(curr.amount?.replace('$', '') || 0);
        const paid = typeof curr.paid === 'number' ? curr.paid : parseFloat(curr.paid?.replace('$', '') || 0);
        return acc + (amount - paid);
    }, 0);

    const columns = [
        { header: 'Member', accessor: 'member', render: (row) => (
            <div>
                <p className="font-bold text-slate-900 dark:text-white">{row.member}</p>
                <p className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">{row.id}</p>
            </div>
        )},
        { header: 'Amount Due', accessor: 'balance', render: (row) => {
            const amount = typeof row.amount === 'number' ? row.amount : parseFloat(row.amount?.replace('$', '') || 0);
            const paid = typeof row.paid === 'number' ? row.paid : parseFloat(row.paid?.replace('$', '') || 0);
            const balance = amount - paid;
            return <span className="font-bold text-red-600">${balance.toFixed(2)}</span>
        }},
        { header: 'Paid So Far', accessor: 'paid', render: (row) => <span className="text-slate-500 font-medium">${typeof row.paid === 'number' ? row.paid.toFixed(2) : row.paid}</span> },
        { header: 'Due Since', accessor: 'date', render: (row) => <span className="text-sm text-slate-500">{row.date}</span> },
        { header: 'Status', accessor: 'status', render: (row) => (
            <span className={`inline-flex items-center px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                row.status === 'Unpaid' 
                    ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                    : 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400'
            }`}>
                {row.status}
            </span>
        )},
    ];

    const actions = (row) => (
        <div className="flex justify-end gap-2">
           <Button 
                size="sm" 
                variant="primary"
                className="shadow-sm"
                onClick={() => {
                    setSelectedInvoice(row);
                    const amount = typeof row.amount === 'number' ? row.amount : parseFloat(row.amount?.replace('$', '') || 0);
                    const paid = typeof row.paid === 'number' ? row.paid : parseFloat(row.paid?.replace('$', '') || 0);
                    setPaymentAmount((amount - paid).toFixed(2));
                }}
            >
                Record Payment
            </Button>
        </div>
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Balance Due</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Manage outstanding payments and collections</p>
                </div>
                <Button 
                    variant="outline" 
                    icon={Send} 
                    onClick={handleBulkReminders}
                    isLoading={sendingReminders}
                    className="w-full sm:w-auto shadow-sm border-slate-200"
                >
                    Send Bulk Reminders
                </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="flex items-center p-4 border-l-4 border-l-red-500 shadow-sm">
                    <div className="p-3 bg-red-100 text-red-600 rounded-xl mr-4">
                        <DollarSign className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Outstanding</p>
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white">${totalDue.toFixed(2)}</h3>
                    </div>
                </Card>
                <Card className="flex items-center p-4 border-l-4 border-l-orange-500 shadow-sm">
                     <div className="p-3 bg-orange-100 text-orange-600 rounded-xl mr-4">
                        <UserX className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Members with Dues</p>
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{filteredData.length}</h3>
                    </div>
                </Card>
                <Card className="flex items-center p-4 border-l-4 border-l-slate-700 shadow-sm">
                     <div className="p-3 bg-slate-100 text-slate-600 rounded-xl mr-4">
                        <AlertCircle className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Overdue Invoices</p>
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{filteredData.length}</h3>
                    </div>
                </Card>
            </div>

            <Card className="shadow-sm">
                <div className="flex flex-col lg:flex-row gap-4 mb-6 lg:items-center">
                    <div className="flex-1 w-full lg:max-w-md flex flex-col sm:flex-row gap-2">
                        <Input 
                            containerClassName="flex-1 w-full"
                            placeholder="Search by member or invoice ID..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            icon={Search}
                            className="bg-white"
                        />
                        <Button variant="secondary" className="w-full sm:w-auto px-6 shadow-sm">Search</Button>
                    </div>
                    <div className="flex gap-2 w-full lg:w-auto">
                        <Button 
                            variant={statusFilter === 'All' ? 'primary' : 'outline'} 
                            onClick={() => setStatusFilter('All')}
                            className="flex-1 sm:flex-none shadow-sm text-xs px-3"
                        >
                            All
                        </Button>
                        <Button 
                            variant={statusFilter === 'Unpaid' ? 'primary' : 'outline'} 
                            onClick={() => setStatusFilter('Unpaid')}
                            className="flex-1 sm:flex-none shadow-sm text-xs px-3"
                        >
                            Unpaid
                        </Button>
                        <Button 
                            variant={statusFilter === 'Partially Paid' ? 'primary' : 'outline'} 
                            onClick={() => setStatusFilter('Partially Paid')}
                            className="flex-1 sm:flex-none shadow-sm text-xs px-3"
                        >
                            Partial
                        </Button>
                    </div>
                </div>

                <Table 
                    columns={columns} 
                    data={filteredData}
                    actions={actions}
                    isLoading={loading}
                    emptyMessage="No outstanding balances found"
                />
            </Card>

            {/* Record Payment Modal */}
            {selectedInvoice && (
                <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
                    <Card className="w-full max-w-md shadow-2xl scale-in-center">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Record Payment</h2>
                            <button onClick={() => setSelectedInvoice(null)} className="text-slate-400 hover:text-slate-600 transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        
                        <div className="mb-6 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-700/50">
                            <div className="flex flex-col sm:flex-row justify-between items-start gap-2">
                                <div>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Member</p>
                                    <p className="font-bold text-slate-900 dark:text-white">{selectedInvoice.member}</p>
                                </div>
                                <div className="sm:text-right">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Invoice</p>
                                    <p className="text-xs font-mono text-[#8e68e5] font-bold">{selectedInvoice.id}</p>
                                </div>
                            </div>
                        </div>

                        <form onSubmit={handleRecordPayment} className="space-y-5">
                            <Input 
                                label="Payment Amount ($)"
                                type="number"
                                step="0.01"
                                placeholder="0.00"
                                value={paymentAmount}
                                onChange={(e) => setPaymentAmount(e.target.value)}
                                icon={DollarSign}
                                autoFocus
                                required
                            />
                            
                            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-100 dark:border-blue-900/50 flex gap-3">
                                <Info className="w-5 h-5 text-blue-600 flex-shrink-0" />
                                <p className="text-xs text-blue-700 dark:text-blue-300 leading-relaxed">
                                    Recording this payment will update the member's balance and transaction history. This action can be reversed in the Payments Log.
                                </p>
                            </div>

                            <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2">
                                <Button variant="ghost" className="w-full sm:flex-1" onClick={() => setSelectedInvoice(null)}>Cancel</Button>
                                <Button 
                                    type="submit"
                                    variant="primary" 
                                    className="w-full sm:flex-1 shadow-lg shadow-[#8e68e5]/20" 
                                    isLoading={processing}
                                    icon={CreditCard}
                                >
                                    Confirm Payment
                                </Button>
                            </div>
                        </form>
                    </Card>
                </div>
            )}
        </div>
    );
};

// Internal utility to add info icon since not imported
const Info = ({ className }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

export default BalanceDue;
