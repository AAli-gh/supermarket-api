import React, { useState } from 'react';
import { X, Plus, PackagePlus } from 'lucide-react';

export default function AdminProductModal({ isOpen, onClose, categories, onAddProduct }) {
  const [formData, setFormData] = useState({
    name: '',
    category: categories[0]?.id || '',
    price: '',
    discount: '0',
    stock: '20',
    brand: '',
    supplier: '',
    description: '',
    image_url: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.category || !formData.price) {
      setErrorMsg('لطفاً نام محصول، دسته‌بندی و قیمت را وارد کنید.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const payload = {
        name: formData.name,
        category: parseInt(formData.category, 10),
        price: parseInt(formData.price, 10),
        discount: parseInt(formData.discount || 0, 10),
        stock: parseInt(formData.stock || 0, 10),
        brand: formData.brand || '',
        supplier: formData.supplier || '',
        description: formData.description || 'محصول جدید افزوده‌شده',
        image_url: formData.image_url || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&auto=format&fit=crop',
        is_available: true,
        rating: '4.5'
      };

      await onAddProduct(payload);
      onClose();
      setFormData({
        name: '',
        category: categories[0]?.id || '',
        price: '',
        discount: '0',
        stock: '20',
        brand: '',
        supplier: '',
        description: '',
        image_url: ''
      });
    } catch (err) {
      setErrorMsg('خطا در افزودن محصول جدید.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden border border-slate-100 relative max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-slate-900 text-white">
          <div className="flex items-center gap-2">
            <PackagePlus className="w-5 h-5 text-emerald-400" />
            <h3 className="font-extrabold text-base">افزودن کالا / محصول جدید</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 text-xs">
          {errorMsg && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 p-3 rounded-xl font-medium">
              {errorMsg}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1 sm:col-span-2">
              <label className="font-bold text-slate-700">نام کالا / محصول:</label>
              <input
                type="text"
                name="name"
                required
                placeholder="مثال: پنیر آمل ۳۵۰ گرمی"
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white transition"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">دسته‌بندی:</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white transition"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">قیمت (تومان):</label>
              <input
                type="number"
                name="price"
                required
                placeholder="مثال: 45000"
                value={formData.price}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white transition"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">درصد تخفیف (%):</label>
              <input
                type="number"
                name="discount"
                min="0"
                max="100"
                placeholder="0"
                value={formData.discount}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white transition"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">تعداد موجودی انبار:</label>
              <input
                type="number"
                name="stock"
                min="0"
                placeholder="20"
                value={formData.stock}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white transition"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">برند یا مارک:</label>
              <input
                type="text"
                name="brand"
                placeholder="مثال: کاله"
                value={formData.brand}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white transition"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">تامین‌کننده:</label>
              <input
                type="text"
                name="supplier"
                placeholder="مثال: شرکت کاله"
                value={formData.supplier}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white transition"
              />
            </div>

            <div className="space-y-1 sm:col-span-2">
              <label className="font-bold text-slate-700">لینک تصویر کالا (Image URL):</label>
              <input
                type="url"
                name="image_url"
                placeholder="https://..."
                value={formData.image_url}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white transition"
              />
            </div>

            <div className="space-y-1 sm:col-span-2">
              <label className="font-bold text-slate-700">توضیحات محصول:</label>
              <textarea
                name="description"
                rows="2"
                placeholder="توضیحات کوتاه محصول..."
                value={formData.description}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white transition resize-none"
              ></textarea>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl shadow-md shadow-emerald-600/20 text-xs transition duration-200 disabled:opacity-50"
          >
            {isSubmitting ? 'در حال افزودن...' : 'ثبت و انتشار کالا در فروشگاه'}
          </button>
        </form>
      </div>
    </div>
  );
}
