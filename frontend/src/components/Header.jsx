import React from 'react';
import { ShoppingCart, Search, PlusCircle, Store, PhoneCall, ShieldCheck, MapPin } from 'lucide-react';
import { toPersianDigits, formatPrice } from '../utils/format';

export default function Header({
  cartCount,
  cartTotal,
  onOpenCart,
  searchQuery,
  setSearchQuery,
  onOpenAdminModal
}) {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
      {/* Top micro-bar */}
      <div className="bg-emerald-700 text-white text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-mx-auto flex flex-wrap justify-between items-center gap-2 container mx-auto">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-300" />
              ضمانت اصالت و تازگی تمامی کالاها
            </span>
            <span className="hidden sm:flex items-center gap-1 text-emerald-100">
              <MapPin className="w-3.5 h-3.5" />
              تحویل سریع در کمتر از ۴۵ دقیقه در سراسر شهر
            </span>
          </div>
          <div className="flex items-center gap-3 text-emerald-100">
            <a href="tel:02191000000" className="flex items-center gap-1 hover:text-white transition">
              <PhoneCall className="w-3.5 h-3.5" />
              پشتیبانی ۲۴ ساعته: ۰۲۱-۹۱۰۰۰۰۰۰
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <div className="bg-emerald-600 text-white p-2.5 rounded-2xl shadow-md shadow-emerald-600/20 flex items-center justify-center">
            <Store className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-1.5">
              سوپرمارکت آنلاین
              <span className="text-xs font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                هایپر ۲۴
              </span>
            </h1>
            <p className="text-xs text-slate-500 font-medium">خرید آسان، تحویل سریع خواربار و مواد غذایی</p>
          </div>
        </div>

        {/* Search Input */}
        <div className="flex-1 max-w-xl mx-2 min-w-[260px]">
          <div className="relative">
            <input
              type="text"
              placeholder="جستجوی نام محصول، برند، دسته بنده..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-100 text-slate-800 text-sm placeholder-slate-400 rounded-xl pr-10 pl-4 py-2.5 border border-transparent focus:border-emerald-500 focus:bg-white focus:outline-none transition-all duration-200"
            />
            <Search className="w-5 h-5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenAdminModal}
            className="flex items-center gap-2 px-3.5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition duration-200"
          >
            <PlusCircle className="w-4 h-4 text-emerald-600" />
            <span className="hidden md:inline">مدیریت / افزودن کالا</span>
          </button>

          <button
            onClick={onOpenCart}
            className="relative flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-xl font-semibold text-sm shadow-md shadow-emerald-600/20 transition duration-200"
          >
            <ShoppingCart className="w-5 h-5" />
            <span>سبد خرید</span>
            {cartCount > 0 && (
              <>
                <span className="bg-emerald-900 text-emerald-100 text-xs font-extrabold px-2 py-0.5 rounded-full">
                  {toPersianDigits(cartCount)}
                </span>
                <span className="hidden lg:inline border-r border-emerald-500 pr-2 mr-0.5 text-xs">
                  {formatPrice(cartTotal)}
                </span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
