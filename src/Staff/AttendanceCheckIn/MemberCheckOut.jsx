import React from 'react';
import { Clock, LogOut, Search, User } from 'lucide-react';
import '../../styles/GlobalDesign.css';

const MemberCheckOut = () => {
    // Mock Data
    const checkedInMembers = [
        { id: 1, name: 'Vikram Malhotra', time: '08:30 AM', duration: '1h 20m', memId: 'MEM-102' },
        { id: 2, name: 'Sneha Gupta', time: '09:15 AM', duration: '35m', memId: 'MEM-221' },
        { id: 3, name: 'Rahul Sharma', time: '09:40 AM', duration: '10m', memId: 'MEM-101' },
    ];

    return (
        <div className="p-6 md:p-8 bg-gray-50 min-h-screen font-sans staffdashboard-membercheckout">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-xl font-bold text-gray-900 tracking-tight">Member Check-Out</h1>
                    <p className="text-sm text-gray-500 mt-1">Manage members currently on the gym floor.</p>
                </div>
                <div className="relative w-full md:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Quick filter list..."
                        className="saas-input pl-10 h-10 w-full rounded-lg border-gray-200 text-sm focus:ring-2 focus:ring-indigo-500"
                    />
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse staffdashboard-membercheckout-table">
                        <thead className="bg-blue-50/50">
                            <tr>
                                <th className="px-6 py-4 text-xs font-bold text-blue-800 uppercase tracking-widest border-b border-blue-100">Member</th>
                                <th className="px-6 py-4 text-xs font-bold text-blue-800 uppercase tracking-widest border-b border-blue-100">Check-In Time</th>
                                <th className="px-6 py-4 text-xs font-bold text-blue-800 uppercase tracking-widest border-b border-blue-100">Duration</th>
                                <th className="px-6 py-4 text-right border-b border-blue-100"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {checkedInMembers.map((row) => (
                                <tr key={row.id} className="hover:bg-gray-50/80 transition-all duration-200">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="h-10 w-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                                                {row.name.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-gray-800">{row.name}</p>
                                                <p className="text-[10px] text-gray-400 font-medium uppercase tracking-tighter">{row.memId}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm font-medium text-gray-600">
                                        <div className="flex items-center gap-2">
                                            <Clock size={14} className="text-gray-400" />
                                            {row.time}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-xs font-bold px-2 py-1 rounded bg-gray-100 text-gray-600">
                                            {row.duration}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ml-auto shadow-md active:scale-95">
                                            <LogOut size={14} />
                                            Check-Out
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

export default MemberCheckOut;
