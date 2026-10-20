import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryList from './components/CategoryList';
import ProductCard from './components/ProductCard';
import ProductDetailModal from './components/ProductDetailModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import OrderSuccessModal from './components/OrderSuccessModal';
import AdminProductModal from './components/AdminProductModal';
import { calculateDiscountedPrice, formatPrice, toPersianDigits } from './utils/format';
import { ShoppingCart, RefreshCw, AlertCircle, Heart, PhoneCall, ShieldCheck } from 'lucide-react';

export default function App() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Cart state
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('supermarket_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Modal states
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [detailProduct, setDetailProduct] = useState(null);
  const [completedOrder, setCompletedOrder] = useState(null);

  useEffect(() => {
    localStorage.setItem('supermarket_cart', JSON.stringify(cart));
  }, [cart]);

  // Fetch Categories
  const fetchCategories = async () => {
    try {
      const res = await fetch('/shop/categories/');
      if (res.ok) {
        const data = await res.json();
        setCategories(data);
      }
    } catch (err) {
      console.error('Error fetching categories:', err);
    }
  };

  // Fetch Products
  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      let url = '/shop/products/?';
      if (selectedCategory) url += `category=${selectedCategory}&`;
      if (searchQuery) url += `search=${encodeURIComponent(searchQuery)}&`;

      const res = await fetch(url);
      if (!res.ok) throw new Error('خطا در دریافت لیست محصولات');
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [selectedCategory, searchQuery]);

  // Cart Handlers
  const handleAddToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateCartQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      setCart((prev) => prev.filter((item) => item.product.id !== productId));
    } else {
      setCart((prev) =>
        prev.map((item) =>
          item.product.id === productId ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  const handleClearCart = () => setCart([]);

  const handleOrderSubmit = async (orderPayload) => {
    const res = await fetch('/shop/orders/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderPayload)
    });
    if (!res.ok) throw new Error('Order creation failed');
    const newOrder = await res.json();
    setCompletedOrder(newOrder);
    setCart([]);
    setIsCheckoutOpen(false);
  };

  const handleAddProduct = async (productPayload) => {
    const res = await fetch('/shop/products/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(productPayload)
    });
    if (!res.ok) throw new Error('Product creation failed');
    await fetchProducts();
    await fetchCategories();
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => {
    const finalUnit = calculateDiscountedPrice(item.product.price, item.product.discount);
    return sum + finalUnit * item.quantity;
  }, 0);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      {/* Header */}
      <Header
        cartCount={cartCount}
        cartTotal={cartTotal}
        onOpenCart={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onOpenAdminModal={() => setIsAdminModalOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
        {/* Banner */}
        <Hero />

        {/* Category Pill Tabs */}
        <CategoryList
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        {/* Products Grid Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <span className="w-2 h-5 bg-emerald-600 rounded-full"></span>
              {selectedCategory
                ? categories.find((c) => c.id === selectedCategory)?.name || 'محصولات دسته‌بندی'
                : searchQuery
                ? `نتایج جستجو برای "${searchQuery}"`
                : 'محصولات ویژه سوپرمارکت'}
            </h3>
            <span className="text-xs text-slate-500 font-medium">
              نمایش {toPersianDigits(products.length)} کالا
            </span>
          </div>

          {loading ? (
            <div className="py-20 flex flex-col items-center justify-center text-slate-400 gap-3">
              <RefreshCw className="w-8 h-8 animate-spin text-emerald-600" />
              <p className="text-xs font-semibold">در حال دریافت و به‌روزرسانی لیست محصولات...</p>
            </div>
          ) : error ? (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 p-6 rounded-2xl text-center max-w-md mx-auto space-y-3">
              <AlertCircle className="w-10 h-10 mx-auto text-rose-500" />
              <p className="text-sm font-bold">{error}</p>
              <button
                onClick={fetchProducts}
                className="bg-rose-600 text-white text-xs px-4 py-2 rounded-xl font-bold"
              >
                تلاش مجدد
              </button>
            </div>
          ) : products.length === 0 ? (
            <div className="py-16 text-center text-slate-400 bg-white rounded-2xl border border-slate-200 p-8 space-y-2">
              <ShoppingCart className="w-12 h-12 mx-auto stroke-[1.5] text-slate-300" />
              <h4 className="font-bold text-slate-700 text-sm">هیچ محصولی یافت نشد!</h4>
              <p className="text-xs text-slate-400">لطفاً عبارت دیگری را جستجو کنید یا فیلتر دسته‌بندی را تغییر دهید.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4">
              {products.map((product) => {
                const cartItem = cart.find((item) => item.product.id === product.id);
                return (
                  <ProductCard
                    key={product.id}
                    product={product}
                    cartItem={cartItem}
                    onAddToCart={handleAddToCart}
                    onUpdateCartQuantity={handleUpdateCartQuantity}
                    onOpenDetail={setDetailProduct}
                  />
                );
              })}
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-16 text-xs">
        <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <h4 className="text-white font-extrabold text-sm flex items-center gap-2">
              سوپرمارکت آنلاین هایپر ۲۴
            </h4>
            <p className="text-slate-400 leading-relaxed font-light">
              بزرگ‌ترین و کامل‌ترین فروشگاه اینترنتی خواربار، لبنیات، میوه و محصولات روزمره. ارسال سریع با پیک اختصاصی و تضمین تازگی کالا.
            </p>
          </div>

          <div className="space-y-2">
            <h5 className="text-white font-bold text-xs">امکانات فروشگاه</h5>
            <ul className="space-y-1.5 text-slate-400 font-light">
              <li>• ارسال اکسپرس زیر ۴۵ دقیقه</li>
              <li>• پرداخت آنلاین یا درب منزل</li>
              <li>• ضمانت بازگشت و کیفیت کالا</li>
              <li>• تخفیف‌های روزانه و شگفت‌انگیز</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h5 className="text-white font-bold text-xs">ارتباط با ما</h5>
            <p className="text-slate-400">تلفن پشتیبانی: ۰۲۱-۹۱۰۰۰۰۰۰</p>
            <p className="text-slate-400">ساعات کاری: ۷ صبح تا ۱۲ شب (حتی روزهای تعطیل)</p>
          </div>
        </div>

        <div className="bg-slate-950 py-4 text-center text-slate-500 border-t border-slate-900 text-[11px]">
          تمامی حقوق این وب‌سایت متعلق به سوپرمارکت آنلاین می‌باشد © ۱۴۰۳
        </div>
      </footer>

      {/* Modals & Drawers */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onClearCart={handleClearCart}
        onOpenCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cart}
        onSubmitOrder={handleOrderSubmit}
      />

      <OrderSuccessModal
        order={completedOrder}
        onClose={() => setCompletedOrder(null)}
      />

      <ProductDetailModal
        product={detailProduct}
        onClose={() => setDetailProduct(null)}
        onAddToCart={handleAddToCart}
        cartItem={cart.find((i) => i.product.id === detailProduct?.id)}
        onUpdateCartQuantity={handleUpdateCartQuantity}
      />

      <AdminProductModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        categories={categories}
        onAddProduct={handleAddProduct}
      />
    </div>
  );
}
