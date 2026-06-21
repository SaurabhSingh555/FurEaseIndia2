import React, { useState, useMemo } from 'react';
import { Order, supabase } from '../../supabase';
import { Search, Filter, ArrowUpDown, Download, Printer, Copy, Phone, MessageCircle, Trash2, CheckCircle2 } from 'lucide-react';

interface AdminOrdersProps {
  orders: Order[];
  onOrdersUpdated: () => void;
}

export const AdminOrders: React.FC<AdminOrdersProps> = ({ orders, onOrdersUpdated }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState<'date-desc' | 'date-asc' | 'amount-desc' | 'amount-asc'>('date-desc');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const statuses = ['All', 'New', 'Confirmed', 'Packed', 'Shipped', 'Delivered', 'Cancelled'];

  // Filter & Sort logic
  const filteredOrders = useMemo(() => {
    let list = orders.filter(o => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = 
        (o.customer_name && o.customer_name.toLowerCase().includes(q)) ||
        (o.mobile_number && o.mobile_number.toLowerCase().includes(q)) ||
        (o.city && o.city.toLowerCase().includes(q)) ||
        (o.product_name && o.product_name.toLowerCase().includes(q));
      
      const matchesStatus = statusFilter === 'All' || o.status === statusFilter;
      return matchesSearch && matchesStatus;
    });

    return list.sort((a, b) => {
      if (sortBy === 'date-desc') return new Date(b.order_date).getTime() - new Date(a.order_date).getTime();
      if (sortBy === 'date-asc') return new Date(a.order_date).getTime() - new Date(b.order_date).getTime();
      if (sortBy === 'amount-desc') return Number(b.total_amount) - Number(a.total_amount);
      if (sortBy === 'amount-asc') return Number(a.total_amount) - Number(b.total_amount);
      return 0;
    });
  }, [orders, searchQuery, statusFilter, sortBy]);

  // Status update
  const handleStatusChange = async (orderId: string, newStatus: any) => {
    setUpdatingId(orderId);
    try {
      const { error } = await supabase.from('orders').update({ status: newStatus }).eq('id', orderId);
      if (error) throw error;
      onOrdersUpdated();
    } catch (err: any) {
      console.error('Update status error:', err);
      alert('Failed to update status: ' + err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  // Delete order
  const handleDeleteOrder = async (orderId: string, customerName: string) => {
    if (!window.confirm(`Are you sure you want to delete the order for ${customerName}?`)) return;
    setUpdatingId(orderId);
    try {
      const { error } = await supabase.from('orders').delete().eq('id', orderId);
      if (error) throw error;
      onOrdersUpdated();
    } catch (err: any) {
      console.error('Delete order error:', err);
      alert('Failed to delete order: ' + err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  // Copy Address
  const handleCopyAddress = (order: Order) => {
    const fullAddress = `${order.customer_name}, ${order.address}, ${order.city}, ${order.state} - ${order.pincode} (Ph: ${order.mobile_number})`;
    navigator.clipboard.writeText(fullAddress);
    setCopiedId(order.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Export CSV
  const handleExportCSV = () => {
    if (filteredOrders.length === 0) {
      alert('No orders available to export.');
      return;
    }

    const headers = ['Order ID', 'Customer Name', 'Mobile Number', 'Address', 'City', 'State', 'Pincode', 'Product Name', 'Quantity', 'Payment Method', 'Total Amount', 'Status', 'Order Date'];
    const rows = filteredOrders.map(o => [
      o.id,
      `"${(o.customer_name || '').replace(/"/g, '""')}"`,
      o.mobile_number,
      `"${(o.address || '').replace(/"/g, '""')}"`,
      o.city,
      o.state,
      o.pincode,
      `"${(o.product_name || '').replace(/"/g, '""')}"`,
      o.quantity,
      o.payment_method,
      o.total_amount,
      o.status,
      o.order_date
    ]);

    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `furease_orders_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Print view
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Top Controls Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Orders Management
          </h2>
          <p className="text-slate-500 text-sm">
            Inspect customer delivery details, manage COD confirmation cycles, and export manifests.
          </p>
        </div>

        {/* Quick Action Bar */}
        <div className="flex items-center gap-3 flex-wrap">
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-4 py-2.5 rounded-2xl shadow-sm transition-all text-xs sm:text-sm"
          >
            <Download className="w-4 h-4 text-slate-600" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-4 py-2.5 rounded-2xl shadow-sm transition-all text-xs sm:text-sm"
          >
            <Printer className="w-4 h-4 text-slate-600" />
            <span>Print Manifest</span>
          </button>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-6 bg-slate-50 p-6 rounded-3xl border border-slate-100 shadow-sm">
        
        {/* Status Filtering Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 scrollbar-hide">
          <Filter className="w-4 h-4 text-slate-400 shrink-0 hidden sm:inline" />
          {statuses.map(st => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
                statusFilter === st
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        {/* Search & Sort Inputs */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
          {/* Search Bar */}
          <div className="relative w-full sm:w-72">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
              <Search className="w-4 h-4 text-slate-400" />
            </span>
            <input
              type="text"
              placeholder="Search customer, phone, city..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-2xl text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-sm"
            />
          </div>

          {/* Sort Dropdown */}
          <div className="relative w-full sm:w-auto">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
              <ArrowUpDown className="w-4 h-4 text-slate-400" />
            </span>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as any)}
              className="w-full pl-10 pr-8 py-2.5 bg-white border border-slate-200 rounded-2xl text-xs sm:text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-sm"
            >
              <option value="date-desc">Newest First</option>
              <option value="date-asc">Oldest First</option>
              <option value="amount-desc">Amount: High to Low</option>
              <option value="amount-asc">Amount: Low to High</option>
            </select>
          </div>
        </div>

      </div>

      {/* Orders List Table */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        {filteredOrders.length === 0 ? (
          <div className="text-center py-20 bg-slate-50 text-slate-500 text-sm font-medium">
            No orders match your filter/search criteria.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 font-bold text-xs uppercase tracking-wider">
                  <th className="py-4 px-6">Customer & Address</th>
                  <th className="py-4 px-6">Product & Amount</th>
                  <th className="py-4 px-6">Order Date</th>
                  <th className="py-4 px-6">Status</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {filteredOrders.map(order => {
                  const isUpdating = updatingId === order.id;
                  const isCopied = copiedId === order.id;

                  return (
                    <tr key={order.id} className={`hover:bg-slate-50/80 transition-colors ${isUpdating ? 'opacity-50' : ''}`}>
                      
                      {/* Customer Info */}
                      <td className="py-5 px-6 space-y-1 max-w-xs">
                        <div className="font-bold text-slate-900 text-base">{order.customer_name}</div>
                        <div className="text-xs text-slate-600 font-normal leading-relaxed">
                          {order.address}, {order.city}, {order.state} - {order.pincode}
                        </div>
                        <div className="text-xs text-amber-600 font-bold pt-1 flex items-center gap-3">
                          <span>Ph: {order.mobile_number}</span>
                          <span className="text-slate-300">•</span>
                          <span>{order.payment_method}</span>
                        </div>
                      </td>

                      {/* Product Info */}
                      <td className="py-5 px-6 space-y-1 max-w-xs">
                        <div className="font-bold text-slate-900 line-clamp-2">{order.product_name}</div>
                        <div className="text-xs text-slate-500">Quantity: <span className="font-bold text-slate-800">{order.quantity}</span></div>
                        <div className="text-base font-black text-slate-900 pt-1">₹{order.total_amount}</div>
                      </td>

                      {/* Order Date */}
                      <td className="py-5 px-6 text-xs text-slate-600 whitespace-nowrap">
                        <div className="font-bold text-slate-800">
                          {new Date(order.order_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </div>
                        <div className="text-slate-400">
                          {new Date(order.order_date).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </td>

                      {/* Status Dropdown */}
                      <td className="py-5 px-6 whitespace-nowrap">
                        <select
                          disabled={isUpdating}
                          value={order.status}
                          onChange={e => handleStatusChange(order.id, e.target.value)}
                          className={`py-2 px-4 rounded-full text-xs font-black tracking-wider uppercase border shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer ${
                            order.status === 'New' ? 'bg-amber-50 text-amber-900 border-amber-200' :
                            order.status === 'Confirmed' ? 'bg-blue-50 text-blue-900 border-blue-200' :
                            order.status === 'Packed' ? 'bg-purple-50 text-purple-900 border-purple-200' :
                            order.status === 'Shipped' ? 'bg-indigo-50 text-indigo-900 border-indigo-200' :
                            order.status === 'Delivered' ? 'bg-emerald-50 text-emerald-900 border-emerald-200' :
                            'bg-rose-50 text-rose-900 border-rose-200'
                          }`}
                        >
                          <option value="New">New</option>
                          <option value="Confirmed">Confirmed</option>
                          <option value="Packed">Packed</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>

                      {/* Quick Actions */}
                      <td className="py-5 px-6 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-1.5">
                          
                          {/* Copy Address */}
                          <button
                            onClick={() => handleCopyAddress(order)}
                            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors"
                            title="Copy Delivery Address"
                          >
                            {isCopied ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                          </button>

                          {/* Call Customer */}
                          <a
                            href={`tel:${order.mobile_number}`}
                            className="p-2 rounded-xl bg-slate-100 hover:bg-amber-100 text-slate-700 hover:text-amber-800 flex items-center justify-center transition-colors"
                            title="Call Customer"
                          >
                            <Phone className="w-4 h-4" />
                          </a>

                          {/* Open WhatsApp */}
                          <a
                            href={`https://wa.me/${order.mobile_number.replace(/[^\d+]/g, '')}?text=Hi%20${encodeURIComponent(order.customer_name)}%2C%20regarding%20your%20FurEase%20order%20for%20${encodeURIComponent(order.product_name)}`}
                            target="_blank"
                            rel="noreferrer"
                            className="p-2 rounded-xl bg-slate-100 hover:bg-emerald-100 text-slate-700 hover:text-emerald-800 flex items-center justify-center transition-colors"
                            title="Open WhatsApp Chat"
                          >
                            <MessageCircle className="w-4 h-4" />
                          </a>

                          {/* Delete Order */}
                          <button
                            onClick={() => handleDeleteOrder(order.id, order.customer_name)}
                            disabled={isUpdating}
                            className="p-2 rounded-xl bg-slate-100 hover:bg-rose-100 text-slate-700 hover:text-rose-700 flex items-center justify-center transition-colors ml-2"
                            title="Delete Order"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>

                        </div>
                      </td>

                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
};
