import "./nav.css";
import { Link } from "react-router-dom";
import {
  faHome,
  faCircleUser,
  faShoppingCart,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTableCells } from "@fortawesome/free-solid-svg-icons/faTableCells";
import { ROUTES } from "../../constants/routes";
import { useAuth } from "../../context/AuthContext";

export const Navbar2 = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="w-full bg-slate-100 max-lg:flex hidden fixed bottom-0 z-40 text-slate-600 border-t border-slate-200">
      <div className="w-[25%] text-center my-2 text-2xl">
        <Link to={isAuthenticated ? ROUTES.ADMIN_PRODUCTS : ROUTES.LOGIN}>
          <FontAwesomeIcon icon={faCircleUser} />
        </Link>
      </div>
      <div className="w-[25%] text-center my-2 text-2xl">
        <Link to={ROUTES.CATEGORIES}>
          <FontAwesomeIcon icon={faTableCells} />
        </Link>
      </div>
      <div className="w-[25%] text-center my-2 text-2xl">
        <Link to={ROUTES.CART}>
          <FontAwesomeIcon icon={faShoppingCart} />
        </Link>
      </div>
      <div className="w-[25%] text-center my-2 text-2xl">
        <Link to={ROUTES.HOME}>
          <FontAwesomeIcon icon={faHome} />
        </Link>
      </div>
    </div>
  );
};
