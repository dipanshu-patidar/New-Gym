import React, { useState, useEffect } from 'react';
import { Search, RotateCcw, Ban, AlertCircle } from 'lucide-react';
import { fetchAllGyms, toggleGymStatus } from '../../api/superAdminApi';

const SuspendedGyms = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [gyms, setGyms] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadSuspendedGyms();
    }, []);

    const loadSuspendedGyms = async () => {
        setLoading(true);
        const allGyms = await fetchAllGyms();
        setGyms(allGyms.filter(g => g.status === 'Suspended'));
        setLoading(false);
    };

    const handleReactivate = async (id) => {
        if (window.confirm('Are you sure you want to reactivate this gym?')) {
            await toggleGymStatus(id);
            loadSuspendedGyms();
        }
    };

    const filteredGyms = gyms.filter(gym =>
        gym.gymName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        gym.branchName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return <div className="p-6 text-center">Loading suspended gyms...</div>;
    }

    return (
        <div className="p-6 max-w-7xl mx-auto space-y-6">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Suspended Gyms</h1>
                    <p className="text-sm text-gray-500 mt-1">Review and manage suspended gym accounts.</p>
                </div>
            </div>

            {/* Warning Banner */}
            <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg">
                <div className="flex">
                    <div className="flex-shrink-0">
                        <AlertCircle className="h-5 w-5 text-amber-600" aria-hidden="true" />
                    </div>
                    <div className="ml-3">
                        <p className="text-sm text-amber-700">
                            Suspended gyms cannot access the platform until reactivated.
                        </p>
                    </div>
                </div>
            </div>

            {/* Search */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sticky top-0 z-10">
                <div className="relative w-full md:w-96">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                        type="text"
                        className="block w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all outline-none bg-gray-50 focus:bg-white"
                        placeholder="Search suspended gyms..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {/* Desktop Table View */}
            <div className="hidden md:block bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Gym Detail</th>
                                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Contact Info</th>
                                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Owner</th>
                                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                                <th scope="col" className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {filteredGyms.map((gym) => (
                                <tr key={gym.id} className="hover:bg-gray-50 transition-colors duration-150">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="h-10 w-10 flex-shrink-0 rounded-full bg-red-100 flex items-center justify-center text-red-600 font-bold text-lg">
                                                {gym.gymName.charAt(0)}
                                            </div>
                                            <div className="ml-4">
                                                <div className="text-sm font-semibold text-gray-900">{gym.gymName}</div>
                                                <div className="text-sm text-gray-500">{gym.branchName}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm text-gray-900">{gym.phone}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm text-gray-700">{gym.owner}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                            Suspended
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <button
                                            onClick={() => handleReactivate(gym.id)}
                                            className="text-green-600 hover:text-green-900 bg-green-50 hover:bg-green-100 px-3 py-1.5 rounded-lg transition-colors inline-flex items-center gap-1"
                                        >
                                            <RotateCcw className="w-4 h-4" />
                                            Reactivate
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Mobile Card Layout */}
            <div className="grid grid-cols-1 gap-4 md:hidden">
                {filteredGyms.map((gym) => (
                    <div key={gym.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex flex-col gap-4">
                        <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                                <div className="h-10 w-10 flex-shrink-0 rounded-full bg-red-100 flex items-center justify-center text-red-600 font-bold text-lg">
                                    {gym.gymName.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="text-sm font-bold text-gray-900">{gym.gymName}</h3>
                                    <p className="text-sm text-gray-500">{gym.branchName}</p>
                                </div>
                            </div>
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                Suspended
                            </span>
                        </div>

                        <div className="space-y-2 pt-2 border-t border-gray-100">
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-gray-500">Phone:</span>
                                <span className="text-gray-900">{gym.phone}</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-gray-500">Owner:</span>
                                <span className="text-gray-900">{gym.owner}</span>
                            </div>
                        </div>

                        <div className="pt-2">
                            <button
                                onClick={() => handleReactivate(gym.id)}
                                className="w-full inline-flex justify-center items-center px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 shadow-sm"
                            >
                                <RotateCcw className="w-4 h-4 mr-2" /> Reactivate Gym
                            </button>
                        </div>
                    </div>
                ))}
                {filteredGyms.length === 0 && (
                    <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
                        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-100 mb-4">
                            <Ban className="h-6 w-6 text-green-600" />
                        </div>
                        <h3 className="text-sm font-medium text-gray-900">No suspended gyms</h3>
                        <p className="mt-1 text-sm text-gray-500">All gyms are currently active.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SuspendedGyms;
