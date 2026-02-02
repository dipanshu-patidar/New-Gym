import React from 'react';
import { Wallet, History, CreditCard, Plus, ArrowUpRight, ArrowDownLeft, Star } from 'lucide-react';
import '../../styles/GlobalDesign.css';

const MemberWallet = () => {
    return (
        <div className="p-6 md:p-8 bg-gray-50 min-h-screen font-sans">
            <div className="max-w-5xl mx-auto space-y-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-black text-gray-900 tracking-tight">Benefit Wallet</h1>
                        <p className="text-gray-500 font-medium mt-1">Manage your credits, rewards, and transaction history.</p>
                    </div>
                    <button className="px-6 py-3 bg-violet-600 text-white rounded-2xl font-black shadow-lg shadow-violet-100 hover:bg-violet-700 transition-all flex items-center gap-2">
                        <Plus size={18} /> Add Credits
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Balance Card */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-[40px] text-white shadow-2xl relative overflow-hidden">
                            <div className="relative z-10 space-y-8">
                                <div className="flex justify-between items-center">
                                    <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md">
                                        <Wallet size={24} className="text-indigo-300" />
                                    </div>
                                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Available Balance</span>
                                </div>
                                <div>
                                    <h2 className="text-5xl font-black tracking-tight flex items-baseline gap-1">
                                        <span className="text-2xl text-indigo-400 font-bold">₹</span> 1,240
                                    </h2>
                                    <p className="text-slate-400 text-xs font-bold mt-2 flex items-center gap-1">
                                        <Plus size={14} className="text-green-400" /> ₹240 added this month
                                    </p>
                                </div>
                                <div className="flex items-center gap-4 pt-4">
                                    <div className="flex-1 p-3 bg-white/5 rounded-2xl border border-white/10 text-center">
                                        <p className="text-[10px] uppercase font-bold text-slate-500">Loyalty Pts</p>
                                        <p className="text-lg font-black text-indigo-300">450</p>
                                    </div>
                                    <div className="flex-1 p-3 bg-white/5 rounded-2xl border border-white/10 text-center">
                                        <p className="text-[10px] uppercase font-bold text-slate-500">Credits</p>
                                        <p className="text-lg font-black text-indigo-300">12</p>
                                    </div>
                                </div>
                            </div>
                            {/* Abstract background blobs */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl"></div>
                            <div className="absolute bottom-0 left-0 w-24 h-24 bg-violet-500/10 rounded-full blur-2xl"></div>
                        </div>

                        <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
                            <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h3>
                            <div className="space-y-3">
                                <ActionButton icon={CreditCard} label="Saved Cards" />
                                <ActionButton icon={Star} label="Redeem Rewards" />
                                <ActionButton icon={History} label="Statement PDF" />
                            </div>
                        </div>
                    </div>

                    {/* Transaction History */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm p-8 h-full">
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-xl font-black text-gray-900">Recent Transactions</h3>
                                <div className="flex bg-gray-50 p-1 rounded-xl">
                                    <button className="px-4 py-1.5 bg-white text-violet-600 rounded-lg text-xs font-bold shadow-sm">All</button>
                                    <button className="px-4 py-1.5 text-gray-400 text-xs font-bold">Income</button>
                                    <button className="px-4 py-1.5 text-gray-400 text-xs font-bold">Spent</button>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <TransactionItem
                                    title="Add Credits (UPI)"
                                    date="May 12, 11:20 AM"
                                    amount="+₹500.00"
                                    type="income"
                                />
                                <TransactionItem
                                    title="Ice Bath Booking"
                                    date="May 10, 06:15 PM"
                                    amount="-₹150.00"
                                    type="spent"
                                />
                                <TransactionItem
                                    title="Loyalty Reward Credit"
                                    date="May 08, 09:00 AM"
                                    amount="+₹100.00"
                                    type="income"
                                />
                                <TransactionItem
                                    title="Sauna Session"
                                    date="May 05, 07:30 PM"
                                    amount="-₹100.00"
                                    type="spent"
                                />
                                <TransactionItem
                                    title="Add Credits (Card)"
                                    date="May 01, 10:00 AM"
                                    amount="+₹1,000.00"
                                    type="income"
                                />
                            </div>

                            <button className="w-full mt-8 py-4 text-violet-600 font-black text-sm hover:bg-violet-50 rounded-2xl transition-all">
                                View Detailed History
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ActionButton = ({ icon: Icon, label }) => (
    <button className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-violet-50 hover:text-violet-600 rounded-2xl transition-all group">
        <div className="flex items-center gap-3">
            <Icon size={18} />
            <span className="text-sm font-bold">{label}</span>
        </div>
        <ArrowUpRight size={16} className="text-gray-300 group-hover:text-violet-500" />
    </button>
);

const TransactionItem = ({ title, date, amount, type }) => {
    const isIncome = type === 'income';
    return (
        <div className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-2xl transition-all">
            <div className="flex items-center gap-4">
                <div className={`p-2.5 rounded-xl ${isIncome ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                    {isIncome ? <ArrowDownLeft size={18} /> : <ArrowUpRight size={18} />}
                </div>
                <div>
                    <h4 className="font-bold text-gray-900 text-sm">{title}</h4>
                    <p className="text-[11px] text-gray-400 font-bold uppercase tracking-wide">{date}</p>
                </div>
            </div>
            <span className={`text-sm font-black ${isIncome ? 'text-green-600' : 'text-gray-900'}`}>{amount}</span>
        </div>
    );
};

export default MemberWallet;
