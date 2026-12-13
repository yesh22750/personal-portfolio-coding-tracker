import { Icon } from "@iconify/react";
import { Link, useNavigate } from "react-router-dom";
import { NAV_ITEMS } from "../../utils/constants";
import SidebarItem from "./SidebarItem";
import useSidebar from "../../hooks/useSidebar";
import useAuth from "../../hooks/useAuth";
export default function Sidebar() {
  const { collapsed, setCollapsed, mobileOpen, setMobileOpen } = useSidebar(),
    { signOut } = useAuth(),
    nav = useNavigate();
  return (
    <>
      <aside
        className={`admin-rail hidden lg:flex ${collapsed ? "is-collapsed" : ""}`}
      >
        <div className="admin-brand">
          <Link to="/" className="admin-brand-mark">
            YA
          </Link>
          <span className={collapsed ? "hidden" : ""}>Yeshwanth A</span>
          <button
            onClick={() => setCollapsed(!collapsed)}
            aria-label="Collapse sidebar"
          >
            <Icon
              icon={
                collapsed
                  ? "solar:alt-arrow-right-linear"
                  : "solar:alt-arrow-left-linear"
              }
              width="18"
            />
          </button>
        </div>
        <div className="admin-nav-label">WORKSPACE</div>
        <div className="admin-nav">
          {NAV_ITEMS.map((item) => (
            <SidebarItem key={item.to} item={item} collapsed={collapsed} />
          ))}
        </div>
        <div className="admin-logout">
          <button
            className="sidebar-link w-full"
            onClick={() => {
              signOut();
              nav("/");
            }}
          >
            <Icon icon="solar:logout-2-linear" width="20" />
            <span className={collapsed ? "hidden" : ""}>Sign out</span>
          </button>
        </div>
      </aside>
      <div className="lg:hidden">
        <button
          onClick={() => setMobileOpen(true)}
          className="admin-mobile-trigger"
        >
          <Icon icon="solar:hamburger-menu-linear" />
        </button>
        {mobileOpen && (
          <div
            className="fixed inset-0 z-50 bg-[#173f37]/35"
            onClick={() => setMobileOpen(false)}
          >
            <div
              className="admin-mobile-panel"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setMobileOpen(false)}
                className="float-right"
              >
                <Icon icon="solar:close-circle-linear" />
              </button>
              <div className="font-bold display text-xl p-4">Yeshwanth A</div>
              {NAV_ITEMS.map((item) => (
                <div onClick={() => setMobileOpen(false)} key={item.to}>
                  <SidebarItem item={item} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
