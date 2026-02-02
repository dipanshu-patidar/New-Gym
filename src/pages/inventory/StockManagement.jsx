import React, { useState } from 'react';
import { Search, RotateCcw, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { PRODUCTS } from './mockData';

const StockManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredData = PRODUCTS.filter(row => 
    row.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns = [
    { header: 'Item Details', accessor: 'name', render: (row) => (
        <div>
            <p className="font-medium text-slate-900 dark:text-white">{row.name}</p>
            <p className="text-xs text-slate-500">Cur: {row.stock} units</p>
        </div>
    )},
    { header: 'Status', accessor: 'status', render: (row) => (
        <span className={`text-xs px-2 py-1 rounded-full font-semibold
            ${row.status === 'In Stock' ? 'bg-slate-100 text-slate-700' : 
              row.status === 'Low Stock' ? 'bg-orange-100 text-orange-700' :
              'bg-red-100 text-red-700'
            }`}>
            {row.status}
        </span>
    )},
    { header: 'Quick Actions', accessor: 'actions', render: () => (
        <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" className="text-green-600 border-green-200 hover:bg-green-50" icon={ArrowUpCircle}>Restock</Button>
             <Button size="sm" variant="outline" className="text-red-600 border-red-200 hover:bg-red-50" icon={ArrowDownCircle}>Adjust</Button>
        </div>
    )}
  ];

  return (
    <div className="space-y-6 animate-in fade-in zoom-in duration-300">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Stock Management</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Adjust inventory levels and perform audits</p>
      </div>

      <Card>
        <div className="flex flex-col sm:flex-row gap-4 mb-6 items-center">
             <div className="flex-1 max-w-sm">
                <Input 
                    placeholder="Search inventory..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    icon={Search}
                />
             </div>
             <div className="flex gap-2">
                 <Button variant="outline" icon={RotateCcw}>Audit Log</Button>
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

export default StockManagement;
