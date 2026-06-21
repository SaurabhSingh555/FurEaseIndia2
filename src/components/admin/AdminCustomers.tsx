import React, { useState, useMemo } from 'react';
import { Order } from '../../supabase';
import { Search, User, Phone, MapPin, Calendar, ExternalLink, X, ShoppingBag } from 'lucide-react';

interface AdminCustomersProps {
  orders: Order[];
}

interface CustomerSummary {
  mobileNumber: string;
  customerName: string;
  city: string;
  state: string;
  totalOrders: number;
  lifetimeValue: number;
  lastOrderDate: string;
  orders: Order[];
}

export const AdminCustomers: React.FC<AdminCustomersProps> = ({ orders }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'ltv-desc' | 'orders-desc' | 'recent-desc'>('ltv-desc');
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerSummary | null>(null);

  // Group orders into customers
  const customers = useMemo(() => {
    const map: Record<string, CustomerSummary> = {};

    orders.forEach(o => {
      if (!o.mobile_number) return;
      const phone = o.mobile_number;
      
      if (!map[phone]) {
        map[phone] = {
          mobileNumber: phone,
          customerName: o.customer_name || 'Anonymous Pet Parent',
          city: o.city || 'N/A',
          state: o.state || 'N/A',
          totalOrders: 0,
          lifetimeValue: 0,
          lastOrderDate: o.order_date,
          orders: []
        };
      }

      map[phone].orders.push(o);
      map[phone].totalOrders++;
      if (o.status !== 'Cancelled') {
        map[phone].lifetimeValue += Number(o.total_amount) || 0;
      }
      
      if (new Date(o.order_date) > new Date(map[phone].lastOrderDate)) {
        map[phone].lastOrderDate = o.order_date;
        // Keep most recent address details
        map[phone].customerName = o.customer_name || map[phone].customerName;
        map[phone].city = o.city || map[phone].city;
        map[phone].state = o.state || map[phone].state;
      }
    });

    return Object.values(map);
  }, [orders]);

  // Filter & Sort
  const filteredCustomers = useMemo(() => {
    let list = customers.filter(c => {
      const q = searchQuery.toLowerCase();
      return c.customerName.toLowerCase().includes(q) ||
             c.mobileNumber.toLowerCase().includes(q) ||
             c.city.toLowerCase().includes(q) ||
             c.state.toLowerCase().includes(q);
    });

    return list.sort((a, b) => {
      if (sortBy === 'ltv-desc') return b.lifetimeValue - a.lifetimeValue;
      if (sortBy === 'orders-desc') return b.totalOrders - a.totalOrders;
      if (sortBy === 'recent-desc') return new Date(b.lastOrderDate).getTime() - new Date(a.lastOrderDate).getTime();
      return 0;
    });
  }, [customers, searchQuery, sortBy]);

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Top Header */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm">
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Customer Directory & Profiles
        </h2>
        <p className="text-slate-500 text-sm mt-1">
          Auto-generated from order records. Inspect Lifetime Value (LTV) and repeat purchase behavior.
        </p>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50 p-6 rounded-3xl border border-slate-100 shadow-sm">
        
        {/* Search */}
        <div className="relative w-full sm:w-80">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
            <Search className="w-4 h-4 text-slate-400" />
          </span>
          <input
            type="text"
            placeholder="Search customer name, phone, city..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-2xl text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-sm"
          />
        </div>

        {/* Sort */}
        <div className="w-full sm:w-auto">
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value as any)}
            className="w-full sm:w-auto py-2.5 px-4 bg-white border border-slate-200 rounded-2xl text-xs sm:text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-sm"
          >
            <option value="ltv-desc">Sort by Lifetime Value (High to Low)</option>
            <option value="orders-desc">Sort by Total Orders (High to Low)</option>
            <option value="recent-desc">Sort by Last Order Date</option>
          </select>
        </div>

      </div>

      {/* Customers Table */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        {filteredCustomers.length === 0 ? (
          <div className="text-center py-20 bg-slate-50 text-slate-500 text-sm font-medium">
            No customers found matching your criteria.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 font-bold text-xs uppercase tracking-wider">
                  <th className="py-4 px-6">Customer Name</th>
                  <th className="py-4 px-6">Mobile Number</th>
                  <th className="py-4 px-6">Location</th>
                  <th className="py-4 px-6">Total Orders</th>
                  <th className="py-4 px-6">Lifetime Value</th>
                  <th className="py-4 px-6">Last Order</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {filteredCustomers.map(customer => (
                  <tr 
                    key={customer.mobileNumber}
                    onClick={() => setSelectedCustomer(customer)}
                    className="hover:bg-slate-50/80 transition-colors cursor-pointer group"
                  >
                    <td className="py-4 px-6 font-bold text-slate-900 group-hover:text-amber-600 transition-colors flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center font-bold">
                        <User className="w-5 h-5" />
                      </div>
                      <span>{customer.customerName}</span>
                    </td>
                    <td className="py-4 px-6 text-slate-600 font-semibold flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-slate-400" />
                      <span>{customer.mobileNumber}</span>
                    </td>
                    <td className="py-4 px-6 text-slate-600">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        <span>{customer.city}, {customer.state}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="bg-slate-100 text-slate-800 font-black text-xs px-3 py-1 rounded-full">
                        {customer.totalOrders} order{customer.totalOrders > 1 ? 's' : ''}
                      </span>
                    </td>
                    <td className="py-4 px-6 font-black text-slate-900 text-base">
                      ₹{customer.lifetimeValue}
                    </td>
                    <td className="py-4 px-6 text-xs text-slate-500 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      <span>{new Date(customer.lastOrderDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <button 
                        onClick={(e) => { e.stopPropagation(); setSelectedCustomer(customer); }} 
                        className="py-2 px-4 bg-slate-100 group-hover:bg-slate-900 group-hover:text-white text-slate-700 text-xs font-bold rounded-full transition-colors inline-flex items-center gap-1"
                      >
                        <span>Profile</span>
                        <ExternalLink className="w-3 h-3" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Customer Profile Modal */}
      {selectedCustomer && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl my-8 relative animate-scale-up border border-slate-100 p-6 sm:p-10 space-y-6">
            
            <button
              onClick={() => setSelectedCustomer(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-4 pb-6 border-b border-slate-100">
              <div className="w-16 h-16 rounded-full bg-slate-900 text-amber-400 flex items-center justify-center font-black text-2xl shadow-lg shrink-0">
                {selectedCustomer.customerName.charAt(0)}
              </div>
              <div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">{selectedCustomer.customerName}</h3>
                <p className="text-sm text-slate-500 flex items-center gap-4 mt-1">
                  <span>Ph: {selectedCustomer.mobileNumber}</span>
                  <span>•</span>
                  <span>{selectedCustomer.city}, {selectedCustomer.state}</span>
                </p>
              </div>
            </div>

            {/* Metrics Strip */}
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl">
                <span className="block text-xs font-extrabold text-amber-800 uppercase mb-1">Lifetime Value</span>
                <span className="text-2xl font-black text-amber-900">₹{selectedCustomer.lifetimeValue}</span>
              </div>
              <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl">
                <span className="block text-xs font-extrabold text-slate-600 uppercase mb-1">Total Orders</span>
                <span className="text-2xl font-black text-slate-900">{selectedCustomer.totalOrders}</span>
              </div>
            </div>

            {/* Order History */}
            <div className="space-y-3">
              <h4 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-amber-500" />
                <span>Customer Order History</span>
              </h4>

              <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
                {selectedCustomer.orders.map(order => (
                  <div key={order.id} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <h5 className="font-bold text-slate-900 text-sm">{order.product_name}</h5>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Qty: {order.quantity} • {order.address}
                      </p>
                      <span className="text-xs text-slate-400 block mt-1">
                        Ordered on {new Date(order.order_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-200">
                      <span className="text-base font-black text-slate-900">₹{order.total_amount}</span>
                      <span className={`px-3 py-1 rounded-full text-xs font-extrabold ${
                        order.status === 'New' ? 'bg-amber-100 text-amber-900' :
                        order.status === 'Confirmed' ? 'bg-blue-100 text-blue-900' :
                        order.status === 'Delivered' ? 'bg-emerald-100 text-emerald-900' :
                        order.status === 'Cancelled' ? 'bg-rose-100 text-rose-900' :
                        'bg-purple-100 text-purple-900'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <a
                href={`https://wa.me/${selectedCustomer.mobileNumber.replace(/[^\d+]/g, '')}?text=Hi%20${encodeURIComponent(selectedCustomer.customerName)}%2C%20greeting%20from%20FurEase%20India`}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm rounded-full shadow transition-all flex items-center gap-2"
              >
                <span>WhatsApp Customer</span>
              </a>

              <button
                onClick={() => setSelectedCustomer(null)}
                className="px-8 py-3 bg-slate-900 hover:bg-slate-800 text-white font-black text-xs sm:text-sm rounded-full shadow transition-all"
              >
                Close Profile
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
