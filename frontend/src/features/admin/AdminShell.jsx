import { Outlet } from "react-router-dom";
import Sidebar from "../../components/layout/Sidebar";
import useSidebar from "../../hooks/useSidebar";
export default function AdminShell() {
  const { collapsed } = useSidebar();
  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <Sidebar />
      <main
        className={`transition-all duration-300 min-h-screen ${collapsed ? "lg:ml-[82px]" : "lg:ml-[252px]"}`}
      >
        <div className="max-w-[1400px] mx-auto px-5 md:px-8 py-8 pt-20 lg:pt-9">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
