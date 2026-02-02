import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Filter, Package, ShoppingBag } from 'lucide-react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { PRODUCTS } from './mockData';

const AllProducts = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredData = PRODUCTS.filter(row => 
    row.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    row.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns = [
    { header: 'Product Name', accessor: 'name', render: (row) => (
        <div>
            <p className="font-medium text-slate-900 dark:text-white">{row.name}</p>
            <p className="text-xs text-slate-500">SKU: {row.sku}</p>
        </div>
    )},
    { header: 'Category', accessor: 'category' },
    { header: 'Price', accessor: 'price' },
    { header: 'Stock Level', accessor: 'stock', render: (row) => (
        <span className={`font-semibold ${row.stock === 0 ? 'text-red-500' : row.stock < 20 ? 'text-orange-500' : 'text-slate-700 dark:text-slate-300'}`}>
            {row.stock} units
        </span>
    )},
    { header: 'Status', accessor: 'status', render: (row) => (
        <span className={`text-xs px-2 py-1 rounded-full font-semibold
            ${row.status === 'In Stock' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 
              row.status === 'Low Stock' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' :
              'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
            }`}>
            {row.status}
        </span>
    )},
  ];

  const actions = (row) => (
    <div className="flex justify-end gap-2">
       <Button size="sm" variant="ghost">Edit</Button>
    </div>
  );

  return (
    <div className="space-y-6 animate-in fade-in zoom-in duration-300">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
             <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                <ShoppingBag className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">All Products</h1>
                <p className="text-slate-500 dark:text-slate-400 mt-1">Manage shop inventory and pricing</p>
            </div>
        </div>
        <Button onClick={() => navigate('/inventory/add')} icon={Plus}>Add Product</Button>
      </div>

      <Card>
        <div className="flex flex-col sm:flex-row gap-4 mb-6 items-center">
             <div className="flex-1 max-w-sm">
                <Input 
                    placeholder="Search products..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    icon={Search}
                />
             </div>
             <div className="flex gap-2 w-full sm:w-auto">
                 <Button variant="outline" icon={Filter}>Category</Button>
                 <Button variant="outline" icon={Package}>Stock Status</Button>
             </div>
        </div>

        <Table 
            columns={columns} 
            data={filteredData}
            actions={actions}
        />
      </Card>
    </div>
  );
};

export default AllProducts;
