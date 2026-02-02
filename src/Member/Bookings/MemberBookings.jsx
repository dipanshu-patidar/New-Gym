import React from 'react';
import { Calendar, Clock, MapPin, User, ChevronRight, Plus, Filter, Zap } from 'lucide-react';
import '../../styles/GlobalDesign.css';

const MemberBookings = () => {
    return (
        <div className="p-6 md:p-8 bg-gray-50 min-h-screen font-sans">
            <div className="max-w-5xl mx-auto space-y-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-black text-gray-900 tracking-tight">Bookings</h1>
                        <p className="text-gray-500 font-medium mt-1">Book and manage your gym sessions and facilities.</p>
                    </div>
                    <button className="px-6 py-3 bg-violet-600 text-white rounded-2xl font-black shadow-lg shadow-violet-100 hover:bg-violet-700 transition-all flex items-center gap-2">
                        <Plus size={18} /> New Booking
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex gap-2 overflow-x-auto pb-2">
                    <TabButton label="Upcoming" count={3} active />
                    <TabButton label="Completed" count={24} />
                    <TabButton label="Cancelled" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Booking List */}
                    <div className="space-y-6">
                        <BookingCard
                            type="Yoga Class"
                            name="Power Vinyasa Flow"
                            date="Today, May 15"
                            time="06:30 PM - 07:30 PM"
                            location="Studio A"
                            trainer="Sarah Jenkins"
                            status="Confirmed"
                        />
                        <BookingCard
                            type="Personal Training"
                            name="Strength & Conditioning"
                            date="Tomorrow, May 16"
                            time="08:00 AM - 09:00 AM"
                            location="Weight Area"
                            trainer="Mike Ross"
                            status="Confirmed"
                        />
                        <BookingCard
                            type="Facility"
                            name="Ice Bath Session"
                            date="Fri, May 17"
                            time="07:00 PM - 07:15 PM"
                            location="Recovery Zone"
                            status="Pending"
                        />
                    </div>

                    {/* Quick Booking Sidebar */}
                    <div className="space-y-8">
                        <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
                            <h3 className="text-xl font-black text-gray-900 mb-6">Explore Classes</h3>
                            <div className="space-y-4">
                                <QuickClassItem name="Morning HIIT" sessions="5 spots left" icon="H" />
                                <QuickClassItem name="Boxing Basics" sessions="2 spots left" icon="B" />
                                <QuickClassItem name="Late Night Yoga" sessions="Full" icon="Y" />
                            </div>
                            <button className="w-full mt-6 py-4 border-2 border-dashed border-gray-100 text-gray-400 rounded-2xl text-sm font-bold hover:border-violet-200 hover:text-violet-600 transition-all">
                                View All Classes
                            </button>
                        </div>

                        <div className="bg-violet-900 p-8 rounded-[32px] text-white shadow-xl shadow-violet-100 relative overflow-hidden">
                            <div className="relative z-10">
                                <h3 className="text-xl font-bold mb-2">Need a recovery?</h3>
                                <p className="text-violet-300 text-sm mb-6">Book a 15-minute Sauna or Ice Bath session today.</p>
                                <button className="w-full py-4 bg-white text-violet-900 rounded-2xl font-black shadow-lg hover:scale-[1.02] transition-all">
                                    Book Recovery
                                </button>
                            </div>
                            <Zap className="absolute -bottom-4 -right-4 text-violet-800 opacity-50" size={120} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const TabButton = ({ label, count, active }) => (
    <button className={`px-6 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all flex items-center gap-2 ${active ? 'bg-violet-600 text-white shadow-lg shadow-violet-100' : 'bg-white border border-gray-100 text-gray-400 hover:text-gray-900'}`}>
        {label} {count !== undefined && <span className={`px-1.5 py-0.5 rounded-md text-[10px] ${active ? 'bg-white/20' : 'bg-gray-100'}`}>{count}</span>}
    </button>
);

const BookingCard = ({ type, name, date, time, location, trainer, status }) => {
    const isPending = status === 'Pending';
    return (
        <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm hover:shadow-md transition-all relative overflow-hidden group">
            <div className={`absolute top-0 left-0 w-2 h-full ${isPending ? 'bg-amber-400' : 'bg-green-500'}`}></div>
            <div className="space-y-4">
                <div className="flex justify-between items-start pl-2">
                    <div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-violet-500">{type}</span>
                        <h4 className="text-xl font-black text-gray-900 mt-1">{name}</h4>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${isPending ? 'bg-amber-50 text-amber-700 border border-amber-100' : 'bg-green-50 text-green-700 border border-green-100'}`}>
                        {status}
                    </span>
                </div>

                <div className="grid grid-cols-2 gap-4 pl-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-gray-500">
                        <Calendar size={14} className="text-violet-400" /> {date}
                    </div>
                    <div className="flex items-center gap-2 text-xs font-bold text-gray-500">
                        <Clock size={14} className="text-violet-400" /> {time}
                    </div>
                    <div className="flex items-center gap-2 text-xs font-bold text-gray-500">
                        <MapPin size={14} className="text-violet-400" /> {location}
                    </div>
                    {trainer && (
                        <div className="flex items-center gap-2 text-xs font-bold text-gray-500">
                            <User size={14} className="text-violet-400" /> {trainer}
                        </div>
                    )}
                </div>

                <div className="pt-4 border-t border-gray-50 flex gap-3 pl-2">
                    <button className="flex-1 py-2.5 bg-gray-50 text-gray-700 rounded-xl text-xs font-black hover:bg-gray-100 transition-all">Cancel</button>
                    <button className="flex-1 py-2.5 bg-white border border-gray-100 text-violet-600 rounded-xl text-xs font-black hover:bg-violet-50 transition-all">Reschedule</button>
                </div>
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 right-4 text-gray-100 group-hover:text-gray-200 transition-colors pointer-events-none">
                <ChevronRight size={48} />
            </div>
        </div>
    );
};

const QuickClassItem = ({ name, sessions, icon }) => (
    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-transparent hover:border-violet-100 hover:bg-white transition-all cursor-pointer">
        <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-violet-100 text-violet-600 flex items-center justify-center font-black">
                {icon}
            </div>
            <div>
                <p className="text-sm font-bold text-gray-900">{name}</p>
                <p className="text-[10px] text-gray-400 font-bold uppercase">{sessions}</p>
            </div>
        </div>
        <Plus size={16} className="text-gray-300" />
    </div>
);

export default MemberBookings;
