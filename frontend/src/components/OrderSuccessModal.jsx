import React from 'react';
import { CheckCircle, PackageCheck, ShoppingBag } from 'lucide-react';
import { toPersianDigits, formatPrice } from '../utils/format';

export default function OrderSuccessModal({ order, onClose }) {
  if (!order) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl border border-slate-100 text-center space-y-4">
        <div className="mx-auto w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shadow-inner">
          <CheckCircle className="w-10 h-10" />
        </div>

        <div>
          <h3 className="text-xl font-extrabold text-slate-900">سفارش شما با موفقیت ثبت شد!</h3>
          <p className="text-xs text-slate-500 mt-1">با تشکر از خرید شما. پیک سوپرمارکت به زودی سفارش شما را تحویل خواهد داد.</p>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs space-y-2 text-right">
          <div className="flex justify-between">
            <span className="text-slate-500">کد پیگیری سفارش:</span>
            <span className="font-extrabold text-emerald-800">#{toPersianDigits(order.id)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">تحویل گیرنده:</span>
            <span className="font-bold text-slate-800">{order.customer_name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">مبلغ پرداخت شده:</span>
            <span className="font-extrabold text-emerald-700">{formatPrice(order.total_price)}</span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl shadow-md shadow-emerald-600/20 text-sm transition duration-200"
        >
          متوجه شدم / بازگشت به فروشگاه
        </button>
      </div>
    </div>
  );
}
