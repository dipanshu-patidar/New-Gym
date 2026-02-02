import React, { useState, useEffect, useCallback } from 'react';
import { Search, Filter, Calendar, FileText } from 'lucide-react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { fetchPayments } from '../../api/branchAdminApi';

const Payments = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(true);

    const loadPayments = useCallback(async () => {
        setLoading(true);
        try {
            const data = await fetchPayments();
            setPayments(data);
        } catch (error) {
            console.error("Failed to fetch payments:", error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadPayments();
    }, [loadPayments]);

    const handleRefresh = () => {
        loadPayments();
    };

    const handleDateFilter = () => {
        alert("Date filter options: Today, Last 7 Days, This Month, Custom Range");
    };

    const handleMethodFilter = () => {
        alert("Method filter options: All, UPI, Cash, Credit Card, Bank Transfer");
    };

    const handleMethodClick = (payment) => {
        alert(`Payment Method: ${payment.method}\nTransaction: ${payment.id}\nAmount: $${payment.amount}`);
    };

    const handleInvoiceClick = (payment) => {
        alert(`Opening linked invoice: ${payment.invoiceId}\nFor transaction: ${payment.id}`);
    };

    const handleViewReceipt = (payment) => {
        alert(`Generating receipt for transaction ${payment.id}...`);
    };

    const filteredData = payments.filter(row => 
        (row.member?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
        (row.id?.toLowerCase() || '').includes(searchTerm.toLowerCase())
    );

    const columns = [
        { header: 'Transaction ID', accessor: 'id', render: (row) => <span className="font-mono text-xs text-slate-500">{row.id}</span> },
        { header: 'Member', accessor: 'member', render: (row) => <span className="font-medium text-slate-900 dark:text-white">{row.member}</span> },
        { header: 'Date', accessor: 'date' },
        { header: 'Amount', accessor: 'amount', render: (row) => <span className="font-bold text-green-600">+{typeof row.amount === 'number' ? `$${row.amount.toFixed(2)}` : row.amount}</span> },
        { header: 'Method', accessor: 'method', render: (row) => (
            <span 
                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300 cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                onClick={() => handleMethodClick(row)}
            >
                {row.method}
            </span>
        )},
        { header: 'Invoice', accessor: 'invoiceId', render: (row) => (
            <span 
                className="text-xs text-[#8e68e5] underline cursor-pointer hover:text-purple-700 dark:hover:text-purple-400 font-semibold transition-colors"
                onClick={() => handleInvoiceClick(row)}
            >
                {row.invoiceId}
            </span>
        )},
    ];

    const actions = (row) => (
        <div className="flex justify-end gap-2">
           <Button 
               size="sm" 
               variant="ghost" 
               icon={FileText}
               className="hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 transition-colors"
               onClick={() => handleViewReceipt(row)}
           >
               Receipt
           </Button>
        </div>
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Payments Log</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Track incoming transaction history</p>
                </div>
            </div>

            <Card>
                <div className="flex flex-col lg:flex-row gap-4 mb-6 lg:items-center">
                    <div className="flex-1 w-full lg:max-w-md flex flex-col sm:flex-row gap-2">
                        <Input 
                            containerClassName="flex-1 w-full"
                            placeholder="Search by member or transaction ID..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            icon={Search}
                        />
                        <Button variant="secondary" className="w-full sm:w-auto px-6" onClick={handleRefresh}>Search</Button>
                    </div>
                    <div className="flex gap-2 w-full lg:w-auto">
                        <Button variant="outline" icon={Calendar} className="flex-1 sm:flex-none" onClick={handleDateFilter}>Date Range</Button>
                        <Button variant="outline" icon={Filter} className="flex-1 sm:flex-none" onClick={handleMethodFilter}>Method</Button>
                    </div>
                </div>

                <Table 
                    columns={columns} 
                    data={filteredData}
                    actions={actions}
                    isLoading={loading}
                    emptyMessage="No payments found"
                />
            </Card>
        </div>
    );
};

export default Payments;
