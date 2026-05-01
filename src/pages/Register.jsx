import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { toast, Slide } from "react-toastify";
import { FaEye, FaEyeSlash, FaGoogle, FaGithub, FaFacebookF } from "react-icons/fa";
import { authServices } from "../api";
import InputField from "../components/common/InputField";
import Button from "../components/common/Button";

const Register = () => {
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({ fullName: "", email: "", password: "" });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

  const validate = () => {
    let tempErrors = {};
    if (!formData.fullName) tempErrors.fullName = "Name is required.";
    if (!formData.email) tempErrors.email = "Email is required.";
    if (!formData.password) tempErrors.password = "Password is required.";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    
    setIsLoading(true);
    try {
      const res = await authServices.signup(formData);
      console.log(res)
      toast.success(res.message || "Registration successful!", {
        position: "top-center",
        autoClose: 2000,
        theme: "light",
        transition: Slide,
      });

      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (error) {
      const errorMsg = error?.response?.data?.message || "Registration failed";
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
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

      <div className="relative z-10 w-full max-w-md bg-white/80 backdrop-blur-xl rounded-3xl p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/50 my-10">
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-2xl shadow-lg mb-4">
            S
          </div>
          <h2 className="text-2xl font-bold text-slate-900">Create an Account</h2>
          <p className="text-sm text-slate-500 mt-2">Join us and start shortening your links</p>
        </div>

        <form onSubmit={handleRegister} className="flex flex-col gap-4">
          <InputField
            label="Full Name"
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="John Doe"
            error={errors.fullName}
          />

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

          <Button
            type="submit"
            isLoading={isLoading}
            className="w-full py-3 rounded-xl mt-4"
          >
            {isLoading ? "Creating account..." : "Sign Up"}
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
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 font-medium hover:underline">
            Sign in instead
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
