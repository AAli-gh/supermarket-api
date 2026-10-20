import React from 'react';
import { Sparkles, Truck, Clock, ShieldCheck, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-800 text-white rounded-3xl p-6 sm:p-8 mb-8 shadow-xl shadow-emerald-900/10 relative overflow-hidden">
      {/* Background decoration elements */}
      <div className="absolute -left-12 -bottom-12 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
      <div className="absolute -right-12 -top-12 w-64 h-64 bg-emerald-400/20 rounded-full blur-2xl pointer-events-none"></div>

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-8 space-y-4">
          <div className="inline-flex items-center gap-2 bg-emerald-500/30 backdrop-blur-md border border-emerald-400/30 px-3.5 py-1.5 rounded-full text-xs font-bold text-emerald-100">
            <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
            تخفیف‌های شگفت‌انگیز روزانه تا ۴۰٪
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold leading-tight tracking-tight">
            خرید سریع آنلاین خواربار و سوپرمارکت، تحویل دم درب منزل!
          </h2>

          <p className="text-emerald-100 text-sm sm:text-base leading-relaxed max-w-2xl font-light">
            انواع محصولات تازه لبنی، میوه و سبزیجات، خواربار و نوشیدنی‌ها با بهترین قیمت و ارسال مستقیم در سریع‌ترین زمان ممکن.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-semibold text-emerald-100">
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg border border-white/10">
              <Truck className="w-4 h-4 text-amber-300" />
              ارسال پیک اختصاصی
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg border border-white/10">
              <Clock className="w-4 h-4 text-amber-300" />
              کمتر از ۴۵ دقیقه
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg border border-white/10">
              <ShieldCheck className="w-4 h-4 text-amber-300" />
              ضمانت بازگشت وجه
            </span>
          </div>
        </div>

        <div className="md:col-span-4 flex justify-center md:justify-end">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-2xl text-center space-y-2 max-w-xs w-full shadow-lg">
            <div className="inline-flex p-3 bg-amber-400 text-slate-900 rounded-xl mb-1">
              <Sparkles className="w-6 h-6" />
            </div>
            <div className="text-lg font-bold">کد تخفیف اولین خرید</div>
            <div className="bg-white text-emerald-800 font-extrabold py-2 px-4 rounded-xl text-lg tracking-widest border-2 border-dashed border-emerald-500 select-all">
              FIRST50
            </div>
            <p className="text-xs text-emerald-100">۵۰ هزار تومان تخفیف خرید بالای ۲۰۰ هزار تومان</p>
          </div>
        </div>
      </div>
    </section>
  );
}
