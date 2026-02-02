import React, { useState } from 'react';
import { Server, Edit2, Trash2, Plus, Monitor } from 'lucide-react';
import './GeneralSettings.css';
import './TailwindFallback.css';

const HardwareSettings = () => {
    // Mock data
    const [devices, setDevices] = useState([
        { id: 1, name: 'Main Gym Access Controller', type: 'Access Controller', status: 'active', ip: '192.168.1.101' },
        { id: 2, name: 'Biometric Scanner - Entrance', type: 'Biometric', status: 'active', ip: '192.168.1.102' },
        { id: 3, name: 'RFID Reader - Locker Room', type: 'RFID Reader', status: 'offline', ip: '192.168.1.105' },
        { id: 4, name: 'Turnstile A', type: 'Turnstile', status: 'active', ip: '192.168.1.110' },
    ]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState('add');
    const [selectedDevice, setSelectedDevice] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        type: 'Access Controller',
        ip: '',
        status: 'active'
    });

    const handleAddDevice = () => {
        setModalMode('add');
        setFormData({
            name: '',
            type: 'Access Controller',
            ip: '',
            status: 'active'
        });
        setIsModalOpen(true);
    };

    const handleEdit = (device) => {
        setModalMode('edit');
        setSelectedDevice(device);
        setFormData({
            name: device.name,
            type: device.type,
            ip: device.ip,
            status: device.status
        });
        setIsModalOpen(true);
    };

    const handleSaveDevice = (e) => {
        e.preventDefault();

        // Simple validation
        if (!formData.name || !formData.ip) {
            alert('Please fill in all required fields.');
            return;
        }

        // IP validation regex
        const ipRegex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
        if (!ipRegex.test(formData.ip)) {
            alert('Please enter a valid IP address.');
            return;
        }

        if (modalMode === 'edit') {
            setDevices(prev => prev.map(d => d.id === selectedDevice.id ? { ...d, ...formData } : d));
            alert('Device updated successfully!');
        } else {
            const newDevice = {
                ...formData,
                id: devices.length > 0 ? Math.max(...devices.map(d => d.id)) + 1 : 1
            };
            setDevices(prev => [...prev, newDevice]);
            alert('Device added successfully!');
        }
        setIsModalOpen(false);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleRemove = (id) => {
        console.log('Remove device:', id);
        setDevices(prev => prev.filter(d => d.id !== id));
    };

    const getStatusBadge = (status) => {
        return (
            <span className={`superadmindashboard-status-badge status-${status}`}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
            </span>
        );
    };

    return (
        <div className="superadmindashboard-hardware-container p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 animate-slide-up">
                <div>
                    <h1 className="text-xl font-bold text-gray-800">Hardware Settings</h1>
                    <p className="text-sm text-gray-500 mt-1">Manage connected devices and access points</p>
                </div>

                <button
                    onClick={handleAddDevice}
                    className="superadmindashboard-btn superadmindashboard-btn-success shadow-lg"
                >
                    <Plus className="w-4 h-4 mr-2" />
                    Add New Device
                </button>
            </div>

            <div className="saas-table-wrapper overflow-hidden animate-slide-up delay-100">
                <table className="saas-table saas-table-responsive">
                    <thead>
                        <tr>
                            <th>Device Name</th>
                            <th>Type</th>
                            <th>IP Address</th>
                            <th>Status</th>
                            <th className="text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {devices.length > 0 ? (
                            devices.map((device, index) => (
                                <tr key={device.id} style={{ animationDelay: `${index * 50}ms` }} className="animate-slide-up">
                                    <td data-label="Device Name">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${device.status === 'active' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                                                }`}>
                                                <Server size={18} />
                                            </div>
                                            <div className="text-left">
                                                <span className="font-bold text-gray-800 block text-sm">{device.name}</span>
                                                <span className="text-xs text-gray-400">ID: {device.id}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td data-label="Type">
                                        <span className="text-sm font-medium text-gray-600">{device.type}</span>
                                    </td>
                                    <td data-label="IP Address">
                                        <div className="font-mono text-gray-500 text-xs bg-gray-50 px-2 py-1 rounded inline-block border border-gray-200">
                                            {device.ip}
                                        </div>
                                    </td>
                                    <td data-label="Status">{getStatusBadge(device.status)}</td>
                                    <td data-label="Actions">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => handleEdit(device)}
                                                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors border border-transparent hover:border-blue-100"
                                                title="Edit"
                                            >
                                                <Edit2 size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleRemove(device.id)}
                                                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-transparent hover:border-red-100"
                                                title="Remove"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                Redacted (12 lines)
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Add/Edit Device Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 overflow-y-auto" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
                        <span className="hidden sm:inline-block sm:align-middle sm:h-screen">&#8203;</span>
                        <div className="inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full animate-slide-up">
                            <form onSubmit={handleSaveDevice}>
                                <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                                    <div className="sm:flex sm:items-start text-indigo-600 border-b border-gray-100 pb-4 mb-6">
                                        <div className="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-indigo-50 sm:mx-0 sm:h-10 sm:w-10">
                                            <Server size={20} />
                                        </div>
                                        <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                                            <h3 className="text-xl leading-6 font-bold text-gray-900">
                                                {modalMode === 'add' ? 'Add New Device' : 'Edit Device Configuration'}
                                            </h3>
                                            <p className="text-sm text-gray-500 mt-1">
                                                {modalMode === 'add'
                                                    ? 'Configure a new hardware node for the system'
                                                    : `Updating configuration for ${selectedDevice?.name}`}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="superadmindashboard-form-group">
                                            <label className="superadmindashboard-label">Device Name *</label>
                                            <input
                                                type="text"
                                                name="name"
                                                className="superadmindashboard-input"
                                                value={formData.name}
                                                onChange={handleInputChange}
                                                placeholder="e.g. Reception Turnstile"
                                                required
                                            />
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className="superadmindashboard-form-group">
                                                <label className="superadmindashboard-label">Device Type</label>
                                                <select
                                                    name="type"
                                                    className="superadmindashboard-select"
                                                    value={formData.type}
                                                    onChange={handleInputChange}
                                                >
                                                    <option value="Access Controller">Access Controller</option>
                                                    <option value="Biometric">Biometric</option>
                                                    <option value="RFID Reader">RFID Reader</option>
                                                    <option value="Turnstile">Turnstile</option>
                                                    <option value="Camera">Security Camera</option>
                                                </select>
                                            </div>

                                            <div className="superadmindashboard-form-group">
                                                <label className="superadmindashboard-label">IP Address *</label>
                                                <input
                                                    type="text"
                                                    name="ip"
                                                    className="superadmindashboard-input font-mono"
                                                    value={formData.ip}
                                                    onChange={handleInputChange}
                                                    placeholder="192.168.1.1"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="superadmindashboard-form-group">
                                            <label className="superadmindashboard-label">Initial Status</label>
                                            <div className="flex gap-4 mt-2">
                                                <label className="flex items-center gap-2 cursor-pointer">
                                                    <input
                                                        type="radio"
                                                        name="status"
                                                        value="active"
                                                        checked={formData.status === 'active'}
                                                        onChange={handleInputChange}
                                                        className="text-indigo-600 focus:ring-indigo-500"
                                                    />
                                                    <span className="text-sm text-gray-700">Active</span>
                                                </label>
                                                <label className="flex items-center gap-2 cursor-pointer">
                                                    <input
                                                        type="radio"
                                                        name="status"
                                                        value="offline"
                                                        checked={formData.status === 'offline'}
                                                        onChange={handleInputChange}
                                                        className="text-indigo-600 focus:ring-indigo-500"
                                                    />
                                                    <span className="text-sm text-gray-700">Offline</span>
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse rounded-b-2xl">
                                    <button
                                        type="submit"
                                        className="w-full inline-flex justify-center rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-base font-medium shadow-sm px-6 py-2 sm:ml-3 sm:w-auto sm:text-sm transition-all"
                                    >
                                        {modalMode === 'add' ? 'Add Device' : 'Save Changes'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsModalOpen(false)}
                                        className="mt-3 w-full inline-flex justify-center rounded-lg border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm transition-colors"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default HardwareSettings;
