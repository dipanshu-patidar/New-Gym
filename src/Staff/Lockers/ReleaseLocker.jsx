import React from 'react';
import { Lock, User, Calendar, LogOut, Search } from 'lucide-react';
import '../../styles/GlobalDesign.css';

const ReleaseLocker = () => {
    // Mock Data
    const occupiedLockers = [
        { id: 1, name: 'Rahul Sharma', locker: 'L-101', assigned: '2025-10-01', expiry: '2025-11-01' },
        { id: 2, name: 'Vikram Malhotra', locker: 'L-105', assigned: '2025-09-15', expiry: '2025-12-15' },
        { id: 3, name: 'Sneha Gupta', locker: 'L-112', assigned: '2025-10-20', expiry: '2025-10-27' },
    ];

    return (
        <div className="p-6 md:p-8 bg-gray-50 min-h-screen font-sans staffdashboard-releaselocker">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-xl font-bold text-gray-900 tracking-tight">Release Locker</h1>
                    <p className="text-sm text-gray-500 mt-1">Manage and release occupied lockers for upcoming members.</p>
                </div>
                <div className="relative w-full md:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search locker or name..."
                        className="saas-input pl-10 h-10 w-full rounded-lg border-gray-200 text-sm focus:ring-2 focus:ring-blue-500"
                    />
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse staffdashboard-releaselocker-table">
                        <thead className="bg-gray-50/50">
                            <tr>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Member</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Locker #</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Assigned</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Expiry</th>
                                <th className="px-6 py-4 border-b border-gray-100"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {occupiedLockers.map((row) => (
                                <tr key={row.id} className="hover:bg-gray-50/80 transition-all duration-200 group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="h-9 w-9 rounded-lg bg-gray-100 text-gray-600 flex items-center justify-center font-bold">
                                                {row.name.charAt(0)}
                                            </div>
                                            <p className="text-sm font-bold text-gray-800 tracking-tight">{row.name}</p>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-sm font-black text-blue-600 bg-blue-50 px-3 py-1 rounded-lg border border-blue-100">
                                            {row.locker}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-xs font-semibold text-gray-500">
                                        {row.assigned}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2 text-xs font-bold text-gray-600">
                                            <Calendar size={14} className="text-gray-400" />
                                            {row.expiry}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ml-auto shadow-md active:scale-95">
                                            <LogOut size={14} />
                                            Release
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ReleaseLocker;
