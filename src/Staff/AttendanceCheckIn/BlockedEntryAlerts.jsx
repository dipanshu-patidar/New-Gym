import React from 'react';
import { AlertTriangle, Clock, ShieldAlert, CheckSquare } from 'lucide-react';
import '../../styles/GlobalDesign.css';

const BlockedEntryAlerts = () => {
    // Mock Data
    const alerts = [
        { id: 1, name: 'Amit Verma', reason: 'Expired', time: '10:15 AM', status: 'Blocked' },
        { id: 2, name: 'Rahul (Guest)', reason: 'Blocked', time: '09:45 AM', status: 'Blocked' },
        { id: 3, name: 'Sneha Gupta', reason: 'Unpaid', time: '08:20 AM', status: 'Blocked' },
    ];

    const getReasonBadge = (reason) => {
        switch (reason) {
            case 'Expired': return <span className="px-3 py-1 rounded-lg text-[11px] font-black bg-red-100 text-red-700 border border-red-200">EXPIRED</span>;
            case 'Blocked': return <span className="px-3 py-1 rounded-lg text-[11px] font-black bg-orange-100 text-orange-700 border border-orange-200">BLOCKED</span>;
            case 'Unpaid': return <span className="px-3 py-1 rounded-lg text-[11px] font-black bg-yellow-100 text-yellow-700 border border-yellow-200">UNPAID DUE</span>;
            default: return null;
        }
    };

    return (
        <div className="p-6 md:p-8 bg-gray-50 min-h-screen font-sans staffdashboard-blockedalerts">
            <div className="mb-8">
                <h1 className="text-xl font-bold text-gray-900 tracking-tight">Blocked Entry Alerts</h1>
                <p className="text-sm text-gray-500 mt-1">Monitor recently rejected entries for manual intervention.</p>
            </div>

            <div className="bg-white rounded-2xl shadow-xl shadow-red-100/50 border border-red-50 overflow-hidden">
                <div className="p-6 bg-red-50/50 border-b border-red-100 flex items-center gap-2">
                    <ShieldAlert size={20} className="text-red-600" />
                    <h3 className="text-sm font-bold text-red-900 uppercase tracking-widest">Active Alerts</h3>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse staffdashboard-blockedalerts-table">
                        <thead className="bg-gray-50/30">
                            <tr>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Member Name</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Reason</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Attempt Time</th>
                                <th className="px-6 py-4 text-right"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {alerts.map((alert) => (
                                <tr key={alert.id} className="hover:bg-red-50/30 transition-all duration-300">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-red-100 text-red-600 rounded-lg">
                                                <AlertTriangle size={18} />
                                            </div>
                                            <span className="text-sm font-black text-gray-800 tracking-tight">{alert.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        {getReasonBadge(alert.reason)}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2 text-[11px] font-bold text-gray-500">
                                            <Clock size={14} className="text-gray-400" />
                                            {alert.time}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="bg-gray-500 hover:bg-gray-600 text-white px-5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ml-auto shadow-sm active:scale-95 group">
                                            <CheckSquare size={14} className="group-hover:scale-110 transition-transform" />
                                            Mark as Seen
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Advice Box */}
            <div className="mt-8 p-6 bg-blue-50 border border-blue-100 rounded-2xl flex gap-4">
                <div className="p-3 bg-blue-100 text-blue-600 rounded-xl h-fit">
                    <ShieldAlert size={20} />
                </div>
                <div>
                    <h4 className="text-sm font-bold text-blue-900 leading-tight">Front Desk Protocol</h4>
                    <p className="text-xs text-blue-700 mt-1 leading-relaxed">
                        For any blocked entries, please cross-verify membership records in the global database or contact the manager for manual overrides if justified.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default BlockedEntryAlerts;
