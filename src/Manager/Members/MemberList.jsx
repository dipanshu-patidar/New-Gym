import React, { useState, useEffect } from 'react';
import { Search, Filter, MoreVertical, Eye, Edit, Trash2, ChevronLeft, ChevronRight, Download, FileText } from 'lucide-react';
import { getMembers, toggleMemberStatus, deleteMember, createMember, updateMember } from '../../api/manager/managerApi';
import { exportCSV, exportPDF } from '../../api/manager/managerExport';
import '../../styles/GlobalDesign.css'; // Importing global design system

const MemberList = () => {
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(5);
    const [totalItems, setTotalItems] = useState(0);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [selectedMember, setSelectedMember] = useState(null);
    const [newMemberData, setNewMemberData] = useState({
        name: '',
        phone: '',
        plan: 'Silver Plan',
        status: 'Active'
    });
    const [editMemberData, setEditMemberData] = useState({
        name: '',
        phone: '',
        plan: '',
        status: ''
    });

    useEffect(() => {
        loadMembers();
    }, [searchTerm, statusFilter, currentPage, itemsPerPage]);

    const loadMembers = async () => {
        setLoading(true);
        const filters = {
            search: searchTerm,
            status: statusFilter === 'All' ? '' : statusFilter
        };
        const result = await getMembers({ filters, page: currentPage, limit: itemsPerPage });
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

    const handleToggleStatus = async (id) => {
        await toggleMemberStatus(id);
        loadMembers();
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this member?')) {
            await deleteMember(id);
            loadMembers();
        }
    };

    const handleExportCSV = () => {
        exportCSV(members, 'MemberList');
    };

    const handleExportPDF = () => {
        exportPDF(members, 'MemberList');
    };

    const handleView = (member) => {
        setSelectedMember(member);
        setIsViewModalOpen(true);
    };

    const handleEdit = (member) => {
        setSelectedMember(member);
        setEditMemberData({
            name: member.name,
            phone: member.phone,
            plan: member.plan,
            status: member.status
        });
        setIsEditModalOpen(true);
    };

    const handleEditSubmit = async (e) => {
        e.preventDefault();
        await updateMember(selectedMember.id, editMemberData);
        setIsEditModalOpen(false);
        loadMembers();
    };

    const handleAddMemberSubmit = async (e) => {
        e.preventDefault();
        const memberId = `MEM-2024-${Math.floor(100 + Math.random() * 900)}`;
        const joinDate = new Date().toISOString().split('T')[0];
        const expiryDate = new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0];

        await createMember({
            ...newMemberData,
            memberId,
            joinDate,
            expiryDate
        });

        setIsAddModalOpen(false);
        setNewMemberData({ name: '', phone: '', plan: 'Silver Plan', status: 'Active' });
        loadMembers();
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'Active':
                return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 border border-green-200">Active</span>;
            case 'Inactive':
                return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 border border-gray-200">Inactive</span>;
            case 'Expired':
                return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 border border-red-200">Expired</span>;
            default:
                return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">Unknown</span>;
        }
    };

    return (
        <div className="p-6 md:p-8 bg-gray-50 min-h-screen font-sans managerdashboard-memberlist-container">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-xl font-bold text-gray-900 tracking-tight">Member List</h1>
                    <p className="text-sm text-gray-500 mt-1">Manage and view all registered members.</p>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={handleExportCSV}
                        className="saas-btn saas-btn-secondary flex items-center gap-2"
                    >
                        <Download size={16} /> Export CSV
                    </button>
                    <button
                        onClick={handleExportPDF}
                        className="saas-btn saas-btn-secondary flex items-center gap-2"
                    >
                        <FileText size={16} /> Export PDF
                    </button>
                    <button
                        onClick={() => setIsAddModalOpen(true)}
                        className="saas-btn saas-btn-primary shadow-sm bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
                    >
                        + Add New Member
                    </button>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 mb-6">
                <div className="flex flex-col md:flex-row gap-4 justify-between">
                    <div className="relative w-full md:w-96">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search className="h-4 w-4 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all h-10"
                            placeholder="Search by name, ID, or phone..."
                            value={searchTerm}
                            onChange={handleSearch}
                        />
                    </div>
                    <div className="w-full md:w-48">
                        <select
                            className="block w-full pl-3 pr-8 py-2 border border-gray-300 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all h-10 bg-white"
                            value={statusFilter}
                            onChange={handleStatusFilter}
                        >
                            <option value="All">All Status</option>
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                            <option value="Expired">Expired</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="saas-table-wrapper">
                <table className="saas-table saas-table-responsive">
                    <thead>
                        <tr>
                            <th>Member Name</th>
                            <th>Member ID</th>
                            <th>Phone Number</th>
                            <th>Plan</th>
                            <th>Join Date</th>
                            <th>Expiry Date</th>
                            <th>Status</th>
                            <th className="text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-100">
                        {loading ? (
                            <tr>
                                <td colSpan="8" className="px-6 py-10 text-center">
                                    <div className="flex items-center justify-center gap-2 text-indigo-600">
                                        <div className="w-5 h-5 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                                        <span className="text-sm font-medium">Loading members...</span>
                                    </div>
                                </td>
                            </tr>
                        ) : members.length > 0 ? (
                            members.map((member) => (
                                <tr key={member.id} className="hover:bg-gray-50 transition-colors duration-150 group">
                                    <td data-label="Member Name">
                                        <div className="flex items-center">
                                            <div className="h-9 w-9 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-sm mr-3">
                                                {member.name.charAt(0)}
                                            </div>
                                            <div className="text-sm font-medium text-gray-900">{member.name}</div>
                                        </div>
                                    </td>
                                    <td data-label="Member ID">
                                        <span className="text-sm text-gray-500 font-mono">{member.memberId}</span>
                                    </td>
                                    <td data-label="Phone Number">
                                        <span className="text-sm text-gray-500">{member.phone}</span>
                                    </td>
                                    <td data-label="Plan">
                                        <span className="text-sm text-gray-800 font-medium">{member.plan}</span>
                                    </td>
                                    <td data-label="Join Date">
                                        <span className="text-sm text-gray-500">{member.joinDate}</span>
                                    </td>
                                    <td data-label="Expiry Date">
                                        <span className="text-sm text-gray-500">{member.expiryDate}</span>
                                    </td>
                                    <td data-label="Status">
                                        <button
                                            onClick={() => handleToggleStatus(member.id)}
                                            className="focus:outline-none"
                                        >
                                            {getStatusBadge(member.status)}
                                        </button>
                                    </td>
                                    <td data-label="Actions" className="text-right">
                                        <div className="flex items-center justify-end gap-2 md:opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button
                                                onClick={() => handleView(member)}
                                                className="p-1.5 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-md transition-colors"
                                            >
                                                <Eye size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleEdit(member)}
                                                className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                                            >
                                                <Edit size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(member.id)}
                                                className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="8" className="px-6 py-10 text-center text-gray-500">
                                    No members found matching your search.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            {!loading && totalItems > 0 && (
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-4">
                        <span className="text-sm text-gray-600">
                            Showing <span className="font-semibold text-gray-900">{(currentPage - 1) * itemsPerPage + 1}</span> to <span className="font-semibold text-gray-900">{Math.min(currentPage * itemsPerPage, totalItems)}</span> of <span className="font-semibold text-gray-900">{totalItems}</span> members
                        </span>
                        <select
                            className="saas-select h-8 py-0 pl-2 pr-8 text-xs bg-white border-gray-300"
                            value={itemsPerPage}
                            onChange={(e) => {
                                setItemsPerPage(parseInt(e.target.value));
                                setCurrentPage(1);
                            }}
                        >
                            <option value={5}>5 per page</option>
                            <option value={10}>10 per page</option>
                            <option value={20}>20 per page</option>
                        </select>
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                            disabled={currentPage === 1}
                            className="p-2 border border-gray-300 rounded-lg hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center min-w-[40px]"
                            aria-label="Previous Page"
                        >
                            <ChevronLeft size={20} className="text-gray-600" />
                        </button>
                        <div className="flex items-center gap-1">
                            {Array.from({ length: Math.ceil(totalItems / itemsPerPage) }, (_, i) => i + 1).map(page => (
                                <button
                                    key={page}
                                    onClick={() => setCurrentPage(page)}
                                    className={`w-8 h-8 rounded-lg text-sm font-medium transition-all ${currentPage === page
                                        ? 'bg-indigo-600 text-white shadow-sm ring-1 ring-indigo-600'
                                        : 'text-gray-600 hover:bg-white border border-transparent hover:border-gray-200'}`}
                                >
                                    {page}
                                </button>
                            ))}
                        </div>
                        <button
                            onClick={() => setCurrentPage(prev => Math.min(prev + 1, Math.ceil(totalItems / itemsPerPage)))}
                            disabled={currentPage === Math.ceil(totalItems / itemsPerPage)}
                            className="p-2 border border-gray-300 rounded-lg hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center min-w-[40px]"
                            aria-label="Next Page"
                        >
                            <ChevronRight size={20} className="text-gray-600" />
                        </button>
                    </div>
                </div>
            )}

            {/* Add New Member Modal */}
            {isAddModalOpen && (
                <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden transform animate-in slide-in-from-bottom-4 duration-300">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-indigo-50/30">
                            <h2 className="text-lg font-bold text-gray-900">Add New Member</h2>
                            <button onClick={() => setIsAddModalOpen(false)} className="text-gray-400 hover:text-gray-600 transition-colors text-xl font-bold">&times;</button>
                        </div>
                        <form onSubmit={handleAddMemberSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Full Name</label>
                                <input
                                    required
                                    type="text"
                                    className="saas-input w-full h-11 rounded-xl border-gray-200 focus:ring-2 focus:ring-indigo-500 text-sm"
                                    placeholder="Enter member name"
                                    value={newMemberData.name}
                                    onChange={(e) => setNewMemberData({ ...newMemberData, name: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Phone Number</label>
                                <input
                                    required
                                    type="tel"
                                    className="saas-input w-full h-11 rounded-xl border-gray-200 focus:ring-2 focus:ring-indigo-500 text-sm"
                                    placeholder="+91 00000 00000"
                                    value={newMemberData.phone}
                                    onChange={(e) => setNewMemberData({ ...newMemberData, phone: e.target.value })}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Membership Plan</label>
                                    <select
                                        className="saas-select w-full h-11 rounded-xl border-gray-200 focus:ring-2 focus:ring-indigo-500 text-sm"
                                        value={newMemberData.plan}
                                        onChange={(e) => setNewMemberData({ ...newMemberData, plan: e.target.value })}
                                    >
                                        <option value="Silver Plan">Silver Plan</option>
                                        <option value="Gold Plan">Gold Plan</option>
                                        <option value="Platinum Plan">Platinum Plan</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Initial Status</label>
                                    <select
                                        className="saas-select w-full h-11 rounded-xl border-gray-200 focus:ring-2 focus:ring-indigo-500 text-sm"
                                        value={newMemberData.status}
                                        onChange={(e) => setNewMemberData({ ...newMemberData, status: e.target.value })}
                                    >
                                        <option value="Active">Active</option>
                                        <option value="Inactive">Inactive</option>
                                    </select>
                                </div>
                            </div>
                            <div className="pt-4 flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => setIsAddModalOpen(false)}
                                    className="flex-1 px-4 py-2.5 border border-gray-200 text-gray-700 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-all"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 px-4 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 shadow-md shadow-indigo-200 transition-all"
                                >
                                    Register Member
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )
            }

            {/* View Member Modal */}
            {
                isViewModalOpen && selectedMember && (
                    <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
                        <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden transform animate-in slide-in-from-bottom-4 duration-300">
                            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-indigo-50/50">
                                <h2 className="text-lg font-bold text-gray-900">Member Details</h2>
                                <button onClick={() => setIsViewModalOpen(false)} className="text-gray-400 hover:text-gray-600 text-2xl">&times;</button>
                            </div>
                            <div className="p-6 space-y-6">
                                <div className="flex items-center gap-4">
                                    <div className="h-16 w-16 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-2xl font-black">
                                        {selectedMember.name.charAt(0)}
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900">{selectedMember.name}</h3>
                                        <p className="text-sm font-mono text-indigo-600">{selectedMember.memberId}</p>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                    <div>
                                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Phone</p>
                                        <p className="text-sm font-semibold text-gray-800">{selectedMember.phone}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Plan</p>
                                        <p className="text-sm font-semibold text-gray-800">{selectedMember.plan}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Join Date</p>
                                        <p className="text-sm text-gray-600">{selectedMember.joinDate}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Expiry Date</p>
                                        <p className="text-sm text-gray-600">{selectedMember.expiryDate}</p>
                                    </div>
                                </div>
                                <div className="pt-4 border-t border-gray-50 flex flex-col gap-2">
                                    <div className="flex justify-between items-center bg-gray-50 p-3 rounded-xl">
                                        <span className="text-xs font-bold text-gray-400 uppercase">Subscription Status</span>
                                        {getStatusBadge(selectedMember.status)}
                                    </div>
                                </div>
                                <button
                                    onClick={() => setIsViewModalOpen(false)}
                                    className="w-full py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm font-semibold hover:bg-gray-200 transition-all"
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                )}

            {/* Edit Member Modal */}
            {isEditModalOpen && (
                <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden transform animate-in slide-in-from-bottom-4 duration-300">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-indigo-50/30">
                            <h2 className="text-lg font-bold text-gray-900">Edit Member</h2>
                            <button onClick={() => setIsEditModalOpen(false)} className="text-gray-400 hover:text-gray-600 transition-colors text-xl font-bold">&times;</button>
                        </div>
                        <form onSubmit={handleEditSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Full Name</label>
                                <input
                                    required
                                    type="text"
                                    className="saas-input w-full h-11 rounded-xl border-gray-200 focus:ring-2 focus:ring-indigo-500 text-sm"
                                    placeholder="Enter member name"
                                    value={editMemberData.name}
                                    onChange={(e) => setEditMemberData({ ...editMemberData, name: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Phone Number</label>
                                <input
                                    required
                                    type="tel"
                                    className="saas-input w-full h-11 rounded-xl border-gray-200 focus:ring-2 focus:ring-indigo-500 text-sm"
                                    placeholder="+91 00000 00000"
                                    value={editMemberData.phone}
                                    onChange={(e) => setEditMemberData({ ...editMemberData, phone: e.target.value })}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Plan</label>
                                    <select
                                        className="saas-select w-full h-11 rounded-xl border-gray-200 focus:ring-2 focus:ring-indigo-500 text-sm"
                                        value={editMemberData.plan}
                                        onChange={(e) => setEditMemberData({ ...editMemberData, plan: e.target.value })}
                                    >
                                        <option value="Silver Plan">Silver Plan</option>
                                        <option value="Gold Plan">Gold Plan</option>
                                        <option value="Platinum Plan">Platinum Plan</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Status</label>
                                    <select
                                        className="saas-select w-full h-11 rounded-xl border-gray-200 focus:ring-2 focus:ring-indigo-500 text-sm"
                                        value={editMemberData.status}
                                        onChange={(e) => setEditMemberData({ ...editMemberData, status: e.target.value })}
                                    >
                                        <option value="Active">Active</option>
                                        <option value="Inactive">Inactive</option>
                                        <option value="Expired">Expired</option>
                                    </select>
                                </div>
                            </div>
                            <div className="pt-4 flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => setIsEditModalOpen(false)}
                                    className="flex-1 px-4 py-2.5 border border-gray-200 text-gray-700 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-all"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 shadow-md shadow-blue-200 transition-all"
                                >
                                    Save Changes
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MemberList;
