import React from 'react';
import { CreditCard, Download, FileText, CheckCircle2, AlertCircle, Calendar, Receipt, ExternalLink } from 'lucide-react';
import '../../styles/GlobalDesign.css';

const MemberPayments = () => {
    return (
        <div className="p-6 md:p-8 bg-gray-50 min-h-screen font-sans">
            <div className="max-w-5xl mx-auto space-y-8">
                <div>
                    <h1 className="text-3xl font-black text-gray-900 tracking-tight">Payments & Billing</h1>
                    <p className="text-gray-500 font-medium mt-1">Review your payment history and download invoices.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Summary Sidebar */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm border-l-4 border-l-green-500">
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Account Status</p>
                            <div className="flex items-center gap-2 mt-2">
                                <CheckCircle2 size={20} className="text-green-500" />
                                <span className="text-lg font-black text-gray-900">Paid & Current</span>
                            </div>
                            <p className="text-xs text-gray-500 mt-2 font-medium">Your next billing cycle starts on June 10, 2024.</p>
                        </div>

                        <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm">
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Saved Methods</p>
                            <div className="space-y-3">
                                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100">
                                    <CreditCard size={18} className="text-violet-600" />
                                    <span className="text-xs font-bold text-gray-900">•••• 4242</span>
                                </div>
                                <button className="w-full py-2.5 border-2 border-dashed border-gray-200 text-gray-400 rounded-2xl text-[10px] font-black uppercase tracking-wider hover:border-violet-200 hover:text-violet-600 transition-all">
                                    Add New Method
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* History Table */}
                    <div className="lg:col-span-3">
                        <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden">
                            <div className="p-8 border-b border-gray-50 flex justify-between items-center">
                                <h3 className="text-xl font-black text-gray-900">Payment History</h3>
                                <button className="p-2 text-gray-400 hover:text-violet-600 transition-all">
                                    <FileText size={20} />
                                </button>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-gray-50/50">
                                            <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Invoice</th>
                                            <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Date</th>
                                            <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Amount</th>
                                            <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</th>
                                            <th className="px-8 py-4 text-right"></th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50">
                                        <PaymentRow id="INV-0082" date="May 10, 2024" amount="₹2,499.00" status="Paid" />
                                        <PaymentRow id="INV-0065" date="April 10, 2024" amount="₹2,499.00" status="Paid" />
                                        <PaymentRow id="INV-0042" date="March 10, 2024" amount="₹2,499.00" status="Paid" />
                                        <PaymentRow id="INV-0012" date="Feb 10, 2024" amount="₹2,499.00" status="Paid" />
                                    </tbody>
                                </table>
                            </div>

                            <div className="p-8 text-center bg-gray-50/50">
                                <button className="text-violet-600 font-black text-xs uppercase tracking-widest hover:underline">Download Year End Statement</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const PaymentRow = ({ id, date, amount, status }) => (
    <tr className="hover:bg-gray-50/50 transition-all group">
        <td className="px-8 py-5">
            <div className="flex items-center gap-3">
                <Receipt size={16} className="text-gray-400 group-hover:text-violet-500 transition-colors" />
                <span className="text-sm font-bold text-gray-900">{id}</span>
            </div>
        </td>
        <td className="px-8 py-5">
            <span className="text-sm font-bold text-gray-500">{date}</span>
        </td>
        <td className="px-8 py-5">
            <span className="text-sm font-black text-gray-900">{amount}</span>
        </td>
        <td className="px-8 py-5">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-tighter bg-green-50 text-green-700 border border-green-100">
                {status}
            </span>
        </td>
        <td className="px-8 py-5 text-right">
            <button className="p-2 text-gray-300 hover:text-violet-600 hover:bg-white rounded-xl shadow-sm transition-all">
                <Download size={16} />
            </button>
        </td>
    </tr>
);

export default MemberPayments;
