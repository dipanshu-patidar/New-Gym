import React, { useState } from 'react';
import { Search, CreditCard, AlertCircle } from 'lucide-react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { LOCKERS } from './mockData';

const PaidLockers = () => {
  const [searchTerm, setSearchTerm] = useState('');

  // Filter only Paid lockers
  const paidLockers = LOCKERS.filter(l => l.type === 'Paid');

  const filteredData = paidLockers.filter(row => 
    row.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    row.member.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns = [
    { header: 'Locker ID', accessor: 'id', render: (row) => <span className="font-mono font-bold text-slate-700 dark:text-slate-300">{row.id}</span> },
    { header: 'Assigned Member', accessor: 'member', render: (row) => <span className="font-medium">{row.member}</span> },
    { header: 'Billing Status', accessor: 'invoiceId', render: (row) => (
        row.status === 'Assigned' ? (
            row.invoiceId !== '-' ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded border border-green-100">
                   <CreditCard className="w-3 h-3" /> Linked
                </span>
            ) : (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-orange-600 bg-orange-50 px-2 py-1 rounded border border-orange-100">
                   <AlertCircle className="w-3 h-3" /> Not Billed
                </span>
            )
        ) : <span className="text-slate-400">-</span>
    )},
    { header: 'Price', accessor: 'price' },
    { header: 'Period', accessor: 'assignedDate', render: (row) => (
        row.status === 'Assigned' ? <span className="text-sm">{row.assignedDate} to {row.endDate}</span> : <span className="text-slate-400">-</span>
    )},
    { header: 'Status', accessor: 'status', render: (row) => (
        <span className={`text-xs px-2 py-1 rounded-full font-semibold
            ${row.status === 'Available' ? 'bg-green-100 text-green-700' : 
              row.status === 'Assigned' ? 'bg-blue-100 text-blue-700' :
              'bg-orange-100 text-orange-700'
            }`}>
            {row.status}
        </span>
    )},
  ];

  return (
    <div className="space-y-6 animate-in fade-in zoom-in duration-300">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Paid Lockers</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Revenue generating locker assignments</p>
      </div>

      <Card>
        <div className="flex flex-col sm:flex-row gap-4 mb-6 items-center">
             <div className="flex-1 max-w-sm">
                <Input 
                    placeholder="Search paid lockers..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    icon={Search}
                />
             </div>
        </div>

        <Table 
            columns={columns} 
            data={filteredData}
        />
      </Card>
    </div>
  );
};

export default PaidLockers;
