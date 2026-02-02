import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, ClipboardList, User, Calendar, Flag } from 'lucide-react';
import Card from '../../components/Card';
import Input from '../../components/Input';
import Select from '../../components/Select';
import Button from '../../components/Button';
import { fetchStaff, addTask } from '../../api/branchAdminApi';

const AssignTask = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [staff, setStaff] = useState([]);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        assignedTo: '',
        priority: 'Medium',
        dueDate: new Date().toISOString().split('T')[0]
    });

    useEffect(() => {
        const loadStaff = async () => {
            try {
                const data = await fetchStaff();
                setStaff(data.map(s => ({ value: s.name, label: s.name })));
            } catch (error) {
                console.error("Failed to load staff:", error);
            }
        };
        loadStaff();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSelectChange = (name, value) => {
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async () => {
        setLoading(true);
        try {
            await addTask(formData);
            alert("Task assigned successfully!");
            navigate('/tasks/list');
        } catch (error) {
            alert("Failed to assign task");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto space-y-6 pb-12 animate-in fade-in zoom-in duration-300">
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="!p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full">
                    <ArrowLeft className="w-5 h-5" />
                </Button>
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Assign Task</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Create and delegate a new operational task</p>
                </div>
            </div>

            <Card title="Task Details" className="space-y-6">
                <div className="space-y-4">
                    <Input 
                        label="Task Title" 
                        name="title" 
                        placeholder="e.g. Inspect Gym Equipment" 
                        icon={ClipboardList} 
                        value={formData.title} 
                        onChange={handleChange} 
                    />
                    
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Description</label>
                        <textarea 
                            name="description"
                            className="w-full rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm p-3 focus:outline-none focus:ring-1 focus:ring-[#8e68e5] min-h-[100px]"
                            placeholder="Detailed instructions for the staff member..."
                            value={formData.description}
                            onChange={handleChange}
                        ></textarea>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <Select 
                            label="Assign To"
                            placeholder="Select staff member"
                            options={staff}
                            value={formData.assignedTo}
                            onChange={(val) => handleSelectChange('assignedTo', val)}
                            icon={User}
                        />
                        <Select 
                            label="Priority"
                            options={[
                                {value: 'Low', label: 'Low'},
                                {value: 'Medium', label: 'Medium'},
                                {value: 'High', label: 'High'}
                            ]}
                            value={formData.priority}
                            onChange={(val) => handleSelectChange('priority', val)}
                            icon={Flag}
                        />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <Input 
                            label="Due Date" 
                            name="dueDate" 
                            type="date" 
                            icon={Calendar} 
                            value={formData.dueDate} 
                            onChange={handleChange} 
                        />
                    </div>
                </div>
            </Card>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-700">
                <Button variant="ghost" onClick={() => navigate(-1)}>Cancel</Button>
                <Button icon={Save} onClick={handleSubmit} isLoading={loading}>Assign Task</Button>
            </div>
        </div>
    );
};

export default AssignTask;
