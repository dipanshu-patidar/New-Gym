import React, { useState, useEffect } from 'react';
import {
    ChevronLeft,
    Calendar,
    Target,
    TrendingUp,
    Activity,
    Clock,
    ShieldCheck,
    Mail,
    Phone,
    MapPin,
    Dumbbell,
    CheckCircle2,
    AlertCircle,
    CreditCard
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { getMemberById, getMemberPayments } from '../../api/trainer/trainerApi';

const MemberProfileView = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [activeTab, setActiveTab] = useState('overview');
    const [member, setMember] = useState(null);
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(true);

    const memberId = location.state?.memberId || 1;

    useEffect(() => {
        loadMemberData();
    }, [memberId]);

    const loadMemberData = async () => {
        setLoading(true);
        const data = await getMemberById(memberId);
        const paymentData = await getMemberPayments(memberId);
        setMember(data);
        setPayments(paymentData);
        setLoading(false);
    };

    const tabs = [
        { id: 'overview', label: 'Overview' },
        { id: 'attendance', label: 'Payments & Records' }, // Updated label for read-only requirement
        { id: 'workouts', label: 'Workouts' },
        { id: 'measurements', label: 'Body Stats' }
    ];

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh]">
                <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                <p className="mt-4 text-gray-500 font-medium">Loading profile...</p>
            </div>
        );
    }

    if (!member) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-6">
                <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-4">
                    <AlertCircle size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Member Not Found</h3>
                <p className="text-gray-500 mt-2 max-w-xs">The profile you are looking for might have been removed or the ID is incorrect.</p>
                <button
                    onClick={() => navigate('/trainer/members/assigned')}
                    className="mt-6 px-6 py-2.5 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-all"
                >
                    Back to List
                </button>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
            {/* Navigation & Header */}
            <div className="flex flex-col gap-6">
                <button
                    onClick={() => navigate('/trainer/members/assigned')}
                    className="flex items-center gap-2 text-gray-500 hover:text-blue-600 transition-colors w-fit group"
                >
                    <div className="p-1.5 bg-white border border-gray-200 rounded-lg group-hover:bg-blue-50 group-hover:border-blue-200 transition-all">
                        <ChevronLeft size={18} />
                    </div>
                    <span className="text-sm font-bold">Back to Members</span>
                </button>

                <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8 relative overflow-hidden">
                    {/* Background Accent */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-[100px] -mr-8 -mt-8 opacity-50"></div>

                    <div className="relative">
                        <div className="w-24 h-24 md:w-32 md:h-32 rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white text-4xl font-bold shadow-xl shadow-blue-200">
                            {member.name.charAt(0)}
                        </div>
                        <div className="absolute -bottom-2 -right-2 bg-green-500 border-4 border-white w-8 h-8 rounded-full flex items-center justify-center shadow-sm">
                            <ShieldCheck size={14} className="text-white" />
                        </div>
                    </div>

                    <div className="flex-1 text-center md:text-left">
                        <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-2">
                            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">{member.name}</h1>
                            <span className="inline-flex items-center px-3 py-1 rounded-full bg-green-50 text-green-700 text-xs font-bold border border-green-100 mx-auto md:mx-0">
                                {member.status}
                            </span>
                        </div>
                        <p className="text-gray-500 font-medium mb-4">{member.id} • {member.plan}</p>

                        <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm font-semibold">
                            <div className="flex items-center gap-2 text-gray-600">
                                <Mail size={16} className="text-blue-500" />
                                {member.email}
                            </div>
                            <div className="flex items-center gap-2 text-gray-600">
                                <Phone size={16} className="text-blue-500" />
                                {member.phone}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: 'Attendance', value: `${member.attendance}%`, icon: Activity, color: 'blue' },
                    { label: 'Sessions', value: `${member.sessionsDone}/${member.totalSessions}`, icon: Target, color: 'purple' },
                    { label: 'Next Renewal', value: '15 Oct', icon: Calendar, color: 'orange' },
                    { label: 'Avg Effort', value: 'High', icon: TrendingUp, color: 'green' }
                ].map((stat, i) => (
                    <div key={i} className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                        <div className={`w-10 h-10 rounded-2xl bg-${stat.color}-50 flex items-center justify-center text-${stat.color}-600 mb-3`}>
                            <stat.icon size={20} />
                        </div>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
                        <p className="text-xl font-black text-gray-900 mt-1">{stat.value}</p>
                    </div>
                ))}
            </div>

            {/* Tabbed Content Area */}
            <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden min-h-[400px]">
                {/* Scrollable Tabs */}
                <div className="flex border-b border-gray-100 overflow-x-auto no-scrollbar scroll-smooth">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-8 py-5 text-sm font-bold whitespace-nowrap transition-all relative ${activeTab === tab.id ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'
                                }`}
                        >
                            {tab.label}
                            {activeTab === tab.id && (
                                <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600 rounded-t-full"></div>
                            )}
                        </button>
                    ))}
                </div>

                <div className="p-6 md:p-8">
                    {/* Overview Tab Content */}
                    {activeTab === 'overview' && (
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in duration-300">
                            <div className="lg:col-span-2 space-y-8">
                                <div>
                                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Training Goal</h3>
                                    <div className="bg-blue-50/50 p-6 rounded-3xl border border-blue-100/50">
                                        <p className="text-lg font-bold text-blue-900">{member.goal}</p>
                                        <p className="text-blue-700/70 text-sm mt-1 leading-relaxed">Focusing on compound movements with progressive overload. Current cycle aims for muscle density and neural adaptation.</p>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Recent Sessions</h3>
                                    <div className="space-y-3">
                                        {member.recentWorkouts?.map((workout) => (
                                            <div key={workout.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100 group hover:border-blue-200 transition-colors">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-gray-600">
                                                        <Dumbbell size={18} />
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-gray-800">{workout.name}</p>
                                                        <p className="text-xs text-gray-500 font-medium">{workout.date} • {workout.duration}</p>
                                                    </div>
                                                </div>
                                                <CheckCircle2 size={18} className="text-green-500" />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-8">
                                <div>
                                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Membership Info</h3>
                                    <div className="bg-white rounded-3xl border border-gray-100 p-6 space-y-4">
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm font-bold text-gray-500 inline-flex items-center gap-2">
                                                <Calendar size={14} /> Plan Expiry
                                            </span>
                                            <span className="text-sm font-bold text-gray-900">{member.expiry}</span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm font-bold text-gray-500 inline-flex items-center gap-2">
                                                <MapPin size={14} /> Primary Hub
                                            </span>
                                            <span className="text-sm font-bold text-gray-900">{member.location}</span>
                                        </div>
                                        <div className="flex justify-between items-center pt-4 border-t border-gray-50">
                                            <span className="text-sm font-bold text-gray-500">Auto-Renew</span>
                                            <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-lg text-[10px] font-black uppercase">Enabled</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Attendance / Payments Tab Content */}
                    {activeTab === 'attendance' && (
                        <div className="space-y-8 animate-in fade-in duration-300">
                            <div>
                                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Payment History (Read-only)</h3>
                                <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
                                    <table className="w-full text-left">
                                        <thead className="bg-gray-50/50">
                                            <tr>
                                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Date</th>
                                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Amount</th>
                                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Method</th>
                                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Status</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-50">
                                            {payments.map((p) => (
                                                <tr key={p.id}>
                                                    <td className="px-6 py-4 text-sm font-medium text-gray-700">{p.date}</td>
                                                    <td className="px-6 py-4 text-sm font-bold text-gray-900">₹{p.amount}</td>
                                                    <td className="px-6 py-4 text-sm text-gray-500">{p.method}</td>
                                                    <td className="px-6 py-4">
                                                        <span className="px-2 py-0.5 bg-green-50 text-green-600 rounded-lg text-[10px] font-black uppercase border border-green-100">
                                                            {p.status}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Placeholder for other tabs */}
                    {(activeTab === 'workouts' || activeTab === 'measurements') && (
                        <div className="flex flex-col items-center justify-center py-20 text-center animate-in zoom-in-95 duration-300">
                            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center text-gray-300 mb-4">
                                <Clock size={40} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-800">Section Coming Soon</h3>
                            <p className="text-gray-500 max-w-xs mt-2">I'm currently finalizing the deep-dive {activeTab} analytics for your trainees.</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Read-only Badge Footer */}
            <div className="flex items-center justify-center gap-2 py-4 px-6 bg-gray-100/50 rounded-2xl border border-gray-200 w-fit mx-auto">
                <ShieldCheck size={16} className="text-gray-400" />
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Trainee Profile • Read Only Mode</span>
            </div>
        </div>
    );
};

export default MemberProfileView;
