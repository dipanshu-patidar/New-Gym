import React, { useState, useEffect } from 'react';
import { Search, Filter, Download, Eye, Send } from 'lucide-react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { fetchInvoices } from '../../api/branchAdminApi';

const Invoices = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [invoices, setInvoices] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadInvoices = async () => {
            setLoading(true);
            try {
                const data = await fetchInvoices();
                setInvoices(data);
            } catch (error) {
                console.error("Failed to fetch invoices:", error);
            } finally {
                setLoading(false);
            }
        };
        loadInvoices();
    }, []);

    const filteredData = invoices.filter(row => {
        const matchesSearch = (row.member?.toLowerCase() || '').includes(searchTerm.toLowerCase()) || 
                              (row.id?.toLowerCase() || '').includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'All' || row.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const columns = [
        { header: 'Invoice ID', accessor: 'id', render: (row) => <span className="font-mono text-xs font-semibold text-[#8e68e5]">{row.id}</span> },
        { header: 'Member', accessor: 'member', render: (row) => <span className="font-medium text-slate-900 dark:text-white">{row.member}</span> },
        { header: 'Date', accessor: 'date' },
        { header: 'Amount', accessor: 'amount', render: (row) => <span className="font-medium">{typeof row.amount === 'number' ? `$${row.amount.toFixed(2)}` : row.amount}</span> },
        { header: 'Paid', accessor: 'paid', render: (row) => <span className="text-slate-500">{typeof row.paid === 'number' ? `$${row.paid.toFixed(2)}` : row.paid}</span> },
        { header: 'Balance', accessor: 'balance', render: (row) => {
            const amount = typeof row.amount === 'number' ? row.amount : parseFloat(row.amount.replace('$', '')) || 0;
            const paid = typeof row.paid === 'number' ? row.paid : parseFloat(row.paid.replace('$', '')) || 0;
            const balance = amount - paid;
            return <span className={`font-semibold ${balance > 0 ? 'text-red-500' : 'text-green-600'}`}>${balance.toFixed(2)}</span>
        }},
        { header: 'Status', accessor: 'status', render: (row) => (
            <span className={`text-xs px-2 py-1 rounded-full font-semibold
                ${row.status === 'Paid' ? 'bg-green-100 text-green-700 dark:bg-green-900/30' : 
                  row.status === 'Partially Paid' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30' :
                  'bg-red-100 text-red-700 dark:bg-red-900/30'
                }`}>
                {row.status}
            </span>
        )},
    ];

    const handleViewInvoice = (invoice) => {
        alert(`Viewing invoice ${invoice.id} for ${invoice.member}`);
        console.log("View Invoice:", invoice);
    };

    const handleDownloadInvoice = (invoice) => {
        alert(`Downloading invoice ${invoice.id} as PDF...`);
        console.log("Download Invoice:", invoice);
        // In production, this would trigger a PDF download
    };

    const handleSendInvoice = (invoice) => {
        alert(`Sending invoice ${invoice.id} to ${invoice.member} via email...`);
        console.log("Send Invoice:", invoice);
        // In production, this would send an email
    };

    const actions = (row) => (
        <div className="flex justify-end gap-2">
           <Button 
               size="sm" 
               variant="ghost" 
               icon={Eye} 
               className="!p-2 text-slate-500 hover:text-[#8e68e5] hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors" 
               onClick={() => handleViewInvoice(row)}
               title="View Invoice"
           />
           <Button 
               size="sm" 
               variant="ghost" 
               icon={Download} 
               className="!p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors" 
               onClick={() => handleDownloadInvoice(row)}
               title="Download PDF"
           />
           <Button 
               size="sm" 
               variant="ghost" 
               icon={Send} 
               className="!p-2 text-slate-500 hover:text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 transition-colors" 
               onClick={() => handleSendInvoice(row)}
               title="Send via Email"
           />
        </div>
    );

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Invoices</h1>
                <p className="text-slate-500 dark:text-slate-400 mt-1">Manage billing and invoice history</p>
            </div>

            <Card className="shadow-sm">
                <div className="flex flex-col lg:flex-row gap-4 mb-6 lg:items-center">
                    <div className="flex-1 w-full lg:max-w-md flex flex-col sm:flex-row gap-2">
                        <Input 
                            containerClassName="flex-1 w-full"
                            placeholder="Search by member name or invoice ID..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            icon={Search}
                            className="bg-white"
                        />
                        <Button variant="secondary" className="w-full sm:w-auto px-6 shadow-sm">
                            Search
                        </Button>
                    </div>
                    <div className="flex flex-wrap gap-2 w-full lg:w-auto">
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
                        <Button 
                            variant={statusFilter === 'Paid' ? 'primary' : 'outline'} 
                            onClick={() => setStatusFilter('Paid')}
                            className="flex-1 sm:flex-none shadow-sm text-xs px-3"
                        >
                            Paid
                        </Button>
                    </div>
                </div>

                <Table 
                    columns={columns} 
                    data={filteredData}
                    actions={actions}
                    isLoading={loading}
                    emptyMessage="No invoices found"
                />
            </Card>
        </div>
    );
};

export default Invoices;
