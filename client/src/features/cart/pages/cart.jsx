import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../context/cartcontext";
import { useAuth } from "../../../context/AuthContext";
import Button from "../../../shared/components/buttons/button";
import { formatPrice } from "../../../utils/formatters";
import { ROUTES } from "../../../constants/routes";

const fallbackLogo = `${import.meta.env.BASE_URL}digikala-logo.svg`;

const Cart = () => {
  const { items, removeFromCart, clearCart } = useContext(CartContext);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [orderCompleted, setOrderCompleted] = useState(false);

  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate(ROUTES.LOGIN, { state: { from: { pathname: ROUTES.CART } } });
      return;
    }
    clearCart();
    setOrderCompleted(true);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <Link
            to={ROUTES.HOME}
            className="text-xs sm:text-sm font-medium text-red-600 hover:underline"
          >
            &rarr; بازگشت به فروشگاه
          </Link>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-right">
            🛒 سبد خرید
          </h1>
        </div>

        {/* پیام ثبت موفق سفارش */}
        {orderCompleted && (
          <div
            dir="rtl"
            className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center shadow-sm"
          >
            <p className="text-lg font-bold text-emerald-700">
              ✅ سفارش شما با موفقیت ثبت شد!
            </p>
            <p className="mt-1 text-sm text-emerald-600">
              از خرید شما سپاسگزاریم. می‌توانید به فروشگاه بازگردید و محصولات دیگر را مشاهده کنید.
            </p>
            <Link
              to={ROUTES.HOME}
              className="mt-4 inline-block rounded-xl bg-emerald-600 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-700 transition-colors"
            >
              مشاهده سایر محصولات
            </Link>
          </div>
        )}

        {/* محصولات در قالب کارت - کاملاً رسپانسیو */}
        <div className="flex flex-col gap-6">
          {items.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col md:flex-row md:items-center"
            >
              {/* بخش تصویر */}
              <div className="w-full md:w-48 lg:w-56 bg-gray-50 p-4 flex justify-center items-center">
                <img
                  src={product.image || fallbackLogo}
                  alt={product.name}
                  onError={(e) => {
                    e.currentTarget.src = fallbackLogo;
                  }}
                  className="w-full h-auto max-h-48 object-contain"
                />
              </div>

              {/* اطلاعات محصول */}
              <div className="flex-1 p-4 md:p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                <div className="flex-1 text-right">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {product.name}
                  </h3>
                  <p className="text-gray-500 text-sm mt-1 line-clamp-2">
                    {product.description}
                  </p>
                </div>
                <div className="flex flex-row md:flex-col items-center justify-between md:items-end gap-3">
                  <span className="text-xl font-bold text-red-600 whitespace-nowrap">
                    {formatPrice(product.price)} تومان
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeFromCart(product)}
                    className="text-red-500 hover:text-red-700 hover:bg-red-50 text-sm font-medium"
                  >
                    ❌ حذف
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* وضعیت خالی */}
        {items.length === 0 && !orderCompleted && (
          <div className="text-center py-16 bg-white rounded-2xl shadow-sm">
            <p className="text-gray-500 text-lg">سبد خرید شما خالی است! 🛍️</p>
            <Link
              to={ROUTES.HOME}
              className="mt-4 inline-block text-sm font-bold text-red-600 hover:underline"
            >
              مشاهده محصولات فروشگاه
            </Link>
          </div>
        )}

        {/* بخش پرداخت - فقط در صورت وجود آیتم */}
        {items.length > 0 && (
          <div className="mt-10 bg-white rounded-2xl shadow-md p-4 sm:p-6 sticky bottom-4">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="text-center sm:text-right">
                <p className="text-gray-600 text-sm">جمع کل</p>
                <p className="text-2xl font-bold text-gray-800">
                  {formatPrice(
                    items.reduce((total, item) => total + (item.price || 0), 0)
                  )}{" "}
                  تومان
                </p>
              </div>
              <Button
                variant="danger"
                size="lg"
                onClick={handleCheckout}
                className="w-full sm:w-auto font-bold rounded-xl shadow-md"
              >
                ادامه فرآیند خرید
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
