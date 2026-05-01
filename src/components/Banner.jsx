import { Link } from "react-router";

const Banner = () => {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-20 text-center flex-grow">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-medium mb-8">
        <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
        Fast and reliable URL shortening
      </div>
      
      <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight max-w-4xl leading-tight mb-6">
        Shorten Your Links, <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
          Expand Your Reach
        </span>
      </h1>
      
      <p className="text-lg text-slate-500 max-w-2xl mb-10 leading-relaxed">
        A simple, fast, and secure way to shorten your long URLs. Track your link performance and manage them all in one beautiful dashboard.
      </p>
      
      <div className="flex items-center gap-4">
        <Link to="/register" className="px-8 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/30 hover:shadow-blue-600/40 hover:-translate-y-0.5">
          Get Started Free
        </Link>
        <Link to="/login" className="px-8 py-3 bg-white text-slate-700 font-medium rounded-xl border border-slate-200 hover:bg-slate-50 transition-all hover:-translate-y-0.5">
          Sign In
        </Link>
      </div>
      
      {/* Mockup Preview Area */}
      <div className="mt-20 w-full max-w-5xl rounded-2xl bg-white p-4 shadow-2xl border border-slate-100 flex flex-col overflow-hidden relative">
        <div className="flex items-center gap-2 mb-4 px-2">
          <div className="w-3 h-3 rounded-full bg-rose-400"></div>
          <div className="w-3 h-3 rounded-full bg-amber-400"></div>
          <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
        </div>
        <div className="h-64 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-center">
            <div className="flex flex-col gap-4 w-full max-w-2xl px-6">
              <div className="h-12 bg-white rounded-lg shadow-sm border border-slate-200 w-full flex items-center px-4">
                 <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                 <div className="ml-auto px-4 py-1.5 bg-blue-600 text-white rounded-md text-xs font-medium">Shorten</div>
              </div>
              <div className="h-16 bg-white rounded-lg shadow-sm border border-slate-200 w-full flex items-center justify-between p-4">
                <div className="flex flex-col gap-2">
                  <div className="h-3 bg-slate-800 rounded w-48"></div>
                  <div className="h-2 bg-slate-300 rounded w-64"></div>
                </div>
                <div className="px-3 py-1 bg-green-50 text-green-600 rounded text-xs">Active</div>
              </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
