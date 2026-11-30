import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import { userService } from "../../../api/userService";
import { ROUTES } from "../../../constants/routes";
import { validateLoginInput } from "../utils/loginValidator";
import Button from "../../../shared/components/buttons/button";
import Input from "../../../shared/components/input";

function Login() {
  const { login } = useAuth();
  const [inputValue, setInputValue] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTarget = location.state?.from?.pathname || ROUTES.HOME;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const validation = validateLoginInput(inputValue);
    if (!validation.isValid) {
      setError(validation.error);
      return;
    }

    try {
      setIsLoading(true);
      const trimmed = inputValue.trim();
      login(trimmed);

      if (validation.type === "phone") {
        userService.registerOrGet(trimmed).catch(() => {});
      }

      setInputValue("");
      navigate(redirectTarget, { replace: true });
    } catch (err) {
      setError("خطا در ورود. لطفاً دوباره تلاش کنید");
      console.error("Login error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full lg:w-[500px] bg-white rounded-xl shadow-lg p-6 md:p-8">
        {/* لوگو */}
        <div className="flex justify-center mb-6">
          <Link to={ROUTES.HOME}>
            <img
              src={`${import.meta.env.BASE_URL}digikala-logo.svg`}
              alt="دیجی‌کالا"
              className="h-8"
            />
          </Link>
        </div>

        {/* عنوان */}
        <h2 className="text-end text-xl md:text-2xl font-bold text-gray-800 mb-2">
          ورود یا ثبت‌نام در دیجی‌کالا
        </h2>
        <p className="text-end text-sm text-gray-500 mb-6">
          لطفا شماره موبایل یا ایمیل خود را وارد کنید
        </p>

        {/* پیام خطا */}
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-600 text-sm text-right">{error}</p>
          </div>
        )}

        {/* فرم */}
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <Input
              variant="default"
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="شماره موبایل یا پست الکترونیک"
              className="w-full px-4 py-3 rounded-lg text-right"
              disabled={isLoading}
              required
            />
          </div>

          <Button
            type="submit"
            variant="danger"
            size="lg"
            disabled={isLoading}
            className="w-full font-bold"
          >
            {isLoading ? "در حال ورود..." : "ورود به دیجی‌کالا"}
          </Button>
        </form>

        {/* بازگشت و شرایط */}
        <div className="mt-6 text-center space-y-3">
          <p className="text-xs text-gray-400">
            ورود شما به معنای پذیرش{" "}
            <span className="text-red-600">شرایط دیجی‌کالا</span> و{" "}
            <span className="text-red-600">قوانین حریم خصوصی</span> است
          </p>
          <Link
            to={ROUTES.HOME}
            className="inline-block text-xs font-medium text-slate-500 hover:text-red-600 transition-colors"
          >
            بازگشت به صفحه اصلی فروشگاه
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
