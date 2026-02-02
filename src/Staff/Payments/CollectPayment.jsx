import React, { useState, useEffect } from 'react';
import { CreditCard, User, Wallet, FileText, CheckCircle, AlertCircle, IndianRupee } from 'lucide-react';
import '../../styles/GlobalDesign.css';
import { collectPayment } from '../../api/staff/paymentApi';

const CollectPayment = () => {
    const [formData, setFormData] = useState({
        memberName: '',
        membershipPlan: '',
        amount: '',
        paymentMode: '',
        notes: ''
    });

    const [errors, setErrors] = useState({});

    // Mock data for member-plan mapping
    const memberPlans = {
        'Rahul Sharma': 'Gold Monthly',
        'Vikram Malhotra': 'Platinum Annual',
        'Sneha Gupta': 'Silver Quarterly',
        'Amit Verma': 'Gold Monthly'
    };

    const members = Object.keys(memberPlans);

    useEffect(() => {
        if (formData.memberName) {
            setFormData(prev => ({
                ...prev,
                membershipPlan: memberPlans[formData.memberName] || ''
            }));
        }
    }, [formData.memberName]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        // Dynamic validation
        if (name === 'amount') {
            if (value && isNaN(value)) {
                setErrors(prev => ({ ...prev, amount: 'Amount must be numeric' }));
            } else {
                setErrors(prev => ({ ...prev, amount: '' }));
            }
        }
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.memberName) newErrors.memberName = 'Member is required';
        if (!formData.amount) newErrors.amount = 'Amount is required';
        if (formData.amount && isNaN(formData.amount)) newErrors.amount = 'Amount must be numeric';
        if (!formData.paymentMode) newErrors.paymentMode = 'Payment mode is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (validate()) {
            const result = await collectPayment(formData);
            if (result.success) {
                alert(result.message);
                setFormData({
                    memberName: '',
                    membershipPlan: '',
                    amount: '',
                    paymentMode: '',
                    notes: ''
                });
            } else {
                alert("Payment failed");
            }
        }
    };

    return (
        <div className="p-6 md:p-8 bg-gray-50 min-h-screen font-sans staffdashboard-collectpayment">
            <div className="mb-8">
                <h1 className="text-xl font-bold text-gray-900 tracking-tight">Collect Payment</h1>
                <p className="text-sm text-gray-500 mt-1">Record membership payments from members at the front desk.</p>
            </div>

            <div className="max-w-2xl">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <form onSubmit={handleSubmit} className="p-8">
                        <div className="space-y-6">
                            {/* Member Selection */}
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                                    <User size={16} className="text-indigo-500" />
                                    Member Name
                                </label>
                                <select
                                    name="memberName"
                                    className={`saas-select w-full h-11 px-4 rounded-xl border transition-all text-sm bg-gray-50/50 ${errors.memberName ? 'border-red-500' : 'border-gray-200 focus:ring-2 focus:ring-indigo-500'
                                        }`}
                                    value={formData.memberName}
                                    onChange={handleChange}
                                >
                                    <option value="">Select Member</option>
                                    {members.map(m => <option key={m} value={m}>{m}</option>)}
                                </select>
                                {errors.memberName && <p className="text-xs text-red-500 flex items-center gap-1"><AlertCircle size={12} /> {errors.memberName}</p>}
                            </div>

                            {/* Membership Plan (Read-only as it's auto-filled) */}
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                                    <CreditCard size={16} className="text-indigo-500" />
                                    Current Membership Plan
                                </label>
                                <input
                                    type="text"
                                    readOnly
                                    placeholder="Select a member to see plan"
                                    className="saas-input w-full h-11 px-4 rounded-xl border-gray-100 bg-gray-100/50 text-sm font-semibold text-gray-500 cursor-not-allowed"
                                    value={formData.membershipPlan}
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Amount */}
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                                        <IndianRupee size={16} className="text-indigo-500" />
                                        Amount Payable
                                    </label>
                                    <input
                                        type="text"
                                        name="amount"
                                        placeholder="0.00"
                                        className={`saas-input w-full h-11 px-4 rounded-xl border transition-all text-sm bg-gray-50/50 ${errors.amount ? 'border-red-500' : 'border-gray-200 focus:ring-2 focus:ring-indigo-500'
                                            }`}
                                        value={formData.amount}
                                        onChange={handleChange}
                                    />
                                    {errors.amount && <p className="text-xs text-red-500 flex items-center gap-1"><AlertCircle size={12} /> {errors.amount}</p>}
                                </div>

                                {/* Payment Mode */}
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                                        <Wallet size={16} className="text-indigo-500" />
                                        Payment Mode
                                    </label>
                                    <select
                                        name="paymentMode"
                                        className={`saas-select w-full h-11 px-4 rounded-xl border transition-all text-sm bg-gray-50/50 ${errors.paymentMode ? 'border-red-500' : 'border-gray-200 focus:ring-2 focus:ring-indigo-500'
                                            }`}
                                        value={formData.paymentMode}
                                        onChange={handleChange}
                                    >
                                        <option value="">Select Mode</option>
                                        <option value="Cash">Cash</option>
                                        <option value="Card">Card</option>
                                        <option value="UPI">UPI / Digital</option>
                                    </select>
                                    {errors.paymentMode && <p className="text-xs text-red-500 flex items-center gap-1"><AlertCircle size={12} /> {errors.paymentMode}</p>}
                                </div>
                            </div>

                            {/* Notes */}
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                                    <FileText size={16} className="text-indigo-500" />
                                    Transaction Notes (Optional)
                                </label>
                                <textarea
                                    name="notes"
                                    placeholder="Reference number, discount details, etc..."
                                    rows="3"
                                    className="saas-input w-full p-4 rounded-xl border-gray-200 focus:ring-2 focus:ring-indigo-500 transition-all text-sm bg-gray-50/50 resize-none"
                                    value={formData.notes}
                                    onChange={handleChange}
                                ></textarea>
                            </div>

                            {/* Submit Button */}
                            <div className="pt-4">
                                <button
                                    type="submit"
                                    className="w-full h-12 bg-green-500 hover:bg-green-600 text-white rounded-xl shadow-lg shadow-green-100 font-bold transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
                                >
                                    <CheckCircle size={18} />
                                    Collect Payment
                                </button>
                            </div>
                        </div>
                    </form>
                </div>

                {/* Secondary Help Card */}
                <div className="mt-6 p-4 bg-blue-50 border border-blue-100 rounded-xl flex gap-3">
                    <AlertCircle size={20} className="text-blue-500 shrink-0" />
                    <p className="text-xs text-blue-700 leading-relaxed font-medium">
                        Ensure the member's profile is updated after payment collection. Receipts are automatically generated and sent to the member's registered email/phone.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default CollectPayment;
