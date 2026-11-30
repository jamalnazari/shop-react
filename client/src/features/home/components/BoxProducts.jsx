import { Link } from "react-router-dom";
import { formatPrice } from "../../../utils/formatters";
import { ROUTES } from "../../../constants/routes";

const fallbackLogo = `${import.meta.env.BASE_URL}digikala-logo.svg`;

export default function BoxProducts({ data }) {
  if (!data || data.length === 0) return null;

  return (
    <section className="my-10 px-2 sm:px-4">
      <div className="flex items-center justify-between mb-6 pb-2 border-b border-slate-200">
        <h2 className="text-base sm:text-lg font-bold text-slate-800">
          منتخب محصولات فروشگاه
        </h2>
        <span className="text-xs text-slate-400">
          {data.length} محصول موجود
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {data.map((product) => (
          <Link
            to={ROUTES.PRODUCT(product.id)}
            key={product.id}
            className="group flex flex-col justify-between p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-lg hover:border-slate-300 transition-all duration-300"
          >
            <div className="w-full aspect-square flex items-center justify-center p-3 rounded-xl bg-slate-50 group-hover:bg-slate-100/60 transition-colors">
              <img
                className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                src={product.image || fallbackLogo}
                alt={product.name}
                onError={(e) => {
                  e.currentTarget.src = fallbackLogo;
                }}
              />
            </div>

            <div className="mt-3 text-right">
              <h3 className="text-xs sm:text-sm font-bold text-slate-800 line-clamp-1 group-hover:text-red-600 transition-colors">
                {product.name}
              </h3>
              <p className="mt-1 text-[11px] text-slate-400 line-clamp-2 h-7 leading-relaxed">
                {product.description || "بدون توضیحات"}
              </p>
            </div>

            <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-baseline justify-end gap-1 text-red-600">
              <span className="text-sm sm:text-base font-extrabold">
                {formatPrice(product.price)}
              </span>
              <span className="text-[10px] text-slate-500 font-normal">تومان</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
