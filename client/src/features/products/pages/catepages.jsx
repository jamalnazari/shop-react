import { useParams, Link } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronLeft,
  faBoxesStacked,
  faShoppingCart,
  faCircleCheck,
} from "@fortawesome/free-solid-svg-icons";
import { productService } from "../../../api/productService";
import { CartContext } from "../../cart/context/cartcontext";
import { ROUTES } from "../../../constants/routes";
import CircleLoading from "../../../shared/Loading/CircleLoading";
import Button from "../../../shared/components/buttons/button";

const CATEGORY_NAMES = {
  mobile: "گوشی موبایل",
  laptop: "لپ‌تاپ",
  poushak: "پوشاک و مد",
  super: "سوپرمارکت",
  cleener: "آرایشی و بهداشتی",
  home: "خانه و آشپزخانه",
  digital: "کالای دیجیتال",
};

export default function CategoryPage() {
  const { slug } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { items, addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchCategoryProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        // تلاش اول: دریافت از سرور محلی خودمان
        const localData = await productService.getByCategory(slug);
        if (Array.isArray(localData) && localData.length > 0) {
          setProducts(localData);
          setLoading(false);
          return;
        }

        // اگر خالی بود، همه محصولات محلی را فیلتر کن
        const allLocal = await productService.getAll();
        const filtered = (allLocal || []).filter(
          (p) => p.category?.toLowerCase() === slug?.toLowerCase()
        );

        if (filtered.length > 0) {
          setProducts(filtered);
        } else {
          setProducts([]);
        }
      } catch (err) {
        console.error("Error fetching category:", err);
        setError("مشکل در دریافت اطلاعات دسته‌بندی.");
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchCategoryProducts();
    }
  }, [slug]);

  const categoryTitle = CATEGORY_NAMES[slug] || slug;

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 pt-32 pb-16 flex items-center justify-center">
        <CircleLoading />
      </div>
    );
  }

  return (
    <div dir="rtl" className="min-h-screen bg-slate-50 pt-28 pb-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* مسیر راهنما */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 py-2">
          <Link to={ROUTES.HOME} className="hover:text-red-600 transition-colors">
            صفحه اصلی
          </Link>
          <FontAwesomeIcon icon={faChevronLeft} className="text-[10px] text-slate-400" />
          <span className="text-slate-800 font-bold">{categoryTitle}</span>
        </nav>

        {/* هدر دسته‌بندی */}
        <div className="flex items-center justify-between bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              دسته‌بندی: {categoryTitle}
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              نمایش جدیدترین کالاهای موجود در این گروه
            </p>
          </div>
          <span className="rounded-xl bg-red-50 text-red-600 border border-red-100 px-3.5 py-1.5 text-xs font-bold">
            {products.length} کالا
          </span>
        </div>

        {/* حالت خطا */}
        {error && (
          <div className="rounded-2xl bg-red-50 p-6 text-center text-red-600 border border-red-200">
            {error}
          </div>
        )}

        {/* حالت خالی */}
        {!error && products.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 rounded-2xl bg-white border border-slate-200 text-center">
            <FontAwesomeIcon icon={faBoxesStacked} className="text-5xl text-slate-300 mb-4" />
            <p className="text-base font-bold text-slate-700">کالایی در این دسته‌بندی یافت نشد!</p>
            <p className="text-xs text-slate-400 mt-1">به زودی محصولات جدید افزوده خواهد شد.</p>
            <Link
              to={ROUTES.HOME}
              className="mt-6 text-xs text-red-600 font-bold hover:underline"
            >
              بازگشت به صفحه اصلی
            </Link>
          </div>
        )}

        {/* گرید محصولات */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {products.map((product) => {
            const inCart = items.some((item) => item.id === product.id);

            return (
              <div
                key={product.id}
                className="group flex flex-col justify-between bg-white rounded-2xl border border-slate-200 p-4 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <Link
                  to={ROUTES.PRODUCT(product.id)}
                  className="flex flex-col items-center"
                >
                  <div className="relative w-full aspect-square bg-slate-50 rounded-xl p-4 flex items-center justify-center overflow-hidden">
                    <img
                      src={product.image || `${import.meta.env.BASE_URL}digikala-logo.svg`}
                      alt={product.name}
                      onError={(e) => {
                        e.currentTarget.src = `${import.meta.env.BASE_URL}digikala-logo.svg`;
                      }}
                      className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <h3 className="mt-3 text-sm font-bold text-slate-800 text-center line-clamp-1 w-full">
                    {product.name}
                  </h3>

                  <p className="mt-1 text-xs text-slate-400 text-center line-clamp-2 w-full h-8">
                    {product.description || "بدون توضیحات"}
                  </p>
                </Link>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div className="text-right">
                    <span className="text-base font-bold text-red-600">
                      {Number(product.price || 0).toLocaleString()}
                    </span>
                    <span className="text-[10px] text-slate-500 mr-1">تومان</span>
                  </div>

                  {inCart ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1.5 rounded-lg border border-emerald-200">
                      <FontAwesomeIcon icon={faCircleCheck} className="text-xs" />
                      در سبد
                    </span>
                  ) : (
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => addToCart(product)}
                      className="gap-1.5 text-xs py-1.5 px-3 rounded-xl shadow-sm"
                    >
                      <FontAwesomeIcon icon={faShoppingCart} className="text-xs" />
                      خرید
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
