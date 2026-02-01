import React, { useState } from 'react';
import { Search, Eye, Filter, MoreVertical, User, Phone, CreditCard } from 'lucide-react';
import '../../styles/GlobalDesign.css';

const MemberLookup = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [results, setResults] = useState([
        { id: 'MEM-101', name: 'Rahul Sharma', phone: '9876543210', plan: 'Gold Monthly', status: 'Active' },
        { id: 'MEM-102', name: 'Vikram Malhotra', phone: '9876543211', plan: 'Platinum Annual', status: 'Active' },
        { id: 'MEM-103', name: 'Amit Verma', phone: '9876543212', plan: 'Silver Monthly', status: 'Expired' },
        { id: 'MEM-104', name: 'Sneha Gupta', phone: '9876543213', plan: 'Gold Monthly', status: 'Inactive' },
    ]);

    const getStatusBadge = (status) => {
        switch (status) {
            case 'Active': return <span className="px-2.5 py-1 rounded-full text-[10px] font-black bg-green-100 text-green-700 border border-green-200">ACTIVE</span>;
            case 'Inactive': return <span className="px-2.5 py-1 rounded-full text-[10px] font-black bg-gray-100 text-gray-600 border border-gray-200">INACTIVE</span>;
            case 'Expired': return <span className="px-2.5 py-1 rounded-full text-[10px] font-black bg-red-100 text-red-700 border border-red-200">EXPIRED</span>;
            default: return null;
        }
    };

    return (
        <div className="p-6 md:p-8 bg-gray-50 min-h-screen font-sans staffdashboard-memberlookup">
            <div className="mb-8">
                <h1 className="text-xl font-bold text-gray-900 tracking-tight">Member Lookup</h1>
                <p className="text-sm text-gray-500 mt-1">Quickly search and find member profiles for front-desk assistance.</p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
                <div className="p-6 border-b border-gray-50 bg-white/50">
                    <div className="relative w-full">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search by Name, Membership ID, or Phone number..."
                            className="saas-input pl-12 h-12 w-full rounded-xl border-gray-200 focus:ring-2 focus:ring-indigo-500 text-sm transition-all shadow-sm"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse staffdashboard-memberlookup-table">
                        <thead className="bg-gray-50/50">
                            <tr>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Member details</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Plan info</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Status</th>
                                <th className="px-6 py-4 text-right"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {results.map((member) => (
                                <tr key={member.id} className="hover:bg-gray-50 transition-all duration-200 group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-sm">
                                                {member.name.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-gray-800 tracking-tight">{member.name}</p>
                                                <div className="flex items-center gap-3 mt-0.5">
                                                    <span className="text-[11px] text-gray-400 font-medium flex items-center gap-1">
                                                        <CreditCard size={10} /> {member.id}
                                                    </span>
                                                    <span className="text-[11px] text-gray-400 font-medium flex items-center gap-1">
                                                        <Phone size={10} /> {member.phone}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-xs font-bold text-gray-600 px-2 py-1 bg-gray-100 rounded-lg">
                                            {member.plan}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        {getStatusBadge(member.status)}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ml-auto shadow-sm active:scale-95">
                                            <Eye size={14} />
                                            View Profile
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

export default MemberLookup;
