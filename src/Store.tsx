/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { createClient } from '@supabase/supabase-js';
import { 
  ShoppingBag, 
  Truck, 
  ShieldCheck, 
  Smartphone, 
  Leaf, 
  ChevronDown, 
  CheckCircle2, 
  AlertCircle,
  Package,
  CreditCard,
  MapPin,
  LayoutDashboard
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { STORE_CONFIG, BENEFITS, FAQ } from './constants';

// Initialize Supabase client
const supabase = createClient(STORE_CONFIG.SUPABASE_URL, STORE_CONFIG.SUPABASE_PUBLISHABLE_KEY);

const IconMap: Record<string, React.ReactNode> = {
  ShieldCheck: <ShieldCheck className="w-6 h-6" />,
  Smartphone: <Smartphone className="w-6 h-6" />,
  Leaf: <Leaf className="w-6 h-6" />,
};

export default function Store() {
  const [formData, setFormData] = useState({
    customer_name: '',
    phone: '',
    email: '',
    city: '',
    address: '',
    country: STORE_CONFIG.DEFAULT_COUNTRY,
    product_variant: STORE_CONFIG.VARIANTS[0],
    quantity: 1,
    notes: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const totalPrice = useMemo(() => formData.quantity * STORE_CONFIG.PRICE_PER_UNIT, [formData.quantity]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.customer_name) newErrors.customer_name = "Name is required";
    if (!formData.phone) newErrors.phone = "Phone is required";
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!formData.city) newErrors.city = "City is required";
    if (!formData.address) newErrors.address = "Address is required";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const { error } = await supabase
        .from('orders')
        .insert([{
          ...formData,
          product_name: STORE_CONFIG.PRODUCT_NAME,
          status: 'pending',
          total_price: totalPrice,
          currency: STORE_CONFIG.CURRENCY
        }]);

      if (error) throw error;
      setSubmitStatus('success');
      // Reset form on success
      setFormData({
        customer_name: '',
        phone: '',
        email: '',
        city: '',
        address: '',
        country: STORE_CONFIG.DEFAULT_COUNTRY,
        product_variant: STORE_CONFIG.VARIANTS[0],
        quantity: 1,
        notes: '',
      });
    } catch (err) {
      console.error('Order submission error:', err);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
              <ShoppingBag size={18} />
            </div>
            <span className="font-bold text-xl tracking-tight">{STORE_CONFIG.STORE_NAME}</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('how-it-works')} className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">How COD Works</button>
            <Link to="/admin" className="text-sm font-medium text-slate-400 hover:text-indigo-600 transition-colors flex items-center gap-1">
              <LayoutDashboard size={14} /> Admin
            </Link>
            <button onClick={() => scrollToSection('order-form')} className="px-5 py-2 bg-indigo-600 text-white rounded-full text-sm font-semibold hover:bg-indigo-700 transition-all shadow-md shadow-indigo-200 active:scale-95">Order Now</button>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative pt-16 pb-24 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-30">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-200 blur-[120px] rounded-full" />
            <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-emerald-100 blur-[100px] rounded-full" />
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex-1 text-center lg:text-left"
            >
              <span className="inline-block px-4 py-1.5 bg-indigo-50 text-indigo-700 rounded-full text-xs font-bold uppercase tracking-wider mb-6">Premium Smart Home</span>
              <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.1] mb-6 tracking-tight">
                {STORE_CONFIG.PRODUCT_NAME}
              </h1>
              <p className="text-lg text-slate-600 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                {STORE_CONFIG.PRODUCT_DESCRIPTION}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <button 
                  onClick={() => scrollToSection('order-form')}
                  className="w-full sm:w-auto px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 active:scale-95 flex items-center justify-center gap-2"
                >
                  Buy Now — {STORE_CONFIG.PRICE_PER_UNIT} {STORE_CONFIG.CURRENCY}
                </button>
                <button 
                  onClick={() => scrollToSection('how-it-works')}
                  className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all active:scale-95"
                >
                  How it Works
                </button>
              </div>
              <div className="mt-8 flex items-center justify-center lg:justify-start gap-6 text-slate-500">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <Truck size={18} className="text-indigo-500" />
                  Free Shipping
                </div>
                <div className="flex items-center gap-2 text-sm font-medium">
                  <ShieldCheck size={18} className="text-indigo-500" />
                  1 Year Warranty
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex-1 relative"
            >
              <div className="aspect-square bg-white rounded-[40px] shadow-2xl overflow-hidden border border-slate-100 p-8 flex items-center justify-center">
                <img 
                  src={`https://picsum.photos/seed/diffuser/800/800`} 
                  alt={STORE_CONFIG.PRODUCT_NAME}
                  className="w-full h-full object-cover rounded-3xl"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-3xl shadow-xl border border-slate-100 hidden sm:block">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600">
                    <CheckCircle2 size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">In Stock</p>
                    <p className="text-lg font-bold text-slate-900">Ready to Ship</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Why Choose {STORE_CONFIG.STORE_NAME}?</h2>
              <p className="text-slate-500 max-w-2xl mx-auto">We focus on quality, innovation, and your ultimate comfort at home.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {BENEFITS.map((benefit, index) => (
                <div key={index} className="p-8 bg-[#F9FAFB] rounded-3xl border border-slate-100 hover:border-indigo-200 transition-all hover:shadow-lg group">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-indigo-600 shadow-sm mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                    {IconMap[benefit.icon]}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{benefit.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How COD Works */}
        <section id="how-it-works" className="py-24 bg-indigo-50/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">How Cash on Delivery Works</h2>
              <p className="text-slate-500 max-w-2xl mx-auto">Simple, secure, and stress-free shopping. No credit card required.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
              <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-indigo-100 -translate-y-1/2 z-0" />
              
              {[
                { step: "01", title: "Place Your Order", desc: "Fill out the simple form below with your delivery details.", icon: <Package /> },
                { step: "02", title: "We Ship It", desc: "Our team carefully packs and ships your order within 24 hours.", icon: <Truck /> },
                { step: "03", title: "Pay at Door", desc: "Pay the delivery agent in cash only when you receive your package.", icon: <CreditCard /> },
              ].map((item, index) => (
                <div key={index} className="relative z-10 flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-indigo-600 shadow-md border-4 border-indigo-50 mb-6">
                    {item.icon}
                  </div>
                  <span className="text-indigo-600 font-black text-sm mb-2 tracking-widest">{item.step}</span>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-slate-600 max-w-xs">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Order Form Section */}
        <section id="order-form" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-16">
              {/* Form Side */}
              <div className="flex-[1.5]">
                <div className="mb-10">
                  <h2 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Complete Your Order</h2>
                  <p className="text-slate-500">Fill in your details below to receive your {STORE_CONFIG.PRODUCT_NAME}.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input 
                        type="text" 
                        placeholder="John Doe"
                        className={`w-full px-5 py-4 bg-slate-50 border ${errors.customer_name ? 'border-red-300' : 'border-slate-200'} rounded-2xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all`}
                        value={formData.customer_name}
                        onChange={(e) => setFormData({...formData, customer_name: e.target.value})}
                      />
                      {errors.customer_name && <p className="text-xs font-bold text-red-500 mt-1 flex items-center gap-1"><AlertCircle size={12} /> {errors.customer_name}</p>}
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input 
                        type="tel" 
                        placeholder="+1 (555) 000-0000"
                        className={`w-full px-5 py-4 bg-slate-50 border ${errors.phone ? 'border-red-300' : 'border-slate-200'} rounded-2xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all`}
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      />
                      {errors.phone && <p className="text-xs font-bold text-red-500 mt-1 flex items-center gap-1"><AlertCircle size={12} /> {errors.phone}</p>}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input 
                      type="email" 
                      placeholder="john@example.com"
                      className={`w-full px-5 py-4 bg-slate-50 border ${errors.email ? 'border-red-300' : 'border-slate-200'} rounded-2xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all`}
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                    {errors.email && <p className="text-xs font-bold text-red-500 mt-1 flex items-center gap-1"><AlertCircle size={12} /> {errors.email}</p>}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                        City <span className="text-red-500">*</span>
                      </label>
                      <input 
                        type="text" 
                        placeholder="New York"
                        className={`w-full px-5 py-4 bg-slate-50 border ${errors.city ? 'border-red-300' : 'border-slate-200'} rounded-2xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all`}
                        value={formData.city}
                        onChange={(e) => setFormData({...formData, city: e.target.value})}
                      />
                      {errors.city && <p className="text-xs font-bold text-red-500 mt-1 flex items-center gap-1"><AlertCircle size={12} /> {errors.city}</p>}
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                        Country
                      </label>
                      <div className="relative">
                        <select 
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all appearance-none"
                          value={formData.country}
                          onChange={(e) => setFormData({...formData, country: e.target.value})}
                        >
                          <option value="United States">United States</option>
                          <option value="Canada">Canada</option>
                          <option value="United Kingdom">United Kingdom</option>
                          <option value="Australia">Australia</option>
                        </select>
                        <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={20} />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                      Full Delivery Address <span className="text-red-500">*</span>
                    </label>
                    <textarea 
                      rows={3}
                      placeholder="Street name, building number, apartment..."
                      className={`w-full px-5 py-4 bg-slate-50 border ${errors.address ? 'border-red-300' : 'border-slate-200'} rounded-2xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all resize-none`}
                      value={formData.address}
                      onChange={(e) => setFormData({...formData, address: e.target.value})}
                    />
                    {errors.address && <p className="text-xs font-bold text-red-500 mt-1 flex items-center gap-1"><AlertCircle size={12} /> {errors.address}</p>}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Choose Variant</label>
                      <div className="relative">
                        <select 
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all appearance-none"
                          value={formData.product_variant}
                          onChange={(e) => setFormData({...formData, product_variant: e.target.value})}
                        >
                          {STORE_CONFIG.VARIANTS.map(v => <option key={v} value={v}>{v}</option>)}
                        </select>
                        <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={20} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Quantity</label>
                      <div className="flex items-center gap-4">
                        <button 
                          type="button"
                          onClick={() => setFormData({...formData, quantity: Math.max(1, formData.quantity - 1)})}
                          className="w-14 h-14 flex items-center justify-center bg-slate-100 rounded-2xl text-xl font-bold hover:bg-slate-200 transition-colors"
                        >
                          -
                        </button>
                        <div className="flex-1 h-14 flex items-center justify-center bg-slate-50 border border-slate-200 rounded-2xl font-bold text-lg">
                          {formData.quantity}
                        </div>
                        <button 
                          type="button"
                          onClick={() => setFormData({...formData, quantity: formData.quantity + 1})}
                          className="w-14 h-14 flex items-center justify-center bg-slate-100 rounded-2xl text-xl font-bold hover:bg-slate-200 transition-colors"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Order Notes (Optional)</label>
                    <textarea 
                      rows={2}
                      placeholder="Special instructions for delivery..."
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all resize-none"
                      value={formData.notes}
                      onChange={(e) => setFormData({...formData, notes: e.target.value})}
                    />
                  </div>

                  <AnimatePresence mode="wait">
                    {submitStatus === 'success' && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="p-6 bg-emerald-50 border border-emerald-100 rounded-3xl flex items-start gap-4"
                      >
                        <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center text-white shrink-0">
                          <CheckCircle2 size={24} />
                        </div>
                        <div>
                          <p className="font-bold text-emerald-900">Order Placed Successfully!</p>
                          <p className="text-emerald-700 text-sm">Thank you for your purchase. We will contact you soon to confirm your delivery.</p>
                        </div>
                      </motion.div>
                    )}

                    {submitStatus === 'error' && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="p-6 bg-red-50 border border-red-100 rounded-3xl flex items-start gap-4"
                      >
                        <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center text-white shrink-0">
                          <AlertCircle size={24} />
                        </div>
                        <div>
                          <p className="font-bold text-red-900">Something went wrong</p>
                          <p className="text-red-700 text-sm">We couldn't process your order. Please check your connection and try again.</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-bold text-xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>Confirm Order — {totalPrice} {STORE_CONFIG.CURRENCY}</>
                    )}
                  </button>
                  
                  <p className="text-center text-slate-400 text-sm flex items-center justify-center gap-2">
                    <ShieldCheck size={14} /> Secure checkout. Pay only when you receive.
                  </p>
                </form>
              </div>

              {/* Summary Side */}
              <div className="flex-1">
                <div className="sticky top-24 space-y-8">
                  <div className="bg-[#F9FAFB] border border-slate-100 rounded-[32px] p-8">
                    <h3 className="text-xl font-bold text-slate-900 mb-6">Order Summary</h3>
                    
                    <div className="flex gap-4 mb-8">
                      <div className="w-20 h-20 bg-white rounded-2xl border border-slate-100 overflow-hidden shrink-0">
                        <img 
                          src={`https://picsum.photos/seed/diffuser/200/200`} 
                          alt="Product" 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="font-bold text-slate-900">{STORE_CONFIG.PRODUCT_NAME}</p>
                        <p className="text-sm text-slate-500">{formData.product_variant}</p>
                        <p className="text-sm font-medium text-indigo-600 mt-1">Qty: {formData.quantity}</p>
                      </div>
                    </div>

                    <div className="space-y-4 border-t border-slate-200 pt-6">
                      <div className="flex justify-between text-slate-600">
                        <span>Price per unit</span>
                        <span>{STORE_CONFIG.PRICE_PER_UNIT} {STORE_CONFIG.CURRENCY}</span>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>Shipping</span>
                        <span className="text-emerald-600 font-bold uppercase text-xs tracking-widest bg-emerald-50 px-2 py-1 rounded">Free</span>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>Payment Method</span>
                        <span className="flex items-center gap-1 text-slate-900 font-medium"><CreditCard size={14} /> Cash on Delivery</span>
                      </div>
                      <div className="pt-4 border-t border-slate-200 flex justify-between items-end">
                        <div>
                          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Total Amount</p>
                          <p className="text-3xl font-black text-slate-900">{totalPrice} {STORE_CONFIG.CURRENCY}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-indigo-600 rounded-[32px] p-8 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                      <Truck size={120} />
                    </div>
                    <h3 className="text-xl font-bold mb-4 relative z-10">Fast Delivery</h3>
                    <p className="text-indigo-100 text-sm leading-relaxed relative z-10">
                      We ship all orders within 24 hours. You will receive a tracking number via email as soon as your package is on its way.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 bg-[#F9FAFB]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
              <p className="text-slate-500">Everything you need to know about our product and delivery.</p>
            </div>
            <div className="space-y-4">
              {FAQ.map((item, index) => (
                <details key={index} className="group bg-white rounded-3xl border border-slate-100 overflow-hidden transition-all">
                  <summary className="flex items-center justify-between p-6 cursor-pointer list-none font-bold text-slate-900 group-open:bg-slate-50">
                    {item.question}
                    <ChevronDown className="text-slate-400 group-open:rotate-180 transition-transform" />
                  </summary>
                  <div className="p-6 text-slate-600 leading-relaxed border-t border-slate-50">
                    {item.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
                <ShoppingBag size={18} />
              </div>
              <span className="font-bold text-xl tracking-tight">{STORE_CONFIG.STORE_NAME}</span>
            </div>
            <div className="flex items-center gap-8 text-sm font-medium text-slate-500">
              <a href="#" className="hover:text-indigo-600 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-indigo-600 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-indigo-600 transition-colors">Contact Us</a>
            </div>
            <p className="text-sm text-slate-400">
              © {new Date().getFullYear()} {STORE_CONFIG.STORE_NAME}. All rights reserved.
            </p>
          </div>
          <div className="mt-12 pt-8 border-t border-slate-50 flex flex-wrap justify-center gap-8 opacity-40 grayscale">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest"><ShieldCheck size={16} /> Secure Payment</div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest"><Truck size={16} /> Global Shipping</div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest"><MapPin size={16} /> Local Support</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
