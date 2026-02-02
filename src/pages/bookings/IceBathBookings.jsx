import React, { useState, useEffect, useCallback } from 'react';
import { Search, Filter, Calendar, Snowflake } from 'lucide-react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { fetchIceBathBookings, cancelBooking } from '../../api/branchAdminApi';

const IceBathBookings = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    const loadBookings = useCallback(async () => {
        setLoading(true);
        try {
            const data = await fetchIceBathBookings();
            setBookings(data);
        } catch (error) {
            console.error("Failed to fetch ice bath bookings:", error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadBookings();
    }, [loadBookings]);

    const handleCancel = async (id) => {
        if (!window.confirm("Are you sure you want to cancel this booking?")) return;
        try {
            const response = await cancelBooking(id);
            if (response.success) {
                alert("Booking cancelled successfully");
                loadBookings();
            }
        } catch (error) {
            alert("Failed to cancel booking");
        }
    };

    const handleView = (row) => {
        alert(`Viewing details for ${row.member}'s booking on ${row.date}`);
    };

    const handleRefresh = () => {
        loadBookings();
    };

    const handleFilter = () => {
        alert("Filter options: All, Booked, Completed, Cancelled");
    };

    const filteredData = bookings.filter(row => 
        (row.member?.toLowerCase() || '').includes(searchTerm.toLowerCase())
    );

    const columns = [
        { header: 'Member', accessor: 'member', render: (row) => <span className="font-medium text-slate-900 dark:text-white">{row.member}</span> },
        { header: 'Date', accessor: 'date' },
        { header: 'Time Slot', accessor: 'time', render: (row) => <span className="text-slate-600 dark:text-slate-300">{row.time} ({row.duration})</span> },
        { header: 'Credits', accessor: 'credits', render: (row) => <span className="font-medium text-slate-700 dark:text-slate-300">{row.credits}</span> },
        { header: 'Status', accessor: 'status', render: (row) => (
            <span className={`text-[10px] px-2 py-1 rounded-full font-bold uppercase tracking-widest
                ${row.status === 'Booked' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30' : 
                  row.status === 'Completed' ? 'bg-green-100 text-green-700 dark:bg-green-900/30' :
                  row.status === 'Cancelled' ? 'bg-red-100 text-red-700 dark:bg-red-900/30' :
                  'bg-slate-100 text-slate-600 dark:bg-slate-800'
                }`}>
                {row.status}
            </span>
        )},
    ];

    const actions = (row) => (
        <div className="flex justify-end gap-2">
           {row.status === 'Booked' && (
               <Button size="sm" variant="outline" className="text-red-600 border-red-200" onClick={() => handleCancel(row.id)}>
                   Cancel
               </Button>
           )}
           <Button size="sm" variant="ghost" onClick={() => handleView(row)}>View</Button>
        </div>
    );

    return (
        <div className="space-y-6 animate-in fade-in zoom-in duration-300">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-cyan-100 dark:bg-cyan-900/20 rounded-lg">
                        <Snowflake className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Ice Bath Bookings</h1>
                        <p className="text-slate-500 dark:text-slate-400 mt-1">Manage ice bath sessions and schedules</p>
                    </div>
                </div>
            </div>

            <Card>
                <div className="flex flex-col lg:flex-row gap-4 mb-6 lg:items-center">
                    <div className="flex-1 w-full lg:max-w-md flex flex-col sm:flex-row gap-2">
                        <Input 
                            containerClassName="flex-1 w-full"
                            placeholder="Search by member name..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            icon={Search}
                        />
                        <Button variant="secondary" className="w-full sm:w-auto px-6" onClick={handleRefresh}>Search</Button>
                    </div>
                    <div className="flex gap-2 w-full lg:w-auto">
                        <Button variant="outline" icon={Calendar} className="flex-1 sm:flex-none" onClick={handleRefresh}>Today</Button>
                        <Button variant="outline" icon={Filter} className="flex-1 sm:flex-none" onClick={handleFilter}>Status</Button>
                    </div>
                </div>

                <Table 
                    columns={columns} 
                    data={filteredData}
                    actions={actions}
                    isLoading={loading}
                    emptyMessage="No ice bath bookings found"
                />
            </Card>
        </div>
    );
};

export default IceBathBookings;
