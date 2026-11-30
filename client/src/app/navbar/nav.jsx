import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faShoppingCart,
  faSearch,
  faBell,
  faShieldHalved,
} from "@fortawesome/free-solid-svg-icons";
import "./nav.css";
import Button from "../../shared/components/buttons/button";
import Input from "../../shared/components/input";
import { ROUTES } from "../../constants/routes";
import { useAuth } from "../../context/AuthContext";

const Navbar = () => {
  const [ishidden, setIsHidden] = useState(false);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setIsHidden(true);
      } else {
        setIsHidden(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`${
        ishidden ? "lg:h-[60px]" : "lg:h-[100px]"
      } h-[100px] transition-all duration-500 opacity-100 fixed w-full z-[40] bg-white h-auto`}
    >
      <div className="max-lg:hidden">
        <div className="w-full relative mt-3 flex bg-white z-[100] opacity-100">
          <div className="flex items-center gap-2 ml-4">
            <Link
              to={ROUTES.CART}
              className="flex items-center justify-center h-full text-xl px-3"
              title="سبد خرید"
            >
              <FontAwesomeIcon icon={faShoppingCart} />
            </Link>

            {isAuthenticated ? (
              <Link to={ROUTES.ADMIN_PRODUCTS}>
                <Button
                  variant="none"
                  size="sm"
                  className="border border-red-200 bg-red-50 rounded-[7px] px-3 py-2 text-xs text-red-600 hover:bg-red-100 gap-1.5"
                >
                  <FontAwesomeIcon icon={faShieldHalved} />
                  <span>پنل مدیریت</span>
                </Button>
              </Link>
            ) : (
              <Link to={ROUTES.LOGIN}>
                <Button
                  variant="none"
                  size="sm"
                  className="w-full border rounded-[7px] p-2 text-xs text-gray-700 hover:bg-gray-50"
                >
                  ورود | ثبت‌نام
                </Button>
              </Link>
            )}
          </div>

          <div className="flex absolute right-0">
            <div className="flex p-2 bg-slate-100 mr-2 z-[100] w-[500px] rounded-[19px]">
              <div className="w-[90%] bg-transparent">
                <Input
                  variant="transparent"
                  className="h-full text-end text-xs w-full"
                  type="text"
                  placeholder="جستجو"
                />
              </div>
              <div className="text-center grow">
                <FontAwesomeIcon icon={faSearch} />
              </div>
            </div>
            <Link to={ROUTES.HOME} className="shrink-0 flex items-center mr-3">
              <img
                src={`${import.meta.env.BASE_URL}digikala-logo.svg`}
                alt="دیجی‌کالا"
              />
            </Link>
          </div>
        </div>

        <div
          className={`${
            ishidden ? "close" : "open"
          } z-[1] w-full flex justify-end`}
        >
          <Link
            to={ROUTES.CATEGORY("super")}
            className="m-3 pt-2 text-xs text-slate-500 cursor-pointer hover:text-red-600"
          >
            سوپرمارکت
          </Link>
          <Link
            to={ROUTES.CATEGORY("mobile")}
            className="m-3 pt-2 text-xs text-slate-500 cursor-pointer hover:text-red-600"
          >
            موبایل
          </Link>
          <Link
            to={ROUTES.CATEGORY("laptop")}
            className="m-3 pt-2 text-xs text-slate-500 cursor-pointer hover:text-red-600"
          >
            لپ‌تاپ
          </Link>
          <Link
            to={ROUTES.CATEGORIES}
            className="m-3 pt-2 text-xs font-semibold text-slate-700 cursor-pointer hover:text-red-600"
          >
            دسته‌بندی کالاها
          </Link>
        </div>
      </div>

      <div className="h-full lg:hidden bg-slate-100 py-[15px]">
        <div className="flex flex-row-reverse">
          <div className="bg-white rounded-[30px] mx-[4%] border-2 w-[85%] flex flex-row-reverse">
            <FontAwesomeIcon
              className="m-2 pt-1 text-slate-300"
              icon={faSearch}
            />
            <p className="m-1 pt-2 text-xs text-slate-300">جستجو در</p>
            <img
              className="w-[90px] h-auto self-center"
              src={`${import.meta.env.BASE_URL}digikala-logo.svg`}
              alt="دیجی‌کالا"
            />
          </div>
          <div className="p-2 bg-white text-center border-2 rounded-[50%] w-[45px]">
            <FontAwesomeIcon className="text-lg" icon={faBell} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
