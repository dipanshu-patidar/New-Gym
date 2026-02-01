import React, { useState } from 'react';
import {
    Calendar,
    Clock,
    ChevronDown,
    User,
    CheckCircle2,
    XCircle,
    ClockArrowUp,
    Search,
    Filter,
    Save
} from 'lucide-react';

const MarkWorkoutAttendance = () => {
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [selectedTime, setSelectedTime] = useState('07:00 AM');
    const [selectedWorkout, setSelectedWorkout] = useState('CrossFit - Advanced');

    // Mock Data for Members
    const [members, setMembers] = useState([
        { id: 1, name: 'Alex Thompson', type: 'Gold Plus', status: 'present', avatar: null },
        { id: 2, name: 'Sarah Jenkins', type: 'Annual Elite', status: 'absent', avatar: null },
        { id: 3, name: 'Michael Chen', type: 'Monthly Pro', status: 'late', avatar: null },
        { id: 4, name: 'Emma Wilson', type: 'Gold Plus', status: 'present', avatar: null },
        { id: 5, name: 'David Miller', type: 'Annual Elite', status: 'pending', avatar: null },
        { id: 6, name: 'Priya Sharma', type: 'Monthly Pro', status: 'pending', avatar: null },
    ]);

    const handleStatusChange = (memberId, status) => {
        setMembers(members.map(m => m.id === memberId ? { ...m, status } : m));
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'present': return <CheckCircle2 className="w-5 h-5 text-green-500" />;
            case 'absent': return <XCircle className="w-5 h-5 text-red-500" />;
            case 'late': return <ClockArrowUp className="w-5 h-5 text-amber-500" />;
            default: return null;
        }
    };

    const getStatusClasses = (currentStatus, targetStatus) => {
        const base = "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 border w-full justify-center sm:w-auto";
        if (currentStatus === targetStatus) {
            switch (targetStatus) {
                case 'present': return `${base} bg-green-50 border-green-200 text-green-700 ring-2 ring-green-100`;
                case 'absent': return `${base} bg-red-50 border-red-200 text-red-700 ring-2 ring-red-100`;
                case 'late': return `${base} bg-amber-50 border-amber-200 text-amber-700 ring-2 ring-amber-100`;
            }
        }
        return `${base} bg-white border-gray-200 text-gray-600 hover:bg-gray-50 active:scale-95`;
    };

    return (
        <div className="flex flex-col gap-6 animate-in fade-in duration-500">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Mark Workout Attendance</h1>
                    <p className="text-gray-500 text-sm mt-1">Select session and record member presence</p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
                        <Calendar size={18} className="text-blue-500" />
                        {selectedDate}
                        <ChevronDown size={16} />
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
                        <Clock size={18} className="text-purple-500" />
                        {selectedTime}
                        <ChevronDown size={16} />
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
                        <DumbbellIcon size={18} className="text-orange-500" />
                        {selectedWorkout}
                        <ChevronDown size={16} />
                    </button>
                </div>
            </div>

            {/* Quick Summary Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: 'Total Enrolled', value: '45', color: 'blue' },
                    { label: 'Present Today', value: '38', color: 'green' },
                    { label: 'Absent', value: '4', color: 'red' },
                    { label: 'Late', value: '3', color: 'amber' }
                ].map((stat, i) => (
                    <div key={i} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{stat.label}</p>
                        <p className={`text-2xl font-bold mt-1 text-${stat.color}-600`}>{stat.value}</p>
                    </div>
                ))}
            </div>

            {/* Search and Filters */}
            <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Search member by name or ID..."
                        className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                    />
                </div>
                <button className="flex items-center justify-center gap-2 px-4 py-2 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50">
                    <Filter size={18} />
                    Filters
                </button>
            </div>

            {/* Member List - Mobile Cards / Desktop Table */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                {/* Desktop View (Table) */}
                <div className="hidden lg:block overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50/50 border-bottom border-gray-100">
                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Member Info</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Membership</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-center">Attendance Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {members.map((member) => (
                                <tr key={member.id} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                                                {member.name.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="text-sm font-semibold text-gray-900">{member.name}</p>
                                                <p className="text-xs text-gray-500">ID: #M-102{member.id}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="px-2.5 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs font-semibold">
                                            {member.type}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-center gap-3">
                                            <button
                                                onClick={() => handleStatusChange(member.id, 'present')}
                                                className={getStatusClasses(member.status, 'present')}
                                            >
                                                <CheckCircle2 size={16} /> Present
                                            </button>
                                            <button
                                                onClick={() => handleStatusChange(member.id, 'absent')}
                                                className={getStatusClasses(member.status, 'absent')}
                                            >
                                                <XCircle size={16} /> Absent
                                            </button>
                                            <button
                                                onClick={() => handleStatusChange(member.id, 'late')}
                                                className={getStatusClasses(member.status, 'late')}
                                            >
                                                <ClockArrowUp size={16} /> Late
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Mobile/Tablet View (Cards) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:hidden divide-y divide-gray-100">
                    {members.map((member) => (
                        <div key={member.id} className="p-4 flex flex-col gap-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-sm">
                                        {member.name.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-bold text-gray-900">{member.name}</p>
                                        <p className="text-xs text-gray-500">{member.type}</p>
                                    </div>
                                </div>
                                <div className="p-2 bg-gray-50 rounded-xl">
                                    {getStatusIcon(member.status) || <Clock size={20} className="text-gray-300" />}
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-2">
                                <button
                                    onClick={() => handleStatusChange(member.id, 'present')}
                                    className={`${getStatusClasses(member.status, 'present')} text-xs`}
                                >
                                    Present
                                </button>
                                <button
                                    onClick={() => handleStatusChange(member.id, 'absent')}
                                    className={`${getStatusClasses(member.status, 'absent')} text-xs`}
                                >
                                    Absent
                                </button>
                                <button
                                    onClick={() => handleStatusChange(member.id, 'late')}
                                    className={`${getStatusClasses(member.status, 'late')} text-xs`}
                                >
                                    Late
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Spacer for sticky bar */}
            <div className="h-20 sm:hidden"></div>

            {/* Sticky Action Bar */}
            <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] md:w-fit z-50">
                <div className="bg-gray-900/95 backdrop-blur-sm text-white px-6 py-4 rounded-2xl shadow-2xl border border-white/10 flex items-center justify-between gap-8">
                    <div className="hidden md:flex flex-col">
                        <p className="text-xs text-gray-400 font-medium">Progress</p>
                        <p className="text-sm font-bold">4/6 Members Marked</p>
                    </div>
                    <div className="h-full w-px bg-white/10 hidden md:block"></div>
                    <button className="flex items-center justify-center gap-2 px-8 py-2 bg-blue-600 hover:bg-blue-500 active:scale-95 transition-all text-white font-bold rounded-xl shadow-lg shadow-blue-500/25 w-full md:w-auto">
                        <Save size={18} />
                        Save Attendance
                    </button>
                </div>
            </div>
        </div>
    );
};

// Simple Dumbbell icon fix
const DumbbellIcon = ({ size, className }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d="M6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" /><path d="M18 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" /><path d="M14 12H10" /><path d="m2 18 3-3" /><path d="m19 9 3-3" /><path d="m2 6 3 3" /><path d="m19 15 3 3" />
    </svg>
);

export default MarkWorkoutAttendance;
