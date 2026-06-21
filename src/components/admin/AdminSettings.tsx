import React, { useState } from 'react';
import { StoreSettings } from '../../supabase';
import { Save, CheckCircle2, Settings2, Share2, Shield, Globe } from 'lucide-react';

interface AdminSettingsProps {
  settings: StoreSettings;
  onUpdateSettings: (newSettings: StoreSettings) => void;
}

export const AdminSettings: React.FC<AdminSettingsProps> = ({ settings, onUpdateSettings }) => {
  const [formState, setFormState] = useState<StoreSettings>(settings);
  const [successMsg, setSuccessMsg] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings(formState);
    setSuccessMsg(true);
    setTimeout(() => setSuccessMsg(false), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormState(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormState(prev => ({ ...prev, [name]: value }));
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Store Settings & Preferences
          </h2>
          <p className="text-slate-500 text-sm">
            Dynamically configure brand identity, Meta Ads copy, COD thresholds, and legal policies.
          </p>
        </div>

        {successMsg && (
          <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold animate-fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Settings saved & synced live!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Brand & Hero Identity */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
          <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2 border-b border-slate-100 pb-4">
            <Settings2 className="w-5 h-5 text-amber-500" />
            <span>Brand Identity & Landing Page Hero</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Brand Name *</label>
              <input
                type="text"
                name="brandName"
                required
                value={formState.brandName}
                onChange={handleChange}
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Logo Text / Icon *</label>
              <input
                type="text"
                name="logoText"
                required
                value={formState.logoText}
                onChange={handleChange}
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Favicon Emoji *</label>
              <input
                type="text"
                name="faviconUrl"
                required
                value={formState.faviconUrl}
                onChange={handleChange}
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">Hero Main Headline *</label>
            <input
              type="text"
              name="heroText"
              required
              value={formState.heroText}
              onChange={handleChange}
              className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">Hero Subtext *</label>
            <textarea
              name="heroSubText"
              required
              rows={2}
              value={formState.heroSubText}
              onChange={handleChange}
              className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">Promotional Banner Text *</label>
            <input
              type="text"
              name="bannerText"
              required
              value={formState.bannerText}
              onChange={handleChange}
              className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>
        </div>

        {/* Support & Logistics */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
          <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2 border-b border-slate-100 pb-4">
            <Shield className="w-5 h-5 text-emerald-500" />
            <span>Support Channels & Logistics Fees</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">WhatsApp Number *</label>
              <input
                type="text"
                name="whatsAppNumber"
                required
                value={formState.whatsAppNumber}
                onChange={handleChange}
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Support Email *</label>
              <input
                type="email"
                name="supportEmail"
                required
                value={formState.supportEmail}
                onChange={handleChange}
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Support Phone *</label>
              <input
                type="text"
                name="supportPhone"
                required
                value={formState.supportPhone}
                onChange={handleChange}
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-slate-100">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Shipping Charges (₹) *</label>
              <input
                type="number"
                name="shippingCharges"
                required
                min={0}
                value={formState.shippingCharges}
                onChange={handleChange}
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Free Shipping Limit (₹) *</label>
              <input
                type="number"
                name="freeShippingLimit"
                required
                min={0}
                value={formState.freeShippingLimit}
                onChange={handleChange}
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
            <div className="flex flex-col justify-center">
              <label className="text-xs font-bold text-slate-700 block mb-2">Enable Cash On Delivery (COD)</label>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  name="codEnabled"
                  checked={formState.codEnabled}
                  onChange={handleChange}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                <span className="ml-3 text-sm font-bold text-slate-800">{formState.codEnabled ? 'Active (COD Only)' : 'Disabled'}</span>
              </label>
            </div>
          </div>
        </div>

        {/* SEO & Social Links */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
          <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2 border-b border-slate-100 pb-4">
            <Globe className="w-5 h-5 text-indigo-500" />
            <span>SEO Meta Tags & Social Links</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">SEO Meta Title *</label>
              <input
                type="text"
                name="seoMetaTitle"
                required
                value={formState.seoMetaTitle}
                onChange={handleChange}
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">SEO Meta Description *</label>
              <textarea
                name="seoMetaDescription"
                required
                rows={2}
                value={formState.seoMetaDescription}
                onChange={handleChange}
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-slate-100">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Facebook URL</label>
              <input
                type="text"
                name="socialFacebook"
                value={formState.socialFacebook}
                onChange={handleChange}
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Instagram URL</label>
              <input
                type="text"
                name="socialInstagram"
                value={formState.socialInstagram}
                onChange={handleChange}
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Twitter URL</label>
              <input
                type="text"
                name="socialTwitter"
                value={formState.socialTwitter}
                onChange={handleChange}
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
          </div>
        </div>

        {/* Legal Policies */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
          <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2 border-b border-slate-100 pb-4">
            <Share2 className="w-5 h-5 text-purple-500" />
            <span>Footer Text & Store Policies</span>
          </h3>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">Footer Brand Statement *</label>
            <textarea
              name="footerText"
              required
              rows={2}
              value={formState.footerText}
              onChange={handleChange}
              className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Return / Replacement Policy *</label>
              <textarea
                name="returnPolicy"
                required
                rows={3}
                value={formState.returnPolicy}
                onChange={handleChange}
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Privacy Policy *</label>
              <textarea
                name="privacyPolicy"
                required
                rows={3}
                value={formState.privacyPolicy}
                onChange={handleChange}
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-10 py-4 bg-slate-900 hover:bg-slate-800 text-white font-black text-base sm:text-lg rounded-full shadow-2xl transition-all flex items-center gap-3 hover:scale-105 active:scale-95"
          >
            <Save className="w-5 h-5 text-amber-400" />
            <span>Save Store Settings</span>
          </button>
        </div>

      </form>
    </div>
  );
};
