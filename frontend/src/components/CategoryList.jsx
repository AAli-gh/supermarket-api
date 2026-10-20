import React from 'react';
import { LayoutGrid, Milk, Apple, Coffee, Cookie, Beef } from 'lucide-react';

export default function CategoryList({ categories, selectedCategory, onSelectCategory }) {
  const getCategoryIcon = (name) => {
    if (name.includes('لبنیات')) return <Milk className="w-4 h-4" />;
    if (name.includes('میوه')) return <Apple className="w-4 h-4" />;
    if (name.includes('نوشیدنی')) return <Coffee className="w-4 h-4" />;
    if (name.includes('تنقلات') || name.includes('خواربار')) return <Cookie className="w-4 h-4" />;
    if (name.includes('پروتئین') || name.includes('گوشت')) return <Beef className="w-4 h-4" />;
    return <LayoutGrid className="w-4 h-4" />;
  };

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <span className="w-2 h-5 bg-emerald-600 rounded-full"></span>
          دسته‌بندی محصولات
        </h3>
      </div>

      <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => onSelectCategory(null)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-xs sm:text-sm whitespace-nowrap transition-all duration-200 border ${
            selectedCategory === null
              ? 'bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-600/20'
              : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-400 hover:bg-emerald-50/50'
          }`}
        >
          <LayoutGrid className="w-4 h-4" />
          <span>همه محصولات</span>
        </button>

        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-xs sm:text-sm whitespace-nowrap transition-all duration-200 border ${
              selectedCategory === cat.id
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-600/20'
                : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-400 hover:bg-emerald-50/50'
            }`}
          >
            {getCategoryIcon(cat.name)}
            <span>{cat.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
