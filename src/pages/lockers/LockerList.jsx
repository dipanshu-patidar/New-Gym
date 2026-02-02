import React, { useState, useEffect } from 'react';
import { Search, Filter, Lock, Settings } from 'lucide-react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { fetchLockers, releaseLocker } from '../../api/branchAdminApi';

const LockerList = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('All');
    const [lockers, setLockers] = useState([]);
    const [loading, setLoading] = useState(true);

    const loadLockers = async () => {
        setLoading(true);
        try {
            const data = await fetchLockers();
            setLockers(data);
        } catch (error) {
            console.error("Failed to fetch lockers:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadLockers();
    }, []);

    const handleRelease = async (id) => {
        if (window.confirm("Are you sure you want to release this locker?")) {
            try {
                await releaseLocker(id);
                loadLockers();
            } catch (error) {
                alert("Failed to release locker");
            }
        }
    };

    const filteredData = lockers.filter(row => {
        const matchesSearch = (row.id?.toLowerCase() || '').includes(searchTerm.toLowerCase()) || 
                              (row.member?.toLowerCase() || '').includes(searchTerm.toLowerCase());
        const matchesType = filterType === 'All' || row.type === filterType;
        return matchesSearch && matchesType;
    });

    const columns = [
        { header: 'Locker ID', accessor: 'id', render: (row) => (
            <div className="flex items-center gap-2 font-mono font-medium text-slate-700 dark:text-slate-300">
                <Lock className="w-4 h-4 text-slate-400" />
                {row.id}
            </div>
        )},
        { header: 'Type', accessor: 'type', render: (row) => (
            <span className={`text-xs px-2 py-1 rounded font-medium border
                ${row.type === 'Paid' 
                    ? 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-900/30' 
                    : 'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800'
                }`}>
                {row.type}
            </span>
        )},
        { header: 'Status', accessor: 'status', render: (row) => (
            <span className={`text-xs px-2 py-1 rounded-full font-semibold
                ${row.status === 'Available' ? 'bg-green-100 text-green-700 dark:bg-green-900/30' : 
                  row.status === 'Assigned' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30' :
                  'bg-orange-100 text-orange-700 dark:bg-orange-900/30'
                }`}>
                {row.status}
            </span>
        )},
        { header: 'Assigned To', accessor: 'member', render: (row) => (
            <span className={!row.member || row.member === '-' ? 'text-slate-400' : 'font-medium text-slate-900 dark:text-white'}>
                {row.member || '-'}
            </span>
        )},
        { header: 'Assigned Date', accessor: 'assignedDate', render: (row) => <span className="text-sm text-slate-500">{row.assignedDate || '-'}</span> },
    ];

    const handleAssign = (locker) => {
        alert(`Opening assignment form for Locker ${locker.id}\n\nIn production, this would:\n- Open a modal to select a member\n- Assign the locker to the selected member\n- Update the locker status`);
        console.log("Assign locker:", locker);
        // In production: navigate to assignment page or open modal
        // window.location.href = `/lockers/assign/${locker.id}`;
    };

    const handleFix = (locker) => {
        if (window.confirm(`Mark Locker ${locker.id} as fixed and available?`)) {
            alert(`Locker ${locker.id} has been marked as available`);
            console.log("Fix locker:", locker);
            loadLockers();
        }
    };

    const actions = (row) => (
        <div className="flex justify-end gap-2">
           {row.status === 'Available' && (
               <Button 
                   size="sm" 
                   variant="outline" 
                   className="text-blue-600 border-blue-200 hover:bg-blue-50 dark:hover:bg-blue-900/20 shadow-sm"
                   onClick={() => handleAssign(row)}
                   title={`Assign locker ${row.id}`}
               >
                   Assign
               </Button>
           )}
           {row.status === 'Assigned' && (
               <Button 
                   size="sm" 
                   variant="ghost" 
                   className="text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20" 
                   onClick={() => handleRelease(row.id)}
                   title={`Release locker ${row.id}`}
               >
                   Release
               </Button>
           )}
           {row.status === 'Maintenance' && (
               <Button 
                   size="sm" 
                   variant="ghost" 
                   icon={Settings}
                   className="text-orange-600 hover:bg-orange-50 dark:hover:bg-orange-900/20"
                   onClick={() => handleFix(row)}
                   title={`Mark locker ${row.id} as fixed`}
               >
                   Fix
               </Button>
           )}
        </div>
    );

    return (
        <div className="space-y-6 animate-in fade-in zoom-in duration-300">
            <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Locker List</h1>
                <p className="text-slate-500 dark:text-slate-400 mt-1">Manage all facility lockers and assignments</p>
            </div>

            <Card>
                <div className="flex flex-col sm:flex-row gap-4 mb-6 items-center">
                    <div className="flex-1 max-w-md flex gap-2">
                        <Input 
                            containerClassName="flex-1"
                            placeholder="Search locker or member..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            icon={Search}
                        />
                        <Button variant="secondary" className="px-4">Search</Button>
                    </div>
                    <div className="flex gap-2">
                        <Button variant={filterType === 'All' ? 'primary' : 'outline'} onClick={() => setFilterType('All')}>All</Button>
                        <Button variant={filterType === 'Paid' ? 'primary' : 'outline'} onClick={() => setFilterType('Paid')}>Paid</Button>
                        <Button variant={filterType === 'Free' ? 'primary' : 'outline'} onClick={() => setFilterType('Free')}>Free</Button>
                    </div>
                </div>

                <Table 
                    columns={columns} 
                    data={filteredData}
                    actions={actions}
                    isLoading={loading}
                    emptyMessage="No lockers found"
                />
            </Card>
        </div>
    );
};

export default LockerList;
