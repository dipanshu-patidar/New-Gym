import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, UploadCloud, Package, AlertCircle, ShoppingBag } from 'lucide-react';
import Card from '../../components/Card';
import Input from '../../components/Input';
import Select from '../../components/Select';
import Button from '../../components/Button';
import { CATEGORIES } from './mockData';
import { addProduct } from '../../api/branchAdminApi';

const AddProduct = () => {
    const navigate = useNavigate();
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        sku: '',
        category: '',
        sellingPrice: '',
        costPrice: '',
        stock: '',
        threshold: '10',
        allowBackorders: false,
        description: ''
    });

    const handleCreate = async (e) => {
        e.preventDefault();
        if (!formData.name || !formData.sku || !formData.category) {
            alert("Please fill in all required fields (Product Name, SKU, Category)");
            return;
        }

        setSaving(true);
        try {
            const response = await addProduct(formData);
            if (response.success) {
                alert("Product created and added to inventory!");
                navigate('/inventory/all');
            }
        } catch (error) {
            alert("Failed to create product");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6 pb-12 animate-in fade-in zoom-in duration-300">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="!p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-all">
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Add New Product</h1>
                        <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm font-medium">Create a new item in the inventory</p>
                    </div>
                </div>
                <div className="hidden sm:flex items-center gap-2 text-purple-600 bg-purple-50 dark:bg-purple-900/20 px-3 py-1.5 rounded-full border border-purple-100 dark:border-purple-900/50">
                    <Package className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-widest">Inventory V2</span>
                </div>
            </div>

            <form onSubmit={handleCreate} className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-6">
                        <Card title="Product Details" className="shadow-sm">
                            <div className="space-y-4">
                                <Input 
                                    label="Product Name *" 
                                    placeholder="e.g. Whey Protein Isolate" 
                                    value={formData.name}
                                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                                    icon={ShoppingBag}
                                    required
                                />
                                <div className="grid md:grid-cols-2 gap-6">
                                    <Input 
                                        label="SKU *" 
                                        placeholder="e.g. SUP-001" 
                                        value={formData.sku}
                                        onChange={(e) => setFormData({...formData, sku: e.target.value})}
                                        required
                                    />
                                    <Select 
                                        label="Category *" 
                                        options={CATEGORIES} 
                                        placeholder="Select Category" 
                                        value={formData.category}
                                        onChange={(val) => setFormData({...formData, category: val})}
                                    />
                                </div>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <Input 
                                        label="Selling Price ($)" 
                                        type="number" 
                                        placeholder="0.00" 
                                        value={formData.sellingPrice}
                                        onChange={(e) => setFormData({...formData, sellingPrice: e.target.value})}
                                    />
                                    <Input 
                                        label="Cost Price ($)" 
                                        type="number" 
                                        placeholder="0.00" 
                                        value={formData.costPrice}
                                        onChange={(e) => setFormData({...formData, costPrice: e.target.value})}
                                    />
                                </div>
                            </div>
                        </Card>

                        <Card title="Inventory Management" className="shadow-sm">
                            <div className="grid md:grid-cols-2 gap-6">
                                <Input 
                                    label="Initial Stock Level" 
                                    type="number" 
                                    placeholder="0" 
                                    value={formData.stock}
                                    onChange={(e) => setFormData({...formData, stock: e.target.value})}
                                />
                                <Input 
                                    label="Low Stock Alert Threshold" 
                                    type="number" 
                                    placeholder="10" 
                                    value={formData.threshold}
                                    onChange={(e) => setFormData({...formData, threshold: e.target.value})}
                                />
                            </div>
                            <div className="mt-4 p-4 bg-slate-50 dark:bg-neutral-900 rounded-xl border border-slate-100 dark:border-neutral-800">
                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input 
                                        type="checkbox" 
                                        className="w-5 h-5 rounded border-slate-300 text-[#8e68e5] focus:ring-[#8e68e5] cursor-pointer" 
                                        checked={formData.allowBackorders}
                                        onChange={(e) => setFormData({...formData, allowBackorders: e.target.checked})}
                                    />
                                    <div>
                                        <p className="text-sm font-bold text-slate-800 dark:text-white leading-none">Allow Backorders</p>
                                        <p className="text-xs text-slate-500 mt-1">Allow customers to purchase even if stock is zero</p>
                                    </div>
                                </label>
                            </div>
                        </Card>
                    </div>

                    <div className="space-y-6">
                        <Card title="Product Image" className="shadow-sm">
                            <div className="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:bg-[#8e68e5]/5 hover:border-[#8e68e5]/40 transition-all cursor-pointer group">
                                <div className="p-4 bg-slate-50 dark:bg-slate-800 group-hover:bg-[#8e68e5]/10 rounded-2xl mb-4 transition-colors">
                                    <UploadCloud className="w-8 h-8 text-slate-400 group-hover:text-[#8e68e5] transition-colors" />
                                </div>
                                <p className="text-sm font-bold text-slate-900 dark:text-white">Click to upload image</p>
                                <p className="text-xs text-slate-500 mt-1 px-4 leading-relaxed">SVG, PNG, JPG or GIF (max. 2MB)</p>
                            </div>
                        </Card>

                        <Card title="Description" className="shadow-sm">
                            <textarea 
                                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm p-4 focus:outline-none focus:ring-2 focus:ring-[#8e68e5]/30 focus:border-[#8e68e5] transition-all min-h-[150px] resize-none"
                                placeholder="Enter highlighting features, ingredients, or usage instructions..."
                                value={formData.description}
                                onChange={(e) => setFormData({...formData, description: e.target.value})}
                            ></textarea>
                            <div className="flex items-start gap-2 mt-4 text-xs text-slate-500">
                                <AlertCircle className="w-4 h-4 mt-0.5 text-blue-500 shrink-0" />
                                <p>Comprehensive descriptions help staff understand product benefits when talking to members.</p>
                            </div>
                        </Card>
                    </div>
                </div>

                <div className="flex items-center justify-end gap-3 pt-6 border-t border-slate-200 dark:border-slate-700">
                    <Button variant="ghost" onClick={() => navigate(-1)} disabled={saving}>Cancel</Button>
                    <Button 
                        type="submit"
                        variant="primary"
                        icon={Save} 
                        isLoading={saving}
                        className="px-10 shadow-lg shadow-[#8e68e5]/20"
                    >
                        Create Product
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default AddProduct;
