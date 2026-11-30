import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMobileScreen,
  faLaptop,
  faShirt,
  faPumpSoap,
  faBasketShopping,
  faCouch,
  faChevronLeft,
  faLayerGroup,
} from "@fortawesome/free-solid-svg-icons";
import { ROUTES } from "../../constants/routes";

const CATEGORIES = [
  {
    slug: "mobile",
    title: "موبایل و تبلت",
    description: "انواع گوشی‌های هوشمند، آیفون، سامسونگ و لوازم جانبی",
    icon: faMobileScreen,
    color: "from-purple-500 to-indigo-600",
    bgLight: "bg-purple-50 text-purple-600 border-purple-200",
    image: `${import.meta.env.BASE_URL}mobile.jpg`,
  },
  {
    slug: "laptop",
    title: "لپ‌تاپ و کامپیوتر",
    description: "لپ‌تاپ‌های گیمینگ، اداری، اولترابوک و لوازم جانبی",
    icon: faLaptop,
    color: "from-blue-500 to-cyan-600",
    bgLight: "bg-blue-50 text-blue-600 border-blue-200",
    image: `${import.meta.env.BASE_URL}laptap.jpg`,
  },
  {
    slug: "poushak",
    title: "مد و پوشاک",
    description: "لباس‌های مردانه، زنانه، کتانی، کیف و اکسسوری",
    icon: faShirt,
    color: "from-amber-500 to-orange-600",
    bgLight: "bg-amber-50 text-amber-600 border-amber-200",
    image: `${import.meta.env.BASE_URL}pushak.png`,
  },
  {
    slug: "cleener",
    title: "آرایشی و بهداشتی",
    description: "عطر، کرم‌های مراقبت پوستی، ادکلن و بهداشت شخصی",
    icon: faPumpSoap,
    color: "from-rose-500 to-pink-600",
    bgLight: "bg-rose-50 text-rose-600 border-rose-200",
    image: `${import.meta.env.BASE_URL}clener.png`,
  },
  {
    slug: "super",
    title: "سوپرمارکت",
    description: "کالاهای اساسی، لبنیات، نوشیدنی‌ها و تنقلات تازه",
    icon: faBasketShopping,
    color: "from-emerald-500 to-teal-600",
    bgLight: "bg-emerald-50 text-emerald-600 border-emerald-200",
    image: `${import.meta.env.BASE_URL}super.png`,
  },
  {
    slug: "home",
    title: "خانه و آشپزخانه",
    description: "لوازم برقی خانگی، دکوراسیون و تجهیزات پخت‌وپز",
    icon: faCouch,
    color: "from-sky-500 to-blue-600",
    bgLight: "bg-sky-50 text-sky-600 border-sky-200",
    image: `${import.meta.env.BASE_URL}home.jpg`,
  },
];

export function Dastehha() {
  return (
    <div dir="rtl" className="min-h-screen bg-slate-50 pt-28 pb-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* هدر دسته‌بندی‌ها */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600 text-xl shadow-sm border border-red-100">
              <FontAwesomeIcon icon={faLayerGroup} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                دسته‌بندی‌های کالا
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                دسترسی آسان و سریع به تمامی گروه‌های کالایی فروشگاه
              </p>
            </div>
          </div>
          <span className="self-start sm:self-auto rounded-xl bg-slate-100 text-slate-600 px-4 py-2 text-xs font-semibold">
            {CATEGORIES.length} دسته‌بندی فعال
          </span>
        </div>

        {/* گرید کارت‌های دسته‌بندی */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              to={ROUTES.CATEGORY(cat.slug)}
              className="group flex flex-col justify-between bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm hover:shadow-xl hover:border-red-200 transition-all duration-300 relative overflow-hidden"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${cat.bgLight} border text-xl shadow-sm transition-transform duration-300 group-hover:scale-110`}
                >
                  <FontAwesomeIcon icon={cat.icon} />
                </div>
                <div>
                  <h3 className="font-bold text-base text-slate-900 group-hover:text-red-600 transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2 mt-1">
                    {cat.description}
                  </p>
                </div>
              </div>

              {/* تصویر و دکمه مشاهده */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-bold text-red-600 flex items-center gap-1 group-hover:gap-2 transition-all">
                  <span>مشاهده محصولات</span>
                  <FontAwesomeIcon icon={faChevronLeft} className="text-[10px]" />
                </span>

                <div className="h-14 w-14 overflow-hidden rounded-xl bg-slate-50 p-1 flex items-center justify-center">
                  <img
                    src={cat.image}
                    alt=""
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dastehha;
