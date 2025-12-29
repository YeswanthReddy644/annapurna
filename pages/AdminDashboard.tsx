
import React, { useState, useEffect } from 'react';
import { MenuItem, Order } from '../types';
import { storage } from '../services/storage';

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'MENU' | 'ORDERS'>('MENU');
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [editingItem, setEditingItem] = useState<Partial<MenuItem> | null>(null);

  useEffect(() => {
    setMenu(storage.getMenu());
    setOrders(storage.getOrders());
  }, []);

  const handleSaveItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;

    let updatedMenu;
    if (editingItem.id) {
      updatedMenu = menu.map(item => item.id === editingItem.id ? { ...item, ...editingItem } as MenuItem : item);
    } else {
      const newItem = {
        ...editingItem,
        id: Math.random().toString(36).substr(2, 9),
        available: true,
        imageUrl: `https://picsum.photos/seed/${editingItem.name}/400/300`
      } as MenuItem;
      updatedMenu = [...menu, newItem];
    }

    setMenu(updatedMenu);
    storage.saveMenu(updatedMenu);
    setEditingItem(null);
  };

  const handleDeleteItem = (id: string) => {
    const updatedMenu = menu.filter(item => item.id !== id);
    setMenu(updatedMenu);
    storage.saveMenu(updatedMenu);
  };

  const toggleAvailability = (id: string) => {
    const updatedMenu = menu.map(item => item.id === id ? { ...item, available: !item.available } : item);
    setMenu(updatedMenu);
    storage.saveMenu(updatedMenu);
  };

  const markOrderComplete = (order: Order) => {
    const updatedOrder: Order = { ...order, status: 'COMPLETED' };
    storage.updateOrder(updatedOrder);
    setOrders(storage.getOrders());
  };

  const downloadOrdersPDF = () => {
    // CSV output for orders
    const headers = ['Order ID', 'Customer', 'Phone', 'Total', 'Payment', 'Date', 'Status'];
    const rows = orders.map(o => [
      o.id, 
      o.customerName, 
      o.phone, 
      `₹${o.totalAmount}`, 
      o.paymentMode, 
      new Date(o.timestamp).toLocaleDateString(),
      o.status
    ]);
    
    const content = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `Annapurna_Orders_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Management</h1>
          <p className="text-gray-500">Manage your menu items and track incoming orders.</p>
        </div>
        <div className="flex bg-gray-100 p-1 rounded-xl">
          <button
            onClick={() => setActiveTab('MENU')}
            className={`px-6 py-2 rounded-lg font-medium transition-all ${activeTab === 'MENU' ? 'bg-white shadow text-orange-600' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Manage Menu
          </button>
          <button
            onClick={() => setActiveTab('ORDERS')}
            className={`px-6 py-2 rounded-lg font-medium transition-all ${activeTab === 'ORDERS' ? 'bg-white shadow text-orange-600' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Orders ({orders.filter(o => o.status === 'PENDING').length} Pending)
          </button>
        </div>
      </div>

      {activeTab === 'MENU' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="px-6 py-4 text-sm font-semibold text-gray-600">Item</th>
                    <th className="px-6 py-4 text-sm font-semibold text-gray-600">Price</th>
                    <th className="px-6 py-4 text-sm font-semibold text-gray-600">Status</th>
                    <th className="px-6 py-4 text-sm font-semibold text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {menu.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img src={item.imageUrl} className="w-12 h-12 rounded-lg object-cover" alt={item.name} />
                          <div>
                            <p className="font-semibold text-gray-900">{item.name}</p>
                            <p className="text-xs text-gray-500">{item.category}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-medium text-gray-900">₹{item.price}</td>
                      <td className="px-6 py-4">
                        <button 
                          onClick={() => toggleAvailability(item.id)}
                          className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${item.available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}
                        >
                          {item.available ? 'Available' : 'Sold Out'}
                        </button>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button 
                            onClick={() => setEditingItem(item)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          >
                            ✏️
                          </button>
                          <button 
                            onClick={() => handleDeleteItem(item.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            🗑️
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-fit sticky top-24">
            <h3 className="text-xl font-bold text-gray-900 mb-6">
              {editingItem?.id ? 'Edit Menu Item' : 'Add New Item'}
            </h3>
            <form onSubmit={handleSaveItem} className="space-y-4">
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">Item Name</label>
                <input
                  required
                  type="text"
                  value={editingItem?.name || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="e.g., Vegetable Pulav"
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">Price (₹)</label>
                <input
                  required
                  type="number"
                  value={editingItem?.price || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, price: Number(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="0.00"
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">Category</label>
                <select
                  required
                  value={editingItem?.category || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="">Select Category</option>
                  <option value="Meals">Meals</option>
                  <option value="Breakfast">Breakfast</option>
                  <option value="Veg Curry">Veg Curry</option>
                  <option value="Non-Veg">Non-Veg</option>
                  <option value="Desserts">Desserts</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">Description</label>
                <textarea
                  required
                  value={editingItem?.description || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-orange-500 min-h-[100px]"
                  placeholder="Describe the dish..."
                ></textarea>
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-grow bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 rounded-xl transition-all"
                >
                  {editingItem?.id ? 'Update Item' : 'Add to Menu'}
                </button>
                {editingItem && (
                  <button
                    type="button"
                    onClick={() => setEditingItem(null)}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-600 px-6 py-3 rounded-xl transition-all"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold text-gray-900">Customer Orders</h3>
            <button
              onClick={downloadOrdersPDF}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-xl font-medium transition-all flex items-center gap-2"
            >
              📥 Download Summary (CSV)
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {orders.length === 0 ? (
              <div className="col-span-full py-20 text-center bg-white rounded-3xl border border-dashed border-gray-200">
                <span className="text-5xl block mb-4">📜</span>
                <p className="text-gray-400">No orders received yet.</p>
              </div>
            ) : (
              orders.map((order) => (
                <div key={order.id} className={`bg-white p-6 rounded-2xl shadow-sm border transition-all ${order.status === 'COMPLETED' ? 'opacity-60 border-gray-100 grayscale' : 'border-orange-100 shadow-orange-50'}`}>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="font-bold text-lg text-gray-900">{order.customerName}</h4>
                      <p className="text-xs text-gray-400">{new Date(order.timestamp).toLocaleString()}</p>
                    </div>
                    <span className={`text-xs font-bold px-2 py-1 rounded ${order.status === 'COMPLETED' ? 'bg-gray-100 text-gray-500' : 'bg-orange-100 text-orange-700'}`}>
                      {order.status === 'COMPLETED' ? 'COMPLETED' : `PENDING #${order.id.slice(-4)}`}
                    </span>
                  </div>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <span>📞</span> {order.phone}
                    </div>
                    <div className="flex items-start gap-2 text-sm text-gray-600">
                      <span>📍</span> {order.address}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600 font-medium">
                      <span>💳</span> Payment: {order.paymentMode}
                    </div>
                  </div>

                  <div className="border-t border-gray-100 pt-4 mb-4">
                    <p className="text-xs font-bold text-gray-400 uppercase mb-2">Order Items</p>
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-sm py-1">
                        <span className="text-gray-700">{item.quantity}x {item.name}</span>
                        <span className="text-gray-900 font-medium">₹{item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center border-t border-gray-100 pt-4">
                    <span className="text-lg font-bold text-gray-900">Total: ₹{order.totalAmount}</span>
                    {order.status === 'PENDING' && (
                      <button 
                        onClick={() => markOrderComplete(order)}
                        className="bg-orange-500 hover:bg-orange-600 text-white text-sm px-4 py-2 rounded-lg font-bold transition-colors shadow-sm"
                      >
                        Mark as Complete
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
