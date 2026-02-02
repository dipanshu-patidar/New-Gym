import React from 'react';
import { CreditCard, CheckCircle2, Star, ShieldCheck, Zap, ArrowRight } from 'lucide-react';
import '../../styles/GlobalDesign.css';

const MyMembership = () => {
    return (
        <div className="p-6 md:p-8 bg-gray-50 min-h-screen font-sans">
            <div className="max-w-4xl mx-auto space-y-8">
                <div>
                    <h1 className="text-3xl font-black text-gray-900 tracking-tight">My Membership</h1>
                    <p className="text-gray-500 font-medium mt-1">Manage your plan, billing, and membership benefits.</p>
                </div>

                {/* Active Plan Card */}
                <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden border-t-4 border-t-violet-500">
                    <div className="p-8 md:p-10">
                        <div className="flex flex-col md:flex-row justify-between items-start gap-6">
                            <div className="space-y-4">
                                <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-violet-50 text-violet-700 text-xs font-black uppercase tracking-wider border border-violet-100">
                                    Active Plan
                                </div>
                                <h2 className="text-4xl font-black text-gray-900">Silver Monthly</h2>
                                <p className="text-gray-500 font-medium max-w-sm">Access to all gym facilities, group classes, and locker rooms during standard hours.</p>
                            </div>
                            <div className="text-right space-y-2">
                                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Next Billing</p>
                                <p className="text-2xl font-black text-gray-900">Oct 10, 2024</p>
                                <p className="text-violet-600 font-bold text-sm">₹2,499 / month</p>
                            </div>
                        </div>

                        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
                            <BenefitItem icon={CheckCircle2} label="24/7 Gym Access" />
                            <BenefitItem icon={CheckCircle2} label="Locker Facility" />
                            <BenefitItem icon={CheckCircle2} label="2 Group Classes" />
                        </div>

                        <div className="mt-10 flex flex-wrap gap-4">
                            <button className="px-8 py-4 bg-violet-600 text-white rounded-2xl font-black shadow-lg shadow-violet-100 hover:bg-violet-700 transition-all flex items-center gap-2">
                                Upgrade Plan <ArrowRight size={18} />
                            </button>
                            <button className="px-8 py-4 bg-white border border-gray-200 text-gray-700 rounded-2xl font-black hover:bg-gray-50 transition-all">
                                Cancel Membership
                            </button>
                        </div>
                    </div>
                </div>

                {/* History & Billing */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm space-y-6">
                        <h3 className="text-xl font-black text-gray-900 flex items-center gap-2">
                            <Star className="text-yellow-500 fill-yellow-500" size={20} /> Membership Status
                        </h3>
                        <div className="space-y-4 text-sm font-bold">
                            <div className="flex justify-between py-3 border-b border-gray-50 text-gray-500">
                                <span>Member Since</span>
                                <span className="text-gray-900">April 10, 2024</span>
                            </div>
                            <div className="flex justify-between py-3 border-b border-gray-50 text-gray-500">
                                <span>Total Visits</span>
                                <span className="text-gray-900">48 Sessions</span>
                            </div>
                            <div className="flex justify-between py-3 text-gray-500">
                                <span>Payment Status</span>
                                <span className="text-green-600">Up to date</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-900 p-8 rounded-[32px] text-white space-y-6">
                        <h3 className="text-xl font-bold flex items-center gap-2 text-indigo-300">
                            <ShieldCheck size={20} /> Safety & Rules
                        </h3>
                        <ul className="space-y-3 text-sm text-slate-400">
                            <li className="flex items-center gap-2"><Zap size={14} className="text-indigo-400" /> Always carry your workout towel</li>
                            <li className="flex items-center gap-2"><Zap size={14} className="text-indigo-400" /> Use proper gym attire at all times</li>
                            <li className="flex items-center gap-2"><Zap size={14} className="text-indigo-400" /> Respect others and put back weights</li>
                        </ul>
                        <button className="text-indigo-400 text-xs font-bold underline hover:text-white transition-colors">Read Full Terms & Conditions</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const BenefitItem = ({ icon: Icon, label }) => (
    <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl border border-gray-100">
        <Icon size={20} className="text-green-500" />
        <span className="text-sm font-bold text-gray-700">{label}</span>
    </div>
);

export default MyMembership;
