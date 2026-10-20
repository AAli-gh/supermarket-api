import React from 'react';
import { Star, Plus, Minus, Eye, ShoppingCart } from 'lucide-react';
import { toPersianDigits, formatPrice, calculateDiscountedPrice } from '../utils/format';

export default function ProductCard({
  product,
  cartItem,
  onAddToCart,
  onUpdateCartQuantity,
  onOpenDetail
}) {
  const finalPrice = calculateDiscountedPrice(product.price, product.discount);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 hover:border-emerald-300 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden group">
      {/* Top Image area */}
      <div className="relative aspect-square bg-slate-50 overflow-hidden cursor-pointer" onClick={() => onOpenDetail(product)}>
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&auto=format&fit=crop';
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-300">
            <ShoppingCart className="w-12 h-12 stroke-[1.5]" />
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-2.5 right-2.5 flex flex-col gap-1 items-start">
          {product.discount > 0 && (
            <span className="bg-rose-500 text-white text-[11px] font-black px-2 py-0.5 rounded-lg shadow-sm">
              {toPersianDigits(product.discount)}٪ تخفیف
            </span>
          )}
        </div>

        {product.brand && (
          <span className="absolute bottom-2.5 right-2.5 bg-slate-900/70 backdrop-blur-md text-white text-[10px] font-medium px-2 py-0.5 rounded-md">
            {product.brand}
          </span>
        )}

        <button
          onClick={(e) => {
            e.stopPropagation();
            onOpenDetail(product);
          }}
          className="absolute top-2.5 left-2.5 bg-white/90 hover:bg-white text-slate-700 p-1.5 rounded-lg shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          title="مشاهده جزئیات"
        >
          <Eye className="w-4 h-4" />
        </button>
      </div>

      {/* Product Content */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span>{product.category_name || 'خواربار'}</span>
            <div className="flex items-center gap-1 text-amber-500 font-bold">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{toPersianDigits(product.rating || '4.5')}</span>
            </div>
          </div>

          <h4
            onClick={() => onOpenDetail(product)}
            className="font-bold text-slate-800 text-sm line-clamp-2 hover:text-emerald-600 transition cursor-pointer min-h-[2.5rem]"
          >
            {product.name}
          </h4>
        </div>

        {/* Pricing and Action */}
        <div className="pt-2 border-t border-slate-100 flex items-end justify-between">
          <div>
            {product.discount > 0 && (
              <span className="block text-xs text-slate-400 line-through font-medium">
                {formatPrice(product.price)}
              </span>
            )}
            <span className="text-base font-black text-emerald-700">
              {formatPrice(finalPrice)}
            </span>
          </div>

          <div>
            {cartItem ? (
              <div className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-300 rounded-xl p-1">
                <button
                  onClick={() => onUpdateCartQuantity(product.id, cartItem.quantity + 1)}
                  className="w-7 h-7 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg flex items-center justify-center font-bold text-xs transition"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
                <span className="w-6 text-center font-black text-xs text-emerald-900">
                  {toPersianDigits(cartItem.quantity)}
                </span>
                <button
                  onClick={() => onUpdateCartQuantity(product.id, cartItem.quantity - 1)}
                  className="w-7 h-7 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg flex items-center justify-center font-bold text-xs transition"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => onAddToCart(product)}
                className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3 py-2 rounded-xl shadow-md shadow-emerald-600/20 active:scale-95 transition duration-200"
              >
                <Plus className="w-4 h-4" />
                <span>افزودن</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
