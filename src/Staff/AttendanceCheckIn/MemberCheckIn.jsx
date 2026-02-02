import React, { useState } from 'react';
import { Search, QrCode, User, Calendar, AlertCircle, CheckCircle } from 'lucide-react';
import '../../styles/GlobalDesign.css';
import { searchMember, checkInMember } from '../../api/staff/memberCheckInApi';

const MemberCheckIn = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [foundMember, setFoundMember] = useState(null);
    const [isExpired, setIsExpired] = useState(false);

    const handleSearch = async (e) => {
        e.preventDefault();
        const member = await searchMember(searchQuery);
        if (member) {
            setFoundMember(member);
            setIsExpired(member.status === 'Expired');
        } else {
            setFoundMember(null);
            alert("No member found");
        }
    };

    const handleCheckIn = async () => {
        if (foundMember) {
            const result = await checkInMember(foundMember.id);
            if (result.success) {
                alert(result.message);
                setFoundMember(null);
                setSearchQuery('');
            }
        }
    };

    return (
        <div className="p-6 md:p-8 bg-gray-50 min-h-screen font-sans staffdashboard-membercheckin">
            <div className="mb-8">
                <h1 className="text-xl font-bold text-gray-900 tracking-tight">Member Check-In</h1>
                <p className="text-sm text-gray-500 mt-1">Search or scan member to grant access.</p>
            </div>

            <div className="max-w-2xl mx-auto space-y-6">
                {/* Search Card */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <form onSubmit={handleSearch} className="flex gap-3">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search by Name, ID, or Phone..."
                                className="saas-input pl-10 h-12 w-full rounded-xl border-gray-200 focus:ring-2 focus:ring-indigo-500 text-sm"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <button type="submit" className="saas-btn saas-btn-primary px-6 h-12 rounded-xl font-bold">
                            Search
                        </button>
                    </form>

                    <div className="mt-4 flex items-center justify-center">
                        <span className="text-xs text-gray-400 font-medium px-4 bg-white relative z-10">OR</span>
                        <div className="absolute w-full h-px bg-gray-100 left-0"></div>
                    </div>

                    <button className="w-full mt-4 h-12 border border-gray-200 rounded-xl flex items-center justify-center gap-2 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-all">
                        <QrCode size={20} className="text-indigo-500" />
                        Scan QR / Barcode
                    </button>
                </div>

                {/* Member Result Card */}
                {foundMember && (
                    <div className={`p-8 rounded-2xl shadow-lg border-2 transition-all ${isExpired ? 'bg-red-50 border-red-200' : 'bg-white border-green-200'
                        }`}>
                        <div className="flex flex-col md:flex-row gap-6 items-center md:items-start text-center md:text-left">
                            <div className={`w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold ${isExpired ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                                }`}>
                                {foundMember.name.charAt(0)}
                            </div>
                            <div className="flex-1 space-y-2">
                                <h2 className="text-2xl font-bold text-gray-900 leading-tight">{foundMember.name}</h2>
                                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                                    <span className="flex items-center gap-1.5 text-sm text-gray-500 font-medium">
                                        <User size={14} className="text-gray-400" />
                                        {foundMember.id}
                                    </span>
                                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${isExpired ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                                        }`}>
                                        {foundMember.status}
                                    </span>
                                </div>
                                <div className="flex items-center justify-center md:justify-start gap-2 text-sm text-gray-600">
                                    <Calendar size={14} className="text-gray-400" />
                                    Expiring on: <span className="font-bold">{foundMember.expiry}</span>
                                </div>
                            </div>
                        </div>

                        {isExpired ? (
                            <div className="mt-8 p-4 bg-red-100 rounded-xl border border-red-200 flex items-start gap-3">
                                <AlertCircle className="text-red-600 mt-1 shrink-0" size={20} />
                                <div>
                                    <p className="text-sm font-bold text-red-800">Membership Expired</p>
                                    <p className="text-xs text-red-700 mt-0.5">Renew membership before granting entry.</p>
                                </div>
                            </div>
                        ) : (
                            <div className="mt-8">
                                <button
                                    onClick={handleCheckIn}
                                    className="w-full h-14 bg-green-500 hover:bg-green-600 text-white rounded-xl shadow-xl shadow-green-100 font-black text-lg transition-all flex items-center justify-center gap-2 active:scale-95">
                                    <CheckCircle size={24} />
                                    Check In
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MemberCheckIn;
