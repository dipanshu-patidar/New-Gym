import React, { useState, useEffect } from 'react';
import { Search, Filter, MoreVertical, Eye, MessageSquare, ChevronLeft, ChevronRight, User, Trophy, Calendar, ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getAssignedMembers } from '../../api/trainer/trainerApi';

const AssignedMembers = () => {
    const navigate = useNavigate();
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(6);
    const [totalItems, setTotalItems] = useState(0);

    useEffect(() => {
        loadMembers();
    }, [searchTerm, statusFilter, currentPage, itemsPerPage]);

    const loadMembers = async () => {
        setLoading(true);
        const filters = {
            search: searchTerm,
            status: statusFilter === 'All' ? '' : statusFilter
        };
        const result = await getAssignedMembers({ filters, page: currentPage, limit: itemsPerPage });
        setMembers(result?.data || []);
        setTotalItems(result?.total || 0);
        setLoading(false);
    };

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
        setCurrentPage(1);
    };

    const handleStatusFilter = (e) => {
        setStatusFilter(e.target.value);
        setCurrentPage(1);
    };

    const getStatusStyles = (status) => {
        if (!status) return 'bg-gray-50 text-gray-600 border-gray-100';
        switch (status.toLowerCase()) {
            case 'active': return 'bg-green-50 text-green-600 border-green-100';
            case 'inactive': return 'bg-red-50 text-red-600 border-red-100';
            default: return 'bg-gray-50 text-gray-600 border-gray-100';
        }
    };

    return (
        <div className="flex flex-col gap-6 animate-in fade-in duration-500">
            {/* Header Area */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Assigned Members</h1>
                    <p className="text-gray-500 text-sm mt-1">Manage and track progress of your {members.length} active trainees</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="bg-blue-50 px-4 py-2 rounded-xl flex items-center gap-2 border border-blue-100">
                        <Trophy size={18} className="text-blue-500" />
                        <span className="text-sm font-bold text-blue-700">Top Performer: Emma</span>
                    </div>
                </div>
            </div>

            {/* Filter Controls */}
            <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Search by name, ID or plan..."
                        className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                        value={searchTerm}
                        onChange={handleSearch}
                    />
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                    <select
                        className="px-6 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-700 focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                        value={statusFilter}
                        onChange={handleStatusFilter}
                    >
                        <option value="All">All Status</option>
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                    </select>
                </div>
            </div>

            {/* Member List Container */}
            {loading ? (
                <div className="flex items-center justify-center py-20">
                    <div className="flex flex-col items-center gap-3">
                        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                        <p className="text-gray-500 font-medium">Loading your members...</p>
                    </div>
                </div>
            ) : members.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {members.map((member) => (
                        <div key={member.id} className="group bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-300 overflow-hidden flex flex-col">
                            {/* ... member card content ... */}
                            <div className="p-6 flex-1">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex items-center gap-4">
                                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-200 group-hover:scale-110 transition-transform duration-300">
                                            {member.name.charAt(0)}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{member.name}</h3>
                                            <span className={`inline-block px-2.5 py-0.5 rounded-lg text-[10px] font-bold uppercase border mt-1 ${getStatusStyles(member.status)}`}>
                                                {member.status}
                                            </span>
                                        </div>
                                    </div>
                                    <button className="p-2 hover:bg-gray-50 rounded-xl text-gray-400">
                                        <MoreVertical size={20} />
                                    </button>
                                </div>

                                <div className="grid grid-cols-2 gap-4 mt-6">
                                    <div className="bg-gray-50/80 p-3 rounded-2xl">
                                        <p className="text-[10px] text-gray-500 font-bold uppercase mb-1">Attendance</p>
                                        <div className="flex items-baseline gap-1">
                                            <p className="text-lg font-bold text-gray-900">{member.attendance}</p>
                                            <p className="text-[10px] text-green-500 font-bold">↑ 2%</p>
                                        </div>
                                    </div>
                                    <div className="bg-gray-50/80 p-3 rounded-2xl">
                                        <p className="text-[10px] text-gray-500 font-bold uppercase mb-1">Active Plan</p>
                                        <p className="text-sm font-bold text-gray-800 truncate">{member.plan}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 mt-4 text-xs text-gray-500 font-medium">
                                    <Calendar size={14} />
                                    Joined: {member.joined}
                                    <span className="mx-1">•</span>
                                    Last: {member.lastSession}
                                </div>
                            </div>

                            <div className="p-4 bg-gray-50 border-t border-gray-100 flex gap-2">
                                <button className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-100 transition-all active:scale-95 shadow-sm">
                                    <MessageSquare size={16} />
                                    Chat
                                </button>
                                <button
                                    onClick={() => navigate('/trainer/members/profile-view', { state: { memberId: member.id } })}
                                    className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-500 transition-all active:scale-95 shadow-lg shadow-blue-500/20"
                                >
                                    <Eye size={16} />
                                    View Profile
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-20 bg-white rounded-[40px] border border-gray-100 shadow-sm border-dashed">
                    <User size={48} className="text-gray-200 mb-4" />
                    <h3 className="text-xl font-bold text-gray-800">No members found</h3>
                    <p className="text-gray-500 mt-2">Try adjusting your filters or search term.</p>
                </div>
            )}

            {/* Pagination */}
            {!loading && totalItems > 0 && (
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-4 rounded-[32px] border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-4">
                        <span className="text-sm text-gray-500">
                            Showing <span className="font-bold text-gray-900">{((currentPage - 1) * itemsPerPage) + 1}</span> to <span className="font-bold text-gray-900">{Math.min(currentPage * itemsPerPage, totalItems)}</span> of <span className="font-bold text-gray-900">{totalItems}</span> members
                        </span>
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                            disabled={currentPage === 1}
                            className="p-2 border border-gray-200 rounded-xl hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                        >
                            <ChevronLeft size={20} />
                        </button>
                        <div className="flex gap-1">
                            {Array.from({ length: Math.ceil(totalItems / itemsPerPage) }, (_, i) => i + 1).map(page => (
                                <button
                                    key={page}
                                    onClick={() => setCurrentPage(page)}
                                    className={`w-10 h-10 rounded-xl text-sm font-bold transition-all ${currentPage === page ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'text-gray-500 hover:bg-gray-50'}`}
                                >
                                    {page}
                                </button>
                            ))}
                        </div>
                        <button
                            onClick={() => setCurrentPage(prev => Math.min(prev + 1, Math.ceil(totalItems / itemsPerPage)))}
                            disabled={currentPage === Math.ceil(totalItems / itemsPerPage)}
                            className="p-2 border border-gray-200 rounded-xl hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                        >
                            <ChevronRight size={20} />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AssignedMembers;
