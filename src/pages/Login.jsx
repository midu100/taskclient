import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { toast, Slide } from "react-toastify";
import { FaEye, FaEyeSlash, FaGoogle, FaGithub, FaFacebookF } from "react-icons/fa";
import { authServices } from "../api";
import InputField from "../components/common/InputField";
import Button from "../components/common/Button";

const Login = () => {
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

  const validate = () => {
    let tempErrors = {};
    if (!formData.email) tempErrors.email = "Email is required.";
    if (!formData.password) tempErrors.password = "Password is required.";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    
    setIsLoading(true);
    try {
      const res = await authServices.login(formData);
      // Backend automatically sets the X_AS-TOKEN cookie so we just show success
      
      toast.success(res.message || "Login successful!", {
        position: "top-center",
        autoClose: 2000,
        theme: "light",
        transition: Slide,
      });

      setTimeout(() => {
        navigate("/dashboard");
      }, 2000);
    } catch (error) {
      const errorMsg = error?.response?.data?.message || "Login failed";
      toast.error(errorMsg, {
        position: "top-center",
        autoClose: 5000,
        theme: "light",
        transition: Slide,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-[-20%] left-[20%] w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

      <div className="relative z-10 w-full max-w-md bg-white/80 backdrop-blur-xl rounded-3xl p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/50">
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-2xl shadow-lg mb-4">
            S
          </div>
          <h2 className="text-2xl font-bold text-slate-900">Welcome Back</h2>
          <p className="text-sm text-slate-500 mt-2">Please enter your details to sign in</p>
        </div>

        <form onSubmit={handleLogin} className="flex flex-col gap-5">
          <InputField
            label="Email Address"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
            error={errors.email}
          />

          <InputField
            label="Password"
            type={showPass ? "text" : "password"}
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="••••••••"
            error={errors.password}
            rightIcon={showPass ? <FaEyeSlash /> : <FaEye />}
            onRightIconClick={() => setShowPass(!showPass)}
          />

          <div className="flex justify-between items-center mt-1">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-slate-300" />
              <span className="text-xs text-slate-600">Remember me</span>
            </label>
            <Link to="#" className="text-xs font-medium text-blue-600 hover:text-blue-700">
              Forgot Password?
            </Link>
          </div>

          <Button
            type="submit"
            isLoading={isLoading}
            className="w-full py-3 rounded-xl mt-2"
          >
            {isLoading ? "Signing in..." : "Sign In"}
          </Button>
        </form>

        <div className="mt-8 flex items-center gap-4">
          <div className="h-px bg-slate-200 flex-1"></div>
          <span className="text-xs text-slate-400 font-medium uppercase">Or continue with</span>
          <div className="h-px bg-slate-200 flex-1"></div>
        </div>

        <div className="flex gap-3 mt-6">
          <Button variant="outline" className="flex-1 py-2.5 rounded-xl">
            <FaGoogle className="text-rose-500" />
          </Button>
          <Button variant="outline" className="flex-1 py-2.5 rounded-xl">
            <FaGithub className="text-slate-800" />
          </Button>
          <Button variant="outline" className="flex-1 py-2.5 rounded-xl">
            <FaFacebookF className="text-blue-600" />
          </Button>
        </div>

        <p className="text-center text-sm text-slate-600 mt-8">
          Don't have an account?{" "}
          <Link to="/register" className="text-blue-600 font-medium hover:underline">
            Sign up for free
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
