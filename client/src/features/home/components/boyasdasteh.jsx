import { Link } from "react-router-dom";
import { ROUTES } from "../../../constants/routes";

const HOME_CATEGORIES = [
  { slug: "home", title: "خانه و آشپزخانه", image: `${import.meta.env.BASE_URL}home.jpg` },
  { slug: "mobile", title: "موبایل و تبلت", image: `${import.meta.env.BASE_URL}mobile.jpg` },
  { slug: "poushak", title: "مد و پوشاک", image: `${import.meta.env.BASE_URL}pushak.png` },
  { slug: "cleener", title: "آرایشی و بهداشتی", image: `${import.meta.env.BASE_URL}clener.png` },
  { slug: "laptop", title: "لپ‌تاپ", image: `${import.meta.env.BASE_URL}laptap.jpg` },
  { slug: "super", title: "سوپرمارکت", image: `${import.meta.env.BASE_URL}super.png` },
];

export default function Boyasdasteh() {
  return (
    <section className="my-10 px-2 sm:px-4">
      <div className="flex items-center justify-between mb-6 pb-2 border-b border-slate-200">
        <h2 className="text-base sm:text-lg font-bold text-slate-800">
          خرید بر اساس دسته‌بندی
        </h2>
        <Link
          to={ROUTES.CATEGORIES}
          className="text-xs font-semibold text-red-600 hover:text-red-700 transition-colors"
        >
          مشاهده همه دسته‌ها &larr;
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
        {HOME_CATEGORIES.map((cat) => (
          <Link
            key={cat.slug}
            to={ROUTES.CATEGORY(cat.slug)}
            className="group flex flex-col items-center justify-between p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md hover:border-red-200 transition-all duration-300"
          >
            <div className="h-24 w-24 flex items-center justify-center p-2 rounded-xl bg-slate-50 group-hover:bg-red-50/50 transition-colors">
              <img
                className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-110"
                src={cat.image}
                alt={cat.title}
                onError={(e) => {
                  e.currentTarget.src = `${import.meta.env.BASE_URL}digikala-logo.svg`;
                }}
              />
            </div>
            <p className="mt-3 text-xs font-bold text-slate-700 text-center group-hover:text-red-600 transition-colors">
              {cat.title}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
