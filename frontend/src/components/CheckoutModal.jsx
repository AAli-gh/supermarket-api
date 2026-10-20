import React, { useState } from 'react';
import { X, User, Phone, MapPin, CheckCircle2, ShieldCheck } from 'lucide-react';
import { formatPrice, calculateDiscountedPrice } from '../utils/format';

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  onSubmitOrder
}) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const totalFinal = cartItems.reduce((sum, item) => {
    const finalUnit = calculateDiscountedPrice(item.product.price, item.product.discount);
    return sum + finalUnit * item.quantity;
  }, 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim() || !customerAddress.trim()) {
      setErrorMsg('لطفاً تمام اطلاعات صورت‌حساب و آدرس تحویل را وارد کنید.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    const orderPayload = {
      customer_name: customerName,
      customer_phone: customerPhone,
      customer_address: customerAddress,
      total_price: totalFinal,
      items: cartItems.map((item) => ({
        product: item.product.id,
        quantity: item.quantity,
        price: calculateDiscountedPrice(item.product.price, item.product.discount)
      }))
    };

    try {
      await onSubmitOrder(orderPayload);
      onClose();
    } catch (err) {
      setErrorMsg('خطا در ثبت سفارش. لطفاً مجدداً تلاش کنید.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden border border-slate-100 relative">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-emerald-700 text-white">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-300" />
            <h3 className="font-extrabold text-base">ثبت و نهایی‌سازی سفارش</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-emerald-800 text-emerald-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {errorMsg && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs p-3 rounded-xl font-medium">
              {errorMsg}
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <User className="w-4 h-4 text-emerald-600" />
              نام و نام خانوادگی تحویل گیرنده:
            </label>
            <input
              type="text"
              required
              placeholder="مثال: علی محمدی"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white transition"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Phone className="w-4 h-4 text-emerald-600" />
              شماره تماس (موبایل):
            </label>
            <input
              type="tel"
              required
              placeholder="مثال: 09123456789"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white transition"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-emerald-600" />
              آدرس دقیق تحویل سفارش:
            </label>
            <textarea
              required
              rows="3"
              placeholder="خیابان، کوچه، پلاک، واحد..."
              value={customerAddress}
              onChange={(e) => setCustomerAddress(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white transition resize-none"
            ></textarea>
          </div>

          <div className="bg-emerald-50 p-3.5 rounded-2xl border border-emerald-100 flex items-center justify-between text-xs">
            <span className="font-bold text-emerald-900">مبلغ نهایی قابل پرداخت:</span>
            <span className="font-black text-emerald-700 text-sm">{formatPrice(totalFinal)}</span>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl shadow-md shadow-emerald-600/20 text-sm transition duration-200 disabled:opacity-50"
          >
            {isSubmitting ? 'در حال ثبت سفارش...' : 'تایید نهایی و پرداخت درب منزل'}
          </button>
        </form>
      </div>
    </div>
  );
}
