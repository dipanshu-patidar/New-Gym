import React, { useState, useEffect } from 'react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { Shield, RefreshCw, Cpu, Wifi, Activity, CheckCircle2, AlertCircle } from 'lucide-react';

const HardwareSettings = () => {
    const [devices, setDevices] = useState([
        { id: 'GT-01', name: 'Main Entrance Gate', status: 'Online', ip: '192.168.1.101', lastSync: '2 mins ago', health: 'Good' },
        { id: 'GT-02', name: 'Member Lounge Exit', status: 'Online', ip: '192.168.1.102', lastSync: '5 mins ago', health: 'Good' },
        { id: 'BM-01', name: 'Sauna Biometric Reader', status: 'Warning', ip: '192.168.1.105', lastSync: '12 mins ago', health: 'Re-calibration Needed' },
    ]);
    const [scanning, setScanning] = useState(false);

    const handleScan = () => {
        setScanning(true);
        setTimeout(() => setScanning(false), 2000);
    };

    return (
        <div className="space-y-6 animate-in fade-in zoom-in duration-300">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Hardware Settings</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Manage biometric devices and access control hardware</p>
                </div>
                <Button 
                    icon={scanning ? Activity : RefreshCw} 
                    onClick={handleScan} 
                    isLoading={scanning}
                    fullWidth
                    className="sm:w-auto"
                >
                    {scanning ? "Scanning Network..." : "Scan for Devices"}
                </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2">
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <Cpu className="w-5 h-5 text-[#8e68e5]" />
                        Connected Devices
                    </h3>
                    <div className="space-y-4">
                        {devices.map(device => (
                            <div key={device.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border rounded-xl dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 gap-4">
                                <div className="flex items-center gap-4">
                                    <div className={`p-2 rounded-lg ${device.status === 'Online' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>
                                        <Wifi className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <p className="font-bold text-slate-900 dark:text-white">{device.name}</p>
                                            <span className="text-[10px] bg-slate-200 dark:bg-slate-700 px-1.5 py-0.5 rounded font-mono">{device.id}</span>
                                        </div>
                                        <p className="text-xs text-slate-500 font-mono">{device.ip} • Last seen {device.lastSync}</p>
                                    </div>
                                </div>
                                <div className="text-left sm:text-right w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-200 dark:border-slate-700">
                                    <div className={`flex items-center gap-1 justify-start sm:justify-end text-sm font-semibold ${device.status === 'Online' ? 'text-green-600' : 'text-orange-600'}`}>
                                        {device.status === 'Online' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                                        {device.status}
                                    </div>
                                    <p className="text-[11px] text-slate-500 mt-0.5">{device.health}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>

                <div className="space-y-6">
                    <Card title="Security Protocols">
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium dark:text-slate-300">Wiegand Access</span>
                                <input type="checkbox" className="w-10 h-5 accent-[#8e68e5]" defaultChecked />
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium dark:text-slate-300">Biometric Encryption</span>
                                <input type="checkbox" className="w-10 h-5 accent-[#8e68e5]" defaultChecked />
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium dark:text-slate-300">Offline Cache</span>
                                <input type="checkbox" className="w-10 h-5 accent-[#8e68e5]" />
                            </div>
                        </div>
                    </Card>

                    <Card className="bg-[#8e68e5] text-white">
                        <div className="flex gap-4">
                            <Shield className="w-10 h-10 text-white/50 shrink-0" />
                            <div>
                                <h4 className="font-bold">System Integrity</h4>
                                <p className="text-xs text-white/80 mt-1">All firmware versions are up to date. Last checked today at 09:12 AM.</p>
                                <Button size="sm" variant="outline" className="mt-3 bg-white/10 border-white/20 text-white hover:bg-white/20 fullWidth sm:w-auto">Version History</Button>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default HardwareSettings;
