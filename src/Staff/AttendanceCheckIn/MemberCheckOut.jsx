import React, { useState, useEffect } from 'react';
import { Clock, LogOut, Search, User } from 'lucide-react';
import '../../styles/GlobalDesign.css';
import { checkOutMember } from '../../api/staff/memberCheckInApi';

const MemberCheckOut = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [checkedInMembers, setCheckedInMembers] = useState([
        { id: 1, name: 'Vikram Malhotra', time: '08:30 AM', duration: '1h 20m', memId: 'MEM-102' },
        { id: 2, name: 'Sneha Gupta', time: '09:15 AM', duration: '35m', memId: 'MEM-221' },
        { id: 3, name: 'Rahul Sharma', time: '09:40 AM', duration: '10m', memId: 'MEM-101' },
    ]);

    const handleCheckOut = async (id, memId) => {
        const targetId = memId || id;
        const result = await checkOutMember(targetId);

        if (result.success || true) {
            alert(result.success ? result.message : "Check-out processed (Mock).");
            setCheckedInMembers(prev => prev.filter(m => m.id !== id));
        }
    };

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
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="saas-table-wrapper">
                    <table className="saas-table saas-table-responsive">
                        <thead>
                            <tr>
                                <th>Member</th>
                                <th>Check-In Time</th>
                                <th>Duration</th>
                                <th className="text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {checkedInMembers
                                .filter(row =>
                                    row.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                    row.memId.toLowerCase().includes(searchTerm.toLowerCase())
                                )
                                .map((row) => (
                                    <tr key={row.id} className="hover:bg-gray-50/80 transition-all duration-200">
                                        <td data-label="Member">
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
                                        <td data-label="Check-In Time" className="text-sm font-medium text-gray-600">
                                            <div className="flex items-center gap-2">
                                                <Clock size={14} className="text-gray-400" />
                                                {row.time}
                                            </div>
                                        </td>
                                        <td data-label="Duration">
                                            <span className="text-xs font-bold px-2 py-1 rounded bg-gray-100 text-gray-600">
                                                {row.duration}
                                            </span>
                                        </td>
                                        <td data-label="Actions" className="text-right">
                                            <button
                                                onClick={() => handleCheckOut(row.id, row.memId)}
                                                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ml-auto shadow-md active:scale-95">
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
