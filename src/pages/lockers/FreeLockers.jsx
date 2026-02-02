import React, { useState } from 'react';
import { Search, History } from 'lucide-react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { LOCKERS } from './mockData';

const FreeLockers = () => {
  const [searchTerm, setSearchTerm] = useState('');

  // Filter only Free lockers
  const freeLockers = LOCKERS.filter(l => l.type === 'Free');

  const filteredData = freeLockers.filter(row => 
    row.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    row.member.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleHistoryLog = () => {
    alert(`Free Locker Usage History\n\nShowing usage logs for all free lockers:\n- Total assignments today: ${freeLockers.filter(l => l.status === 'Assigned').length}\n- Available lockers: ${freeLockers.filter(l => l.status === 'Available').length}\n\nIn production, this would:\n- Show detailed usage history\n- Display assignment/release timestamps\n- Show member usage patterns`);
    console.log("Free Locker History:", freeLockers);
  };

  const columns = [
    { header: 'Locker ID', accessor: 'id', render: (row) => <span className="font-mono font-bold text-slate-700 dark:text-slate-300">{row.id}</span> },
    { header: 'Status', accessor: 'status', render: (row) => (
        <span className={`text-xs px-2 py-1 rounded-full font-semibold
            ${row.status === 'Available' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
            {row.status}
        </span>
    )},
    { header: 'Current User', accessor: 'member', render: (row) => <span className="font-medium">{row.member}</span> },
    { header: 'Time Assigned', accessor: 'assignedDate', render: (row) => (
        row.status === 'Assigned' ? <span className="text-sm">Today, 09:00 AM</span> : <span className="text-slate-400">-</span>
    )},
  ];

  return (
    <div className="space-y-6 animate-in fade-in zoom-in duration-300">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Free Lockers</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Daily use and complimentary lockers</p>
      </div>

      <Card className="shadow-sm">
        <div className="flex flex-col sm:flex-row gap-4 mb-6 items-center">
             <div className="flex-1 max-w-sm">
                <Input 
                    placeholder="Search free lockers..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    icon={Search}
                    className="bg-white dark:bg-slate-900"
                />
             </div>
             <div className="flex gap-2">
                 <Button 
                     variant="outline" 
                     icon={History}
                     onClick={handleHistoryLog}
                     className="shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800"
                     title="View free locker usage history"
                 >
                     History Log
                 </Button>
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

export default FreeLockers;
