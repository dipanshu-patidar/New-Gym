import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronDown, Check } from 'lucide-react';
import { addGym } from '../../api/superAdminApi';

const AddGym = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        gymName: '',
        branchName: '',
        ownerName: '',
        email: '',
        phone: '',
        address: '',
        status: 'Active',
    });

    const [isSelectOpen, setIsSelectOpen] = useState(false);
    const statusOptions = ['Active', 'Suspended'];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSelect = (status) => {
        setFormData((prev) => ({ ...prev, status }));
        setIsSelectOpen(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await addGym({
                ...formData,
                owner: formData.ownerName, // Map to API field name
                location: formData.address // Map to API field name
            });
            navigate('/gyms/all');
        } catch (error) {
            console.error('Error adding gym:', error);
            alert('Failed to add gym');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-6 max-w-7xl mx-auto min-h-screen bg-transparent flex flex-col justify-center items-center">
            {/* Back Button */}
            <div className="w-full max-w-3xl mb-6">
                <button
                    onClick={() => navigate('/gyms/all')}
                    className="flex items-center text-gray-500 hover:text-gray-800 transition-colors"
                >
                    <ChevronLeft className="w-5 h-5 mr-1" />
                    Back to Gyms
                </button>
            </div>

            {/* Form Card */}
            <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
                {/* Header */}
                <div className="px-8 py-6 border-b border-gray-100 bg-gray-50/50">
                    <h2 className="text-xl font-bold text-gray-900">Add New Gym</h2>
                    <p className="text-sm text-gray-500 mt-1">Enter the details below to register a new gym branch.</p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="px-8 py-8 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Gym Name */}
                        <div className="space-y-2">
                            <label htmlFor="gymName" className="block text-sm font-semibold text-gray-700">
                                Gym Name
                            </label>
                            <input
                                type="text"
                                id="gymName"
                                name="gymName"
                                value={formData.gymName}
                                onChange={handleChange}
                                placeholder="e.g. FitPulse Elite"
                                className="block w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all shadow-sm"
                                required
                            />
                        </div>

                        {/* Branch Name */}
                        <div className="space-y-2">
                            <label htmlFor="branchName" className="block text-sm font-semibold text-gray-700">
                                Branch Name
                            </label>
                            <input
                                type="text"
                                id="branchName"
                                name="branchName"
                                value={formData.branchName}
                                onChange={handleChange}
                                placeholder="e.g. Downtown Hub"
                                className="block w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all shadow-sm"
                                required
                            />
                        </div>

                        {/* Owner Name */}
                        <div className="space-y-2">
                            <label htmlFor="ownerName" className="block text-sm font-semibold text-gray-700">
                                Owner Name
                            </label>
                            <input
                                type="text"
                                id="ownerName"
                                name="ownerName"
                                value={formData.ownerName}
                                onChange={handleChange}
                                placeholder="Full Name"
                                className="block w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all shadow-sm"
                                required
                            />
                        </div>

                        {/* Contact Phone */}
                        <div className="space-y-2">
                            <label htmlFor="phone" className="block text-sm font-semibold text-gray-700">
                                Contact Phone
                            </label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="+1 (555) 000-0000"
                                className="block w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all shadow-sm"
                                required
                            />
                        </div>

                        {/* Email Address */}
                        <div className="md:col-span-2 space-y-2">
                            <label htmlFor="email" className="block text-sm font-semibold text-gray-700">
                                Email Address
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="admin@gym.com"
                                className="block w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all shadow-sm"
                                required
                            />
                        </div>

                        {/* Address */}
                        <div className="md:col-span-2 space-y-2">
                            <label htmlFor="address" className="block text-sm font-semibold text-gray-700">
                                Physical Address
                            </label>
                            <textarea
                                id="address"
                                name="address"
                                rows="3"
                                value={formData.address}
                                onChange={handleChange}
                                placeholder="Full street address, City, State, ZIP"
                                className="block w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all shadow-sm resize-none"
                                required
                            />
                        </div>

                        {/* Status Dropdown */}
                        <div className="md:col-span-2 space-y-2">
                            <label className="block text-sm font-semibold text-gray-700">
                                Gym Status
                            </label>
                            <div className="relative">
                                <button
                                    type="button"
                                    onClick={() => setIsSelectOpen(!isSelectOpen)}
                                    className="relative w-full bg-white border border-gray-300 rounded-lg shadow-sm pl-4 pr-10 py-2.5 text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-all"
                                    aria-haspopup="listbox"
                                    aria-expanded={isSelectOpen}
                                    aria-labelledby="listbox-label"
                                >
                                    <span className="block truncate text-gray-900 font-medium">{formData.status}</span>
                                    <span className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                                        <ChevronDown className={`h-5 w-5 text-gray-400 transition-transform duration-200 ${isSelectOpen ? 'transform rotate-180' : ''}`} />
                                    </span>
                                </button>

                                {isSelectOpen && (
                                    <ul className="absolute z-10 mt-1 w-full bg-white shadow-xl max-h-60 rounded-lg py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none sm:text-sm animate-in fade-in zoom-in-95 duration-100 origin-top">
                                        {statusOptions.map((status) => (
                                            <li
                                                key={status}
                                                onClick={() => handleSelect(status)}
                                                className={`cursor-pointer select-none relative py-2.5 pl-4 pr-9 hover:bg-indigo-50 text-gray-900 transition-colors`}
                                                role="option"
                                            >
                                                <div className="flex items-center">
                                                    <span className={`block truncate font-medium`}>
                                                        {status}
                                                    </span>
                                                </div>

                                                {formData.status === status && (
                                                    <span className="absolute inset-y-0 right-0 flex items-center pr-4 text-indigo-600">
                                                        <Check className="h-4 w-4" aria-hidden="true" />
                                                    </span>
                                                )}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Form Actions */}
                    <div className="pt-6 flex flex-col md:flex-row items-center justify-end gap-4 border-t border-gray-100">
                        <button
                            type="button"
                            onClick={() => navigate('/gyms/all')}
                            className="w-full md:w-auto px-6 py-2.5 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="w-full md:w-auto px-6 py-2.5 bg-indigo-600 border border-transparent rounded-lg text-sm font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 shadow-md transition-all hover:shadow-lg"
                        >
                            Create Gym
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddGym;
