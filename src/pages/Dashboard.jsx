import { useEffect, useState } from "react";
import { authServices } from "../api";
import { Link, useNavigate } from "react-router";
import InputField from "../components/common/InputField";
import Button from "../components/common/Button";

const Dashboard = () => {
  const [urls, setUrls] = useState([]);
  const [newUrl, setNewUrl] = useState("");
  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProfile();
    fetchUrls();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await authServices.getProfile();
      setProfile(res.data);
    } catch (error) {
      console.error(error);
      navigate("/login"); // Redirect if not authenticated
    }
  };

  const fetchUrls = async () => {
    // Mock local data until server API is ready
    const localData = [
      { shortId: "ex123", redirectUrl: "https://example.com", visitHistory: [1, 2, 3] }
    ];
    setUrls(localData);
  };

  const handleShorten = async (e) => {
    e.preventDefault();
    if (!newUrl) return;
    setIsLoading(true);
    
    // Simulate API delay
    setTimeout(() => {
      const newShortLink = {
        shortId: Math.random().toString(36).substring(2, 7),
        redirectUrl: newUrl,
        visitHistory: []
      };
      setUrls([newShortLink, ...urls]);
      setNewUrl("");
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8 font-sans w-full">
      <div className="max-w-5xl mx-auto flex flex-col gap-8">
        
        {/* Header */}
        <div className="flex items-center justify-between bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-xl">
              {profile?.name?.charAt(0) || "U"}
            </div>
            <div className="flex flex-col">
              <h2 className="text-xl font-bold text-slate-800">Welcome back, {profile?.name || "User"}</h2>
              <p className="text-sm text-slate-500">Here's an overview of your links.</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
             <Link to="/" className="px-4 py-2 text-sm font-medium text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200 transition">
                Home
             </Link>
             <Button variant="danger" className="px-4 py-2 rounded-lg text-sm">
               Logout
             </Button>
          </div>
        </div>

        {/* Shorten Input */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
           <h3 className="text-lg font-bold text-slate-800 mb-4">Create New Short Link</h3>
           <form onSubmit={handleShorten} className="flex flex-col sm:flex-row gap-4 items-start">
             <InputField
                type="url"
                value={newUrl}
                onChange={(e) => setNewUrl(e.target.value)}
                placeholder="Paste your long URL here (e.g., https://example.com/very/long/path)"
                required={true}
                className="flex-1"
             />
             <Button
               type="submit"
               isLoading={isLoading}
               className="px-8 h-[46px] rounded-xl whitespace-nowrap"
             >
               {isLoading ? "Shortening..." : "Shorten URL"}
             </Button>
           </form>
        </div>

        {/* Links List */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col gap-6">
           <h3 className="text-lg font-bold text-slate-800">Your Recent Links</h3>
           
           {urls.length === 0 ? (
             <div className="flex flex-col items-center justify-center py-12 text-slate-400">
                <div className="w-16 h-16 mb-4 bg-slate-100 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                </div>
                <p>No links found. Create your first short link above!</p>
             </div>
           ) : (
             <div className="flex flex-col gap-4">
               {urls.map((item, index) => (
                 <div key={index} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition">
                    <div className="flex flex-col gap-1 truncate sm:max-w-[60%]">
                       <a href={import.meta.env.VITE_API_BASE_URL + "/" + item.shortId} target="_blank" rel="noreferrer" className="text-blue-600 font-medium hover:underline flex items-center gap-2">
                         {window.location.origin}/{item.shortId}
                         <svg className="w-4 h-4 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                         </svg>
                       </a>
                       <p className="text-sm text-slate-500 truncate" title={item.redirectUrl}>{item.redirectUrl}</p>
                    </div>
                    <div className="flex items-center gap-4 mt-4 sm:mt-0">
                       <div className="flex flex-col items-center sm:items-end">
                         <span className="text-xs text-slate-400 uppercase font-bold tracking-wider">Clicks</span>
                         <span className="text-lg font-bold text-slate-700">{item.visitHistory?.length || 0}</span>
                       </div>
                       <Button variant="icon" className="w-10 h-10 p-0 rounded-lg" title="Copy to clipboard">
                         <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                         </svg>
                       </Button>
                    </div>
                 </div>
               ))}
             </div>
           )}
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
