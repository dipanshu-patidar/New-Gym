import React, { useState } from 'react';
import { Search, Ban, MapPin, AlertTriangle, RotateCcw } from 'lucide-react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/Button';
import Input from '../../components/Input';

const SUSPENDED_GYMS = [
  { id: 3, name: 'Metro Flex', city: 'Chicago, IL', manager: 'Mike Johnson', phone: '+1 (555) 456-7890', status: 'Suspended', reason: 'Non-payment' },
  { id: 4, name: 'Eastside Iron', city: 'Miami, FL', manager: 'Sarah Connor', phone: '+1 (555) 111-2222', status: 'Suspended', reason: 'Policy Violation' },
];

const SuspendedGyms = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredGyms = SUSPENDED_GYMS.filter(gym => 
    gym.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    gym.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns = [
    { header: 'Branch Name', accessor: 'name', render: (row) => <span className="font-bold text-slate-700 dark:text-slate-200">{row.name}</span> },
    { header: 'Location', accessor: 'city', render: (row) => (
      <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
        <MapPin className="w-3.5 h-3.5" />
        <span>{row.city}</span>
      </div>
    )},
    { header: 'Manager', accessor: 'manager' },
    { header: 'Suspension Reason', accessor: 'reason', render: (row) => (
        <span className="flex items-center gap-1.5 text-red-600 font-medium text-sm">
            <AlertTriangle className="w-3.5 h-3.5" />
            {row.reason}
        </span>
    )},
    { header: 'Status', accessor: 'status', render: (row) => (
      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium uppercase tracking-wide bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400">
        {row.status}
      </span>
    )},
  ];

  const actions = (row) => (
    <div className="flex items-center justify-end gap-2">
      <Button variant="outline" size="sm" icon={RotateCcw} className="text-green-600 border-green-200 hover:bg-green-50">
        Reactivate
      </Button>
    </div>
  );

  return (
    <div className="space-y-6 animate-in fade-in zoom-in duration-300">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-red-100 dark:bg-red-900/20 rounded-lg">
             <Ban className="w-6 h-6 text-red-600 dark:text-red-400" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white tracking-tight">Suspended Gyms</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Branches currently inactive or blocked</p>
        </div>
      </div>

      <Card>
                <div className="flex flex-col sm:flex-row gap-4 mb-6 items-center">
                    <div className="flex-1 max-w-md flex gap-2">
                        <Input 
                            containerClassName="flex-1"
                            placeholder="Search suspended branches..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            icon={Search}
                        />
                        <Button variant="secondary" className="px-4">Search</Button>
                    </div>
                </div>
        
        <Table 
          columns={columns} 
          data={filteredGyms} 
          actions={actions}
        />
      </Card>
    </div>
  );
};

export default SuspendedGyms;
