import React, { useState, useEffect } from 'react';
import { Lock, User, Calendar, FileText, CheckCircle } from 'lucide-react';
import '../../styles/GlobalDesign.css';
import { getLockers, assignLocker } from '../../api/staff/lockerApi';

const AssignLocker = () => {
    const [formData, setFormData] = useState({
        memberName: '',
        lockerId: '',
        expiryDate: '',
        notes: ''
    });

    const [availableLockers, setAvailableLockers] = useState([]);
    const members = ['Rahul Sharma', 'Vikram Malhotra', 'Sneha Gupta', 'Amit Verma'];

    useEffect(() => {
        const fetchLockers = async () => {
            const allLockers = await getLockers();
            setAvailableLockers(allLockers.filter(l => l.status === 'Available'));
        };
        fetchLockers();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await assignLocker(formData.lockerId, "mock-mem-id", formData.memberName);

        if (result.success) {
            alert(result.message);
            setFormData({ memberName: '', lockerId: '', expiryDate: '', notes: '' });
            const allLockers = await getLockers();
            setAvailableLockers(allLockers.filter(l => l.status === 'Available'));
        } else {
            alert(result.message);
        }
    };

    return (
        <div className="p-6 md:p-8 bg-gray-50 min-h-screen font-sans staffdashboard-assignlocker">
            <div className="mb-8">
                <h1 className="text-xl font-bold text-gray-900 tracking-tight">Assign Locker</h1>
                <p className="text-sm text-gray-500 mt-1">Allocate a locker to a member for a specific duration.</p>
            </div>

            <div className="max-w-2xl">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <form onSubmit={handleSubmit} className="p-8">
                        <div className="space-y-6">
                            {/* Member Selection */}
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                                    <User size={16} className="text-blue-500" />
                                    Member Name
                                </label>
                                <select
                                    name="memberName"
                                    className="saas-select w-full h-11 px-4 rounded-xl border-gray-200 focus:ring-2 focus:ring-blue-500 transition-all text-sm bg-gray-50/50"
                                    value={formData.memberName}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select Member</option>
                                    {members.map(m => <option key={m} value={m}>{m}</option>)}
                                </select>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Locker Number */}
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                                        <Lock size={16} className="text-blue-500" />
                                        Locker Number
                                    </label>
                                    <select
                                        name="lockerId"
                                        className="saas-select w-full h-11 px-4 rounded-xl border-gray-200 focus:ring-2 focus:ring-blue-500 transition-all text-sm bg-gray-50/50"
                                        value={formData.lockerId}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select Locker</option>
                                        {availableLockers.map(l => <option key={l.id} value={l.id}>{l.number}</option>)}
                                    </select>
                                </div>

                                {/* Expiry Date */}
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                                        <Calendar size={16} className="text-blue-500" />
                                        Expiry Date
                                    </label>
                                    <input
                                        type="date"
                                        name="expiryDate"
                                        className="saas-input w-full h-11 px-4 rounded-xl border-gray-200 focus:ring-2 focus:ring-blue-500 transition-all text-sm bg-gray-50/50"
                                        value={formData.expiryDate}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Notes */}
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                                    <FileText size={16} className="text-blue-500" />
                                    Notes (Optional)
                                </label>
                                <textarea
                                    name="notes"
                                    placeholder="Add any specific instructions or items stored..."
                                    rows="3"
                                    className="saas-input w-full p-4 rounded-xl border-gray-200 focus:ring-2 focus:ring-blue-500 transition-all text-sm bg-gray-50/50 resize-none"
                                    value={formData.notes}
                                    onChange={handleChange}
                                ></textarea>
                            </div>

                            {/* Submit Button */}
                            <div className="pt-4">
                                <button
                                    type="submit"
                                    className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-lg shadow-blue-100 font-bold transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
                                >
                                    <CheckCircle size={18} />
                                    Assign Locker
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AssignLocker;

