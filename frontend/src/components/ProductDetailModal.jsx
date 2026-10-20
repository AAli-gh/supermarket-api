import React from 'react';
import { X, Star, ShoppingCart, Calendar, ShieldCheck, Tag, Box, Eye, Building2 } from 'lucide-react';
import { toPersianDigits, formatPrice, calculateDiscountedPrice } from '../utils/format';

export default function ProductDetailModal({ product, onClose, onAddToCart, cartItem, onUpdateCartQuantity }) {
  if (!product) return null;

  const finalPrice = calculateDiscountedPrice(product.price, product.discount);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden border border-slate-100 relative max-h-[90vh] flex flex-col">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 z-10 bg-slate-100 hover:bg-slate-200 text-slate-700 p-2 rounded-full transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
            {/* Image */}
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 aspect-square relative flex items-center justify-center overflow-hidden">
              <img
                src={product.image_url || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&auto=format&fit=crop'}
                alt={product.name}
                className="w-full h-full object-cover rounded-xl"
              />
              {product.discount > 0 && (
                <span className="absolute top-3 right-3 bg-rose-500 text-white text-xs font-black px-2.5 py-1 rounded-lg">
                  {toPersianDigits(product.discount)}٪ تخفیف
                </span>
              )}
            </div>

            {/* Info */}
            <div className="space-y-4">
              <div className="inline-block bg-emerald-50 text-emerald-800 text-xs font-bold px-2.5 py-1 rounded-lg">
                {product.category_name || 'دسته‌بندی سوپرمارکت'}
              </div>

              <h2 className="text-xl font-extrabold text-slate-900 leading-snug">
                {product.name}
              </h2>

              <div className="flex items-center gap-3 text-xs text-slate-500">
                <span className="flex items-center gap-1 text-amber-500 font-bold">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  {toPersianDigits(product.rating || '4.5')}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5 text-slate-400" />
                  {toPersianDigits(product.views || 0)} بازدید
                </span>
              </div>

              {/* Price section */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-1">
                <div className="text-xs text-slate-400 font-medium">قیمت مصرف کننده:</div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-black text-emerald-700">
                    {formatPrice(finalPrice)}
                  </span>
                  {product.discount > 0 && (
                    <span className="text-sm text-slate-400 line-through">
                      {formatPrice(product.price)}
                    </span>
                  )}
                </div>
              </div>

              {/* Details List */}
              <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 pt-2">
                <div className="flex items-center gap-1.5 bg-slate-50 p-2 rounded-lg">
                  <Building2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>برند: <strong>{product.brand || 'متفرقه'}</strong></span>
                </div>
                <div className="flex items-center gap-1.5 bg-slate-50 p-2 rounded-lg">
                  <Box className="w-3.5 h-3.5 text-emerald-600" />
                  <span>موجودی: <strong>{toPersianDigits(product.stock)} عدد</strong></span>
                </div>
                <div className="flex items-center gap-1.5 bg-slate-50 p-2 rounded-lg">
                  <Tag className="w-3.5 h-3.5 text-emerald-600" />
                  <span>تامین کننده: <strong>{product.supplier || 'سوپرمارکت'}</strong></span>
                </div>
                <div className="flex items-center gap-1.5 bg-slate-50 p-2 rounded-lg">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>حداکثر خرید: <strong>{toPersianDigits(product.max_purchase_limit || 'نامحدود')}</strong></span>
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2 border-t border-slate-100 pt-4">
            <h3 className="font-bold text-slate-800 text-sm">توضیحات و مشخصات کالا:</h3>
            <p className="text-slate-600 text-xs leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-100">
              {product.description || 'توضیحاتی برای این کالا ثبت نشده است.'}
            </p>
          </div>
        </div>

        {/* Footer actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
          <div className="text-xs text-slate-500 font-medium flex items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            تضمین کیفیت و اصالت کالا
          </div>

          <div>
            {cartItem ? (
              <div className="flex items-center gap-2 bg-white border border-emerald-300 rounded-xl p-1.5 shadow-sm">
                <button
                  onClick={() => onUpdateCartQuantity(product.id, cartItem.quantity + 1)}
                  className="w-8 h-8 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg flex items-center justify-center font-bold text-sm"
                >
                  +
                </button>
                <span className="px-3 font-extrabold text-sm text-emerald-900">
                  {toPersianDigits(cartItem.quantity)} عدد در سبد
                </span>
                <button
                  onClick={() => onUpdateCartQuantity(product.id, cartItem.quantity - 1)}
                  className="w-8 h-8 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg flex items-center justify-center font-bold text-sm"
                >
                  -
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  onAddToCart(product);
                  onClose();
                }}
                className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-md shadow-emerald-600/20 transition"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>افزودن به سبد خرید</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
