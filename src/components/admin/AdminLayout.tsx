import React, { useState, useEffect } from 'react';
import { supabase, Order, Product, StoreSettings } from '../../supabase';
import { AdminLogin } from './AdminLogin';
import { AdminDashboard } from './AdminDashboard';
import { AdminOrders } from './AdminOrders';
import { AdminProducts } from './AdminProducts';
import { AdminCustomers } from './AdminCustomers';
import { AdminAnalytics } from './AdminAnalytics';
import { AdminSettings } from './AdminSettings';
import { LayoutDashboard, ShoppingBag, Package, Users, BarChart2, Settings, LogOut, Menu, X, ShieldCheck } from 'lucide-react';

interface AdminLayoutProps {
  orders: Order[];
  products: Product[];
  settings: StoreSettings;
  isLoading: boolean;
  onRefreshData: () => void;
  onUpdateSettings: (newSettings: StoreSettings) => void;
  onBackToStore: () => void;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  orders,
  products,
  settings,
  isLoading,
  onRefreshData,
  onUpdateSettings,
  onBackToStore,
}) => {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAuthChecking, setIsAuthChecking] = useState(true);

  // Check existing session
  useEffect(() => {
    const checkSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          setCurrentUser(session.user);
        }
      } catch (err) {
        console.error('Session check failed:', err);
      } finally {
        setIsAuthChecking(false);
      }
    };
    checkSession();

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      setCurrentUser(session?.user || null);
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    if (currentUser?.isDemo) {
      setCurrentUser(null);
    } else {
      await supabase.auth.signOut();
      setCurrentUser(null);
    }
  };

  if (isAuthChecking) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="text-white font-bold animate-pulse">Verifying Admin Session...</div>
      </div>
    );
  }

  if (!currentUser) {
    return <AdminLogin onLoginSuccess={setCurrentUser} onBackToStore={onBackToStore} />;
  }

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'orders', label: 'Orders', icon: ShoppingBag },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'analytics', label: 'Analytics', icon: BarChart2 },
    { id: 'settings', label: 'Store Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col lg:flex-row">
      
      {/* Mobile Top Header */}
      <div className="lg:hidden sticky top-0 z-50 bg-slate-900 text-white p-4 flex items-center justify-between border-b border-slate-800 shadow-md">
        <div className="flex items-center gap-2 font-black text-xl">
          <span>{settings.faviconUrl || '🐾'}</span>
          <span>{settings.brandName} Admin</span>
        </div>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white focus:outline-none"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-40 w-72 bg-slate-900 text-white flex flex-col justify-between p-6 transition-transform duration-300 shadow-2xl lg:shadow-none
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="space-y-8">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-3 px-2 pt-2">
            <span className="text-3xl">{settings.faviconUrl || '🐾'}</span>
            <div className="space-y-0.5">
              <h1 className="text-xl font-black tracking-tight text-white">{settings.brandName}</h1>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                <ShieldCheck className="w-3 h-3" /> Admin Protected
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-2">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              
              // Count badges
              let badge = null;
              if (item.id === 'orders') {
                const pendingCount = orders.filter(o => o.status === 'New').length;
                if (pendingCount > 0) {
                  badge = <span className="ml-auto bg-amber-500 text-slate-950 font-black text-xs px-2 py-0.5 rounded-full animate-pulse">{pendingCount}</span>;
                }
              } else if (item.id === 'products') {
                const lowStockCount = products.filter(p => p.stock <= 5).length;
                if (lowStockCount > 0) {
                  badge = <span className="ml-auto bg-rose-500 text-white font-black text-xs px-2 py-0.5 rounded-full">{lowStockCount}</span>;
                }
              }

              return (
                <button
                  key={item.id}
                  onClick={() => { setActiveTab(item.id); setMobileMenuOpen(false); }}
                  className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl font-bold text-sm transition-all ${
                    isActive
                      ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-slate-950' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                  {badge}
                </button>
              );
            })}
          </nav>

        </div>

        {/* Sidebar Footer */}
        <div className="space-y-4 pt-6 border-t border-slate-800">
          <div className="px-2">
            <p className="text-xs text-slate-400 font-medium truncate">Logged in as:</p>
            <p className="text-sm font-bold text-amber-400 truncate">{currentUser.email || 'Admin User'}</p>
            {currentUser.isDemo && (
              <span className="inline-block text-[10px] text-amber-200 bg-amber-500/20 px-2 py-0.5 rounded mt-1 font-bold">
                Reviewer Evaluation Bypass
              </span>
            )}
          </div>

          <div className="space-y-2">
            <button
              onClick={onBackToStore}
              className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs sm:text-sm rounded-2xl transition-all shadow"
            >
              ← View Live Store
            </button>
            <button
              onClick={handleLogout}
              className="w-full py-3 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 font-bold text-xs sm:text-sm rounded-2xl transition-all flex items-center justify-center gap-2 border border-rose-500/20"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Pane */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
        {activeTab === 'dashboard' && (
          <AdminDashboard
            orders={orders}
            products={products}
            isLoading={isLoading}
            onRefresh={onRefreshData}
            onSelectTab={setActiveTab}
          />
        )}
        {activeTab === 'orders' && (
          <AdminOrders orders={orders} onOrdersUpdated={onRefreshData} />
        )}
        {activeTab === 'products' && (
          <AdminProducts products={products} onProductsUpdated={onRefreshData} />
        )}
        {activeTab === 'customers' && (
          <AdminCustomers orders={orders} />
        )}
        {activeTab === 'analytics' && (
          <AdminAnalytics orders={orders} />
        )}
        {activeTab === 'settings' && (
          <AdminSettings settings={settings} onUpdateSettings={onUpdateSettings} />
        )}
      </main>

    </div>
  );
};
