import React, { useState, useEffect } from 'react';
import { Search, FileText, Download, Calendar } from 'lucide-react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/Button';
import { fetchGSTReports, exportTable } from '../../api/branchAdminApi';

import Input from '../../components/Input';

const GSTReports = () => {
    const [reports, setReports] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadGST = async () => {
            setLoading(true);
            try {
                const data = await fetchGSTReports();
                setReports(data || []);
            } catch (error) {
                console.error("Failed to fetch GST reports:", error);
            } finally {
                setLoading(false);
            }
        };
        loadGST();
    }, []);

    const filteredData = reports.filter(row => 
        (row.member?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
        (row.id?.toLowerCase() || '').includes(searchTerm.toLowerCase())
    );

    const totalCollected = filteredData.reduce((acc, curr) => acc + (curr.gst || 0), 0);

    const columns = [
        { header: 'Invoice Date', accessor: 'date' },
        { header: 'Invoice No', accessor: 'id', render: (row) => <span className="font-mono text-xs">{row.id}</span> },
        { header: 'Member', accessor: 'member', render: (row) => <span className="font-medium text-slate-900 dark:text-white">{row.member}</span> },
        { header: 'Taxable Value', accessor: 'taxable', render: (row) => <span>${typeof row.taxable === 'number' ? row.taxable.toFixed(2) : row.taxable}</span> },
        { header: 'GST %', accessor: 'gstRate', render: (row) => <span className="text-xs bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded">{row.gstRate || '18%'}</span> },
        { header: 'GST Amount', accessor: 'gst', render: (row) => <span className="font-bold text-slate-900 dark:text-white">${typeof row.gst === 'number' ? row.gst.toFixed(2) : row.gst}</span> },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">GST Reports</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Tax collection and liability reports</p>
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                    <Button variant="outline" icon={Calendar} className="flex-1 sm:flex-none">This Month</Button>
                    <Button variant="primary" icon={Download} onClick={() => exportTable('gst_report')} className="flex-1 sm:flex-none">Export CSV</Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6 bg-slate-900 text-white dark:bg-slate-950 border-0 shadow-lg relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                        <FileText className="w-16 h-16" />
                    </div>
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Total GST Collected</p>
                    <h3 className="text-3xl font-bold mt-2 font-mono">${totalCollected.toFixed(2)}</h3>
                    <p className="text-green-400 text-xs mt-2 flex items-center gap-1">
                        <span className="bg-green-400/20 px-1 rounded">+12%</span> vs last month
                    </p>
                </Card>
                <Card className="p-6 border-l-4 border-l-blue-500">
                     <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">SGST (9%)</p>
                     <h3 className="text-2xl font-bold mt-2 text-slate-900 dark:text-white font-mono">${(totalCollected / 2).toFixed(2)}</h3>
                </Card>
                <Card className="p-6 border-l-4 border-l-[#8e68e5]">
                     <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">CGST (9%)</p>
                     <h3 className="text-2xl font-bold mt-2 text-slate-900 dark:text-white font-mono">${(totalCollected / 2).toFixed(2)}</h3>
                </Card>
            </div>

            <Card title="Invoice-wise GST Breakdown">
                <div className="flex flex-col sm:flex-row gap-4 mb-6 items-center">
                    <div className="flex-1 max-w-md flex gap-2">
                        <Input 
                            containerClassName="flex-1"
                            placeholder="Search by member or invoice..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            icon={Search}
                        />
                        <Button variant="secondary" className="px-4">Search</Button>
                    </div>
                </div>
                <Table 
                    columns={columns} 
                    data={filteredData}
                    isLoading={loading}
                    emptyMessage="No GST records found"
                />
            </Card>
        </div>
    );
};

export default GSTReports;
