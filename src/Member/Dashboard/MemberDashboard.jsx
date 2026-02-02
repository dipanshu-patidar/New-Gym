import React from 'react';
import { Activity, Calendar, CreditCard, Star, TrendingUp, Zap } from 'lucide-react';
import '../../styles/GlobalDesign.css';

const MemberDashboard = () => {
    return (
        <div className="p-6 md:p-8 bg-gray-50 min-h-screen font-sans">
            <div className="max-w-6xl mx-auto space-y-8">
                {/* Welcome Section */}
                <div>
                    <h1 className="text-3xl font-black text-gray-900 tracking-tight">Welcome back, Vikram! 👋</h1>
                    <p className="text-gray-500 font-medium mt-1">Here's what's happening with your fitness journey.</p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard
                        title="Workouts"
                        value="12"
                        target="15"
                        unit="this month"
                        icon={Activity}
                        color="violet"
                    />
                    <StatCard
                        title="Attendance"
                        value="85%"
                        trend="+5%"
                        unit="consistency"
                        icon={TrendingUp}
                        color="green"
                    />
                    <StatCard
                        title="Membership"
                        value="14"
                        unit="days left"
                        icon={Zap}
                        color="orange"
                    />
                    <StatCard
                        title="Rewards"
                        value="450"
                        unit="pts earned"
                        icon={Star}
                        color="fuchsia"
                    />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Upcoming Sessions */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-xl font-black text-gray-900">Upcoming Sessions</h3>
                                <button className="text-violet-600 font-bold text-sm">View Calendar</button>
                            </div>
                            <div className="space-y-4">
                                <SessionItem
                                    name="Power Yoga Flow"
                                    time="Today, 06:30 PM"
                                    trainer="Sarah Jenkins"
                                    type="Yoga"
                                />
                                <SessionItem
                                    name="HIIT Intensity"
                                    time="Tomorrow, 08:00 AM"
                                    trainer="Mike Ross"
                                    type="HIIT"
                                />
                                <SessionItem
                                    name="Muscle Building"
                                    time="Wed, 07:00 PM"
                                    trainer="John Doe"
                                    type="Strength"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Quick Access */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="bg-gradient-to-br from-violet-600 to-indigo-700 p-8 rounded-[32px] text-white shadow-xl shadow-violet-100">
                            <h3 className="text-xl font-bold mb-4">Quick Check-In</h3>
                            <p className="text-violet-100 text-sm mb-6">Scan your QR code at the reception to enter the gym.</p>
                            <button className="w-full py-4 bg-white text-violet-600 rounded-2xl font-black shadow-lg hover:scale-[1.02] transition-all">
                                Generate QR Code
                            </button>
                        </div>

                        <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
                            <h3 className="text-lg font-bold text-gray-900 mb-4">Membership Plan</h3>
                            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
                                <div className="p-3 bg-violet-100 text-violet-600 rounded-xl">
                                    <CreditCard size={24} />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-gray-900">Silver Monthly</p>
                                    <p className="text-xs text-gray-500 font-medium">Expires on Oct 10, 2024</p>
                                </div>
                            </div>
                            <button className="w-full mt-4 py-3 border-2 border-dashed border-gray-200 text-gray-400 rounded-2xl text-sm font-bold hover:border-violet-200 hover:text-violet-600 transition-all">
                                Renew or Upgrade
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ title, value, unit, icon: Icon, color, target, trend }) => {
    const colorClasses = {
        violet: 'bg-violet-100 text-violet-600',
        green: 'bg-green-100 text-green-600',
        orange: 'bg-orange-100 text-orange-600',
        fuchsia: 'bg-fuchsia-100 text-fuchsia-600'
    };

    return (
        <div className="bg-white p-6 rounded-[28px] border border-gray-100 shadow-sm hover:translate-y-[-4px] transition-all">
            <div className="flex items-start justify-between">
                <div className={`p-3 rounded-2xl ${colorClasses[color] || colorClasses.violet}`}>
                    <Icon size={24} />
                </div>
                {trend && <span className="text-xs font-bold text-green-500 bg-green-50 px-2 py-1 rounded-lg">{trend}</span>}
            </div>
            <div className="mt-4">
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest leading-none">{title}</h3>
                <div className="flex items-baseline gap-2 mt-2">
                    <span className="text-3xl font-black text-gray-900">{value}</span>
                    <span className="text-sm font-bold text-gray-500 lowercase">{unit}</span>
                </div>
                {target && (
                    <div className="mt-3 w-full h-1.5 bg-gray-50 rounded-full overflow-hidden">
                        <div className="h-full bg-violet-500 rounded-full" style={{ width: `${(parseInt(value) / parseInt(target)) * 100}%` }}></div>
                    </div>
                )}
            </div>
        </div>
    );
};

const SessionItem = ({ name, time, trainer, type }) => {
    return (
        <div className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-2xl transition-all border border-transparent hover:border-gray-100 group">
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-violet-50 flex items-center justify-center text-violet-600 font-bold group-hover:bg-violet-600 group-hover:text-white transition-all">
                    {type.charAt(0)}
                </div>
                <div>
                    <h4 className="font-bold text-gray-900">{name}</h4>
                    <p className="text-xs text-gray-500 font-medium flex items-center gap-1">
                        <Calendar size={12} /> {time} • {trainer}
                    </p>
                </div>
            </div>
            <button className="p-2 text-gray-400 hover:text-violet-600 transition-all">
                <Zap size={18} />
            </button>
        </div>
    );
};

export default MemberDashboard;
