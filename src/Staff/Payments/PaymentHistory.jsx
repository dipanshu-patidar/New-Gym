import React, { useState } from 'react';
import { Search, Download, Filter, FileText, CreditCard, Calendar, ArrowUpRight } from 'lucide-react';
import '../../styles/GlobalDesign.css';

const PaymentHistory = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');

    // Mock Data
    const payments = [
        { id: 'PAY-8821', member: 'Rahul Sharma', plan: 'Gold Monthly', amount: '₹2,500', mode: 'UPI', date: '2025-10-31 10:20 AM', status: 'Completed' },
        { id: 'PAY-8820', member: 'Sneha Gupta', plan: 'Silver Quarterly', amount: '₹6,000', mode: 'Card', date: '2025-10-31 09:45 AM', status: 'Completed' },
        { id: 'PAY-8819', member: 'Vikram Malhotra', plan: 'Platinum Annual', amount: '₹22,000', mode: 'UPI', date: '2025-10-30 05:15 PM', status: 'Completed' },
        { id: 'PAY-8818', member: 'Amit Verma', plan: 'Gold Monthly', amount: '₹2,500', mode: 'Cash', date: '2025-10-30 11:30 AM', status: 'Pending' },
        { id: 'PAY-8817', member: 'Priya Singh', plan: 'Gold Monthly', amount: '₹2,500', mode: 'Card', date: '2025-10-29 02:40 PM', status: 'Completed' },
    ];

    return (
        <div className="p-6 md:p-8 bg-gray-50 min-h-screen font-sans staffdashboard-paymenthistory">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-xl font-bold text-gray-900 tracking-tight">Payment History</h1>
                    <p className="text-sm text-gray-500 mt-1">View and manage all recently collected membership payments.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="h-10 px-4 bg-white border border-gray-200 rounded-lg text-sm font-bold text-gray-700 flex items-center gap-2 hover:bg-gray-50 transition-all shadow-sm">
                        <Download size={16} className="text-blue-500" />
                        Export PDF
                    </button>
                    <button className="h-10 px-4 bg-blue-500 text-white rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-blue-600 transition-all shadow-md">
                        <FileText size={16} />
                        Export CSV
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                {/* Filters Section */}
                <div className="p-6 border-b border-gray-50 flex flex-col lg:flex-row gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search by Payment ID or Member Name..."
                            className="saas-input pl-10 h-11 w-full rounded-xl border-gray-200 text-sm focus:ring-2 focus:ring-blue-500"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                        <div className="relative">
                            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                            <select className="saas-select pl-10 h-11 px-6 rounded-xl border-gray-200 text-xs font-bold bg-white focus:ring-2 focus:ring-blue-500 appearance-none">
                                <option>Last 30 Days</option>
                                <option>Last 7 Days</option>
                                <option>Today</option>
                                <option>Custom Range</option>
                            </select>
                        </div>
                        <div className="relative">
                            <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                            <select className="saas-select pl-10 h-11 px-6 rounded-xl border-gray-200 text-xs font-bold bg-white focus:ring-2 focus:ring-blue-500 appearance-none">
                                <option>All Modes</option>
                                <option>UPI</option>
                                <option>Card</option>
                                <option>Cash</option>
                            </select>
                        </div>
                        <div className="relative">
                            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                            <select
                                className="saas-select pl-10 h-11 px-6 rounded-xl border-gray-200 text-xs font-bold bg-white focus:ring-2 focus:ring-blue-500 appearance-none"
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                            >
                                <option value="All">All Status</option>
                                <option value="Completed">Completed</option>
                                <option value="Pending">Pending</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse staffdashboard-paymenthistory-table">
                        <thead className="bg-gray-50/50">
                            <tr>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Trans ID</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Member</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100 text-center">Amount</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100 text-center">Mode</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Date/Time</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100 text-center">Status</th>
                                <th className="px-6 py-4 border-b border-gray-100 text-right"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {payments
                                .filter(p => statusFilter === 'All' || p.status === statusFilter)
                                .map((p) => (
                                    <tr key={p.id} className="hover:bg-gray-50 transition-all duration-200 group">
                                        <td className="px-6 py-4 text-xs font-bold text-blue-600">{p.id}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col">
                                                <span className="text-sm font-bold text-gray-800 tracking-tight">{p.member}</span>
                                                <span className="text-[10px] text-gray-400 font-medium uppercase">{p.plan}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className="text-sm font-black text-gray-900">{p.amount}</span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className="text-[10px] font-black px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 uppercase">
                                                {p.mode}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="text-xs font-semibold text-gray-500">{p.date}</span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${p.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                                                }`}>
                                                {p.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="p-2 hover:bg-white hover:shadow-md rounded-lg transition-all">
                                                <ArrowUpRight size={16} className="text-gray-400 group-hover:text-blue-500" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="mt-8 flex items-center justify-between text-xs text-gray-500 font-medium px-2">
                <p>Showing 5 of 1,248 transactions</p>
                <div className="flex gap-2">
                    <button className="px-3 py-1 border border-gray-200 rounded hover:bg-white">Prev</button>
                    <button className="px-3 py-1 border border-indigo-600 bg-indigo-600 text-white rounded">1</button>
                    <button className="px-3 py-1 border border-gray-200 rounded hover:bg-white">Next</button>
                </div>
            </div>
        </div>
    );
};

export default PaymentHistory;
