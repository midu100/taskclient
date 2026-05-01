import { Outlet } from "react-router";
import Navbar from "../components/Navbar";

const LayoutOne = () => {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900 font-sans">
      <Navbar />
      <main className="flex-grow flex flex-col">
        <Outlet />
      </main>
    </div>
  );
};

export default LayoutOne;