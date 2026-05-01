import { Link } from "react-router";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-white/70 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-lg">
          S
        </div>
        <Link to="/" className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          Shortner
        </Link>
      </div>

      <div className="flex items-center gap-6">
        <Link to="/" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
          Home
        </Link>
        <Link to="/dashboard" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
          Dashboard
        </Link>
      </div>

      <div className="flex items-center gap-4">
        <Link to="/login" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
          Log in
        </Link>
        <Link to="/register" className="text-sm font-medium px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md shadow-blue-600/20">
          Sign up
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;