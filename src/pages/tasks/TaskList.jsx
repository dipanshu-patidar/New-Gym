import React, { useState, useEffect } from 'react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/Button';
import Input from '../../components/Input';
import StatusBadge from '../../components/StatusBadge';
import { Plus, Search, Filter, Download } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { fetchTasks } from '../../api/branchAdminApi';

const TaskList = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadTasks = async () => {
            setLoading(true);
            try {
                const data = await fetchTasks();
                setTasks(data);
            } catch (error) {
                console.error("Failed to fetch tasks:", error);
            } finally {
                setLoading(false);
            }
        };
        loadTasks();
    }, []);

    const filteredData = tasks.filter(row => 
        (row.title?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
        (row.assignedTo?.toLowerCase() || '').includes(searchTerm.toLowerCase())
    );

    const columns = [
        { header: 'Task Title', accessor: 'title', render: (row) => <span className="font-medium text-slate-900 dark:text-white">{row.title}</span> },
        { header: 'Assigned To', accessor: 'assignedTo' },
        { header: 'Priority', accessor: 'priority', render: (row) => (
            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                row.priority === 'High' ? 'bg-red-100 text-red-700' : 
                row.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-blue-100 text-blue-700'
            }`}>
                {row.priority}
            </span>
        )},
        { header: 'Status', accessor: 'status', render: (row) => <StatusBadge status={row.status} /> },
        { header: 'Due Date', accessor: 'dueDate' },
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Task Management</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Track and assign operational tasks to your team</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" icon={Download}>Export</Button>
                    <Button onClick={() => navigate('/tasks/assign')} icon={Plus}>Assign New Task</Button>
                </div>
            </div>

            <Card>
                <div className="flex flex-col sm:flex-row gap-4 mb-6 items-center">
                    <div className="flex-1 max-w-md flex gap-2">
                        <Input 
                            containerClassName="flex-1"
                            placeholder="Search tasks or staff..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            icon={Search}
                        />
                        <Button variant="secondary" className="px-4">Search</Button>
                    </div>
                    <Button variant="outline" icon={Filter}>Filters</Button>
                </div>

                <Table 
                    columns={columns} 
                    data={filteredData} 
                    isLoading={loading}
                    emptyMessage="No tasks found"
                />
            </Card>
        </div>
    );
};

export default TaskList;
