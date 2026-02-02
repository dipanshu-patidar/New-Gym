import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Eye, Ban, MapPin, Phone, Trash2, Download } from 'lucide-react';
import { fetchAllGyms, deleteGym, toggleGymStatus, exportTable } from '../../api/superAdminApi';

const AllGyms = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('All');
    const [gyms, setGyms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedGym, setSelectedGym] = useState(null);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);

    useEffect(() => {
        loadGyms();
    }, []);

    const loadGyms = async () => {
        setLoading(true);
        const data = await fetchAllGyms();
        setGyms(data);
        setLoading(false);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this gym?')) {
            await deleteGym(id);
            loadGyms();
        }
    };

    const handleToggleStatus = async (id) => {
        await toggleGymStatus(id);
        loadGyms();
    };

    const handleExport = () => {
        exportTable('Gyms');
    };

    const handleView = (gym) => {
        setSelectedGym(gym);
        setIsViewModalOpen(true);
    };

    const filteredGyms = gyms.filter((gym) => {
        const matchesSearch =
            gym.gymName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            gym.branchName.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = filterStatus === 'All' || gym.status === filterStatus;
        return matchesSearch && matchesStatus;
    });

    if (loading) {
        return <div className="p-6 text-center">Loading gyms...</div>;
    }

    return (
        <div className="saas-container">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 animate-slide-up">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Gym Management</h1>
                    <p className="text-sm text-gray-500 mt-1">Manage all gym branches and their statuses.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={handleExport}
                        className="saas-btn saas-btn-secondary"
                    >
                        <Download className="w-4 h-4 mr-2" />
                        Export
                    </button>
                    <button
                        onClick={() => navigate('/gyms/add')}
                        className="saas-btn saas-btn-primary"
                    >
                        <Plus className="w-4 h-4 mr-2" />
                        Add New Gym
                    </button>
                </div>
            </div>

            {/* Filters & Search */}
            <div className="saas-card mb-6 animate-slide-up">
                <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
                    <div className="relative w-full md:w-96 group">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search className="h-5 w-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
                        </div>
                        <input
                            type="text"
                            className="saas-input pl-10"
                            placeholder="Search gyms, branches..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
                        {['All', 'Active', 'Suspended'].map((status) => (
                            <button
                                key={status}
                                onClick={() => setFilterStatus(status)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${filterStatus === status
                                    ? 'bg-indigo-50 text-indigo-700 border border-indigo-100'
                                    : 'text-gray-600 hover:bg-gray-50 border border-transparent'
                                    }`}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Combined View using Responsive Table */}
            <div className="saas-card p-0 overflow-hidden animate-slide-up delay-200">
                <div className="saas-table-wrapper">
                    <table className="saas-table saas-table-responsive">
                        <thead>
                            <tr>
                                <th>Gym Detail</th>
                                <th>Contact Info</th>
                                <th>Location</th>
                                <th>Status</th>
                                <th className="text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredGyms.length > 0 ? (
                                filteredGyms.map((gym) => (
                                    <tr key={gym.id}>
                                        <td data-label="Gym Detail">
                                            <div className="flex items-center">
                                                <div className="h-10 w-10 flex-shrink-0 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-lg">
                                                    {gym.gymName.charAt(0)}
                                                </div>
                                                <div className="ml-4 text-left">
                                                    <div className="text-sm font-semibold text-gray-900">{gym.gymName}</div>
                                                    <div className="text-sm text-gray-500">{gym.branchName}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td data-label="Contact Info">
                                            <div className="text-left">
                                                <div className="text-sm text-gray-900">{gym.owner}</div>
                                                <div className="text-sm text-gray-500">{gym.phone}</div>
                                            </div>
                                        </td>
                                        <td data-label="Location">
                                            <div className="flex items-center text-sm text-gray-500 max-w-xs justify-end md:justify-start">
                                                <MapPin className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                                                <span className="truncate">{gym.location}</span>
                                            </div>
                                        </td>
                                        <td data-label="Status">
                                            <span className={`saas-badge ${gym.status === 'Active' ? 'badge-green' : 'badge-red'}`}>
                                                <span className={`badge-dot ${gym.status === 'Active' ? 'bg-green-600' : 'bg-red-600'}`}></span>
                                                {gym.status}
                                            </span>
                                        </td>
                                        <td data-label="Actions">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => handleView(gym)}
                                                    className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                                                    title="View Details"
                                                >
                                                    <Eye className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleToggleStatus(gym.id)}
                                                    className={`p-2 rounded-lg transition-colors ${gym.status === 'Active' ? 'text-orange-600 hover:bg-orange-50' : 'text-green-600 hover:bg-green-50'}`}
                                                    title={gym.status === 'Active' ? 'Suspend' : 'Activate'}
                                                >
                                                    <Ban className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(gym.id)}
                                                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                    title="Delete"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                                        <div className="flex flex-col items-center">
                                            <Search className="h-8 w-8 text-gray-300 mb-2" />
                                            <p>No gyms found matching your criteria.</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Gym Details Modal */}
            {isViewModalOpen && selectedGym && (
                <div className="fixed inset-0 z-50 overflow-y-auto">
                    <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
                        <div className="fixed inset-0 transition-opacity" onClick={() => setIsViewModalOpen(false)}>
                            <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
                        </div>

                        <span className="hidden sm:inline-block sm:align-middle sm:h-screen">&#8203;</span>

                        <div className="inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
                            <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                                <div className="sm:flex sm:items-start">
                                    <div className="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-indigo-100 sm:mx-0 sm:h-10 sm:w-10 text-indigo-600 font-bold">
                                        {selectedGym.gymName.charAt(0)}
                                    </div>
                                    <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                                        <h3 className="text-xl leading-6 font-bold text-gray-900" id="modal-title">
                                            {selectedGym.gymName}
                                        </h3>
                                        <p className="text-sm text-gray-500 mt-1">{selectedGym.branchName}</p>

                                        <div className="mt-6 space-y-4">
                                            <div className="grid grid-cols-1 gap-4">
                                                <div>
                                                    <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Owner</label>
                                                    <p className="text-sm font-medium text-gray-900">{selectedGym.owner}</p>
                                                </div>
                                                <div>
                                                    <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Contact Info</label>
                                                    <div className="flex flex-col gap-1 mt-1">
                                                        <div className="flex items-center text-sm text-gray-600">
                                                            <Phone className="w-4 h-4 mr-2 text-gray-400" />
                                                            {selectedGym.phone}
                                                        </div>
                                                    </div>
                                                </div>
                                                <div>
                                                    <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Location</label>
                                                    <div className="flex items-start text-sm text-gray-600 mt-1">
                                                        <MapPin className="w-4 h-4 mr-2 mt-0.5 text-gray-400 flex-shrink-0" />
                                                        <span>{selectedGym.location}</span>
                                                    </div>
                                                </div>
                                                <div className="pt-2">
                                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${selectedGym.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                        {selectedGym.status}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse rounded-b-2xl mt-4">
                                <button
                                    type="button"
                                    onClick={() => setIsViewModalOpen(false)}
                                    className="w-full inline-flex justify-center rounded-lg border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:ml-3 sm:w-auto sm:text-sm transition-colors"
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AllGyms;
