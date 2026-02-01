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

    const handleAddDevice = () => {
        console.log('Open add device modal');
    };

    const handleEdit = (id) => {
        console.log('Edit device:', id);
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

            <div className="superadmindashboard-card overflow-hidden animate-slide-up delay-100">
                <div className="overflow-x-auto">
                    <table className="superadmindashboard-hardware-table">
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
                                        <td>
                                            <div className="flex items-center gap-3">
                                                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${device.status === 'active' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                                                    }`}>
                                                    <Server size={18} />
                                                </div>
                                                <div>
                                                    <span className="font-bold text-gray-800 block text-sm">{device.name}</span>
                                                    <span className="text-xs text-gray-400">ID: {device.id}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <span className="text-sm font-medium text-gray-600">{device.type}</span>
                                        </td>
                                        <td>
                                            <div className="font-mono text-gray-500 text-xs bg-gray-50 px-2 py-1 rounded inline-block border border-gray-200">
                                                {device.ip}
                                            </div>
                                        </td>
                                        <td>{getStatusBadge(device.status)}</td>
                                        <td>
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => handleEdit(device.id)}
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
                                    <td colSpan="5" className="px-6 py-12 text-center">
                                        <div className="text-gray-400 flex flex-col items-center">
                                            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                                                <Monitor className="w-8 h-8 opacity-50" />
                                            </div>
                                            <p className="text-sm font-medium text-gray-500">No hardware devices configured</p>
                                            <button className="mt-4 text-blue-600 hover:text-blue-700 text-sm font-medium">
                                                + Config first device
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default HardwareSettings;
