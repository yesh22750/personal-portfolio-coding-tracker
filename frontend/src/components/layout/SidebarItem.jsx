import { NavLink } from "react-router-dom";
import { Icon } from "@iconify/react";
export default function SidebarItem({ item, collapsed }) {
  return (
    <NavLink
      end={item.to === "/dashboard"}
      to={item.to}
      title={collapsed ? item.label : undefined}
      className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}
    >
      <Icon icon={item.icon} width="20" />
      <span
        className={`transition-all duration-200 ${collapsed ? "w-0 opacity-0 overflow-hidden" : "opacity-100"}`}
      >
        {item.label}
      </span>
    </NavLink>
  );
}
