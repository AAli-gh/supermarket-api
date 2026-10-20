import React from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowLeft, ShieldCheck } from 'lucide-react';
import { toPersianDigits, formatPrice, calculateDiscountedPrice } from '../utils/format';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onClearCart,
  onOpenCheckout
}) {
  if (!isOpen) return null;

  const totalBeforeDiscount = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const totalFinal = cartItems.reduce((sum, item) => {
    const finalUnit = calculateDiscountedPrice(item.product.price, item.product.discount);
    return sum + finalUnit * item.quantity;
  }, 0);

  const totalDiscount = totalBeforeDiscount - totalFinal;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl border-r border-slate-100 relative">
        {/* Header */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-emerald-600" />
            <h3 className="font-extrabold text-slate-800 text-base">سبد خرید شما</h3>
            <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2 py-0.5 rounded-full">
              {toPersianDigits(cartItems.length)} کالا
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Item List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-400 space-y-3">
              <div className="bg-slate-100 p-6 rounded-full">
                <ShoppingBag className="w-12 h-12 text-slate-300 stroke-[1.5]" />
              </div>
              <p className="font-bold text-slate-600 text-sm">سبد خرید شما خالی است</p>
              <p className="text-xs text-slate-400">محصولات مورد نیاز خود را به سبد خرید اضافه کنید.</p>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between text-xs text-slate-500 pb-2 border-b border-slate-100">
                <span>محصولات انتخابی</span>
                <button
                  onClick={onClearCart}
                  className="text-rose-600 hover:text-rose-700 flex items-center gap-1 font-medium transition"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  حذف همه
                </button>
              </div>

              {cartItems.map(({ product, quantity }) => {
                const itemFinalUnit = calculateDiscountedPrice(product.price, product.discount);
                const itemSubtotal = itemFinalUnit * quantity;

                return (
                  <div
                    key={product.id}
                    className="flex gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-100 items-center justify-between"
                  >
                    <img
                      src={product.image_url || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&auto=format&fit=crop'}
                      alt={product.name}
                      className="w-16 h-16 object-cover rounded-xl border border-slate-200"
                    />

                    <div className="flex-1 space-y-1">
                      <h5 className="font-bold text-xs text-slate-800 line-clamp-1">{product.name}</h5>
                      <div className="text-xs text-emerald-700 font-extrabold">
                        {formatPrice(itemFinalUnit)}
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <div className="flex items-center gap-1.5 bg-white border border-slate-200 rounded-lg p-1">
                        <button
                          onClick={() => onUpdateQuantity(product.id, quantity + 1)}
                          className="w-6 h-6 bg-emerald-600 text-white rounded flex items-center justify-center text-xs font-bold"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                        <span className="w-5 text-center font-bold text-xs text-slate-800">
                          {toPersianDigits(quantity)}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(product.id, quantity - 1)}
                          className="w-6 h-6 bg-slate-200 text-slate-700 rounded flex items-center justify-center text-xs font-bold"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-[11px] font-bold text-slate-500">
                        {formatPrice(itemSubtotal)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </>
          )}
        </div>

        {/* Footer calculation */}
        {cartItems.length > 0 && (
          <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-3">
            <div className="space-y-1.5 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>جمع کل خریدهای شما:</span>
                <span className="font-bold">{formatPrice(totalBeforeDiscount)}</span>
              </div>

              {totalDiscount > 0 && (
                <div className="flex justify-between text-rose-600 font-bold">
                  <span>سود شما از این خرید:</span>
                  <span>{formatPrice(totalDiscount)} -</span>
                </div>
              )}

              <div className="flex justify-between text-slate-900 font-black text-sm pt-2 border-t border-slate-200">
                <span>مبلغ قابل پرداخت:</span>
                <span className="text-emerald-700">{formatPrice(totalFinal)}</span>
              </div>
            </div>

            <button
              onClick={onOpenCheckout}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-bold text-sm shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2 transition duration-200"
            >
              <span>ادامه ثبت سفارش</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
