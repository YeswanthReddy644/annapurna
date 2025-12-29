
import React, { useState, useEffect } from 'react';
import { MenuItem, Order, OrderItem, User } from '../types';
import { storage } from '../services/storage';
import { WHATSAPP_NUMBER } from '../constants';

interface UserDashboardProps {
  user: User;
}

const UserDashboard: React.FC<UserDashboardProps> = ({ user }) => {
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    altPhone: '',
    address: '',
    paymentMode: 'CASH' as 'CASH' | 'ONLINE'
  });

  useEffect(() => {
    setMenu(storage.getMenu().filter(item => item.available));
  }, []);

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.menuItemId === item.id);
      if (existing) {
        return prev.map(i => i.menuItemId === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { menuItemId: item.id, name: item.name, price: item.price, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => prev.filter(i => i.menuItemId !== itemId));
  };

  const updateQuantity = (itemId: string, delta: number) => {
    setCart(prev => prev.map(i => {
      if (i.menuItemId === itemId) {
        const newQty = Math.max(1, i.quantity + delta);
        return { ...i, quantity: newQty };
      }
      return i;
    }));
  };

  const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const newOrder: Order = {
      id: 'ORD' + Math.random().toString(36).substr(2, 6).toUpperCase(),
      customerName: formData.name,
      phone: formData.phone,
      altPhone: formData.altPhone,
      address: formData.address,
      paymentMode: formData.paymentMode,
      items: cart,
      totalAmount,
      timestamp: new Date().toISOString(),
      status: 'PENDING'
    };

    // 1. Save to Admin Dashboard (LocalStorage)
    storage.saveOrder(newOrder);

    // 2. Send to WhatsApp
    const orderItemsText = cart.map(i => `- ${i.quantity}x ${i.name} (₹${i.price * i.quantity})`).join('\n');
    const waMessage = `*NEW ORDER - ANNAPURNA HOMELY FOOD*\n` +
      `--------------------------------\n` +
      `*Order ID:* ${newOrder.id}\n` +
      `*Customer:* ${newOrder.customerName}\n` +
      `*Phone:* ${newOrder.phone}\n` +
      `*Alt Phone:* ${newOrder.altPhone || 'N/A'}\n` +
      `*Address:* ${newOrder.address}\n` +
      `*Payment:* ${newOrder.paymentMode}\n\n` +
      `*Items:*\n${orderItemsText}\n\n` +
      `*TOTAL AMOUNT: ₹${totalAmount}*\n` +
      `--------------------------------\n` +
      `Please confirm the order.`;

    const encodedMessage = encodeURIComponent(waMessage);
    window.open(`https://wa.me/91${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');

    // Reset
    setCart([]);
    setShowOrderForm(false);
    alert('Order placed successfully! Redirecting to WhatsApp for confirmation.');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Today's Homely Menu</h1>
          <p className="text-gray-500">Freshly prepared, just like home.</p>
        </div>
        {cart.length > 0 && (
          <button
            onClick={() => setShowOrderForm(true)}
            className="w-full md:w-auto bg-orange-600 text-white px-8 py-3 rounded-xl font-bold flex items-center justify-center gap-3 animate-bounce shadow-xl shadow-orange-200"
          >
            🛒 View Cart ({cart.length}) • ₹{totalAmount}
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {menu.map(item => (
          <div key={item.id} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all group">
            <div className="h-48 overflow-hidden relative">
              <img 
                src={item.imageUrl} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                alt={item.name} 
              />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-orange-600 font-bold">
                ₹{item.price}
              </div>
            </div>
            <div className="p-6">
              <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">{item.category}</span>
              <h3 className="text-xl font-bold text-gray-900 mb-2 mt-1">{item.name}</h3>
              <p className="text-gray-500 text-sm mb-6 line-clamp-2">{item.description}</p>
              
              {cart.find(i => i.menuItemId === item.id) ? (
                <div className="flex items-center justify-between bg-orange-50 rounded-xl p-1">
                  <button 
                    onClick={() => updateQuantity(item.id, -1)}
                    className="w-10 h-10 flex items-center justify-center bg-white rounded-lg shadow-sm text-orange-600 font-bold"
                  >
                    -
                  </button>
                  <span className="font-bold text-orange-700">
                    {cart.find(i => i.menuItemId === item.id)?.quantity}
                  </span>
                  <button 
                    onClick={() => updateQuantity(item.id, 1)}
                    className="w-10 h-10 flex items-center justify-center bg-white rounded-lg shadow-sm text-orange-600 font-bold"
                  >
                    +
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => addToCart(item)}
                  className="w-full bg-gray-900 hover:bg-orange-600 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
                >
                  Add to Cart
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Order Modal */}
      {showOrderForm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center px-4 py-8">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowOrderForm(false)}></div>
          <div className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-y-auto max-h-full">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Checkout</h2>
                <button onClick={() => setShowOrderForm(false)} className="text-gray-400 hover:text-gray-600 text-2xl">×</button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <h3 className="font-bold text-gray-800 border-b pb-2">Delivery Details</h3>
                  <div className="space-y-4">
                    <input
                      required
                      type="text"
                      placeholder="Full Name"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-orange-500"
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                    <input
                      required
                      type="tel"
                      placeholder="Primary Phone Number"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-orange-500"
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                    <input
                      type="tel"
                      placeholder="Alternate Phone (Optional)"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-orange-500"
                      onChange={(e) => setFormData({ ...formData, altPhone: e.target.value })}
                    />
                    <textarea
                      required
                      placeholder="Full Delivery Address"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-orange-500 min-h-[100px]"
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    ></textarea>
                    <div>
                      <label className="text-sm font-bold text-gray-500 uppercase block mb-3">Payment Mode</label>
                      <div className="flex gap-4">
                        <label className="flex-1 flex items-center justify-center gap-2 p-3 border-2 rounded-xl cursor-pointer transition-all border-gray-100 peer-checked:border-orange-500 has-[:checked]:border-orange-500 has-[:checked]:bg-orange-50">
                          <input type="radio" name="payment" value="CASH" defaultChecked onChange={() => setFormData({...formData, paymentMode: 'CASH'})} className="accent-orange-600" />
                          <span className="font-bold">Cash on Delivery</span>
                        </label>
                        <label className="flex-1 flex items-center justify-center gap-2 p-3 border-2 rounded-xl cursor-pointer transition-all border-gray-100 has-[:checked]:border-orange-500 has-[:checked]:bg-orange-50">
                          <input type="radio" name="payment" value="ONLINE" onChange={() => setFormData({...formData, paymentMode: 'ONLINE'})} className="accent-orange-600" />
                          <span className="font-bold">Online Pay</span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 p-6 rounded-2xl flex flex-col h-full">
                  <h3 className="font-bold text-gray-800 mb-4">Your Order</h3>
                  <div className="flex-grow space-y-3 overflow-y-auto max-h-[300px] mb-4 pr-2">
                    {cart.map(item => (
                      <div key={item.menuItemId} className="flex justify-between items-center text-sm">
                        <div className="flex items-center gap-2">
                          <span className="bg-orange-100 text-orange-600 w-6 h-6 rounded flex items-center justify-center text-xs font-bold">{item.quantity}</span>
                          <span className="text-gray-700 font-medium">{item.name}</span>
                        </div>
                        <span className="text-gray-900 font-bold">₹{item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-gray-200 pt-4 space-y-2">
                    <div className="flex justify-between text-gray-500 text-sm">
                      <span>Subtotal</span>
                      <span>₹{totalAmount}</span>
                    </div>
                    <div className="flex justify-between text-gray-500 text-sm">
                      <span>Delivery</span>
                      <span className="text-green-600 font-bold">FREE</span>
                    </div>
                    <div className="flex justify-between items-center pt-2 text-xl font-extrabold text-gray-900">
                      <span>Total</span>
                      <span>₹{totalAmount}</span>
                    </div>
                  </div>
                  <button
                    onClick={handleSubmitOrder}
                    disabled={!formData.name || !formData.phone || !formData.address}
                    className="w-full mt-6 bg-orange-600 hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-orange-100"
                  >
                    Send Request via WhatsApp
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDashboard;
