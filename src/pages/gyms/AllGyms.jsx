import React, { useState } from 'react';
import { Plus, Search, Filter, Edit, Trash2, MapPin, Phone } from 'lucide-react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { useNavigate } from 'react-router-dom';

const MOCK_GYMS = [
  { id: 1, name: 'Downtown Fitness', city: 'New York, NY', manager: 'John Doe', phone: '+1 (555) 123-4567', status: 'Active' },
  { id: 2, name: 'Westside Gym', city: 'Los Angeles, CA', manager: 'Jane Smith', phone: '+1 (555) 987-6543', status: 'Active' },
  { id: 3, name: 'Metro Flex', city: 'Chicago, IL', manager: 'Mike Johnson', phone: '+1 (555) 456-7890', status: 'Inactive' },
];

const AllGyms = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredGyms = MOCK_GYMS.filter(gym => 
    gym.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    gym.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns = [
    { header: 'Branch Name', accessor: 'name', render: (row) => <span className="font-medium text-slate-700 dark:text-slate-200">{row.name}</span> },
    { header: 'Location', accessor: 'city', render: (row) => (
      <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
        <MapPin className="w-3.5 h-3.5" />
        <span>{row.city}</span>
      </div>
    )},
    { header: 'Manager', accessor: 'manager' },
    { header: 'Phone', accessor: 'phone', render: (row) => (
       <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
        <Phone className="w-3.5 h-3.5" />
        <span>{row.phone}</span>
      </div>
    )},
    { header: 'Status', accessor: 'status', render: (row) => (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium uppercase tracking-wide 
        ${row.status === 'Active' 
          ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400' 
          : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
        }`}>
        {row.status}
      </span>
    )},
  ];

  const actions = (row) => (
    <div className="flex items-center justify-end gap-2">
      <Button variant="ghost" size="sm" className="!p-1 text-slate-400 hover:text-[#8e68e5] dark:text-slate-500 dark:hover:text-[#8e68e5]">
        <Edit className="w-4 h-4" />
      </Button>
      <Button variant="ghost" size="sm" className="!p-1 text-slate-400 hover:text-red-600 dark:text-slate-500 dark:hover:text-red-400">
        <Trash2 className="w-4 h-4" />
      </Button>
    </div>
  );

  return (
    <div className="space-y-6 animate-in fade-in zoom-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white tracking-tight">Gym Locations</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Manage all gym branches</p>
        </div>
        <Button onClick={() => navigate('/gyms/add')} icon={Plus}>Add New Branch</Button>
      </div>

      <Card>
        <div className="flex flex-col sm:flex-row gap-4 mb-6 justify-between items-center bg-slate-50/50 dark:bg-neutral-900/50 p-4 rounded-lg border border-slate-100 dark:border-neutral-700">
          <Input 
            placeholder="Search branches..." 
            icon={Search} 
            className="sm:w-80 bg-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Button variant="outline" icon={Filter} className="bg-white">Filters</Button>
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

export default AllGyms;
