import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Icon } from "@iconify/react";
const links = [
  ["Home", "/", "solar:home-2-bold-duotone"],
  ["About", "/about", "solar:user-circle-bold-duotone"],
  ["Projects", "/projects", "solar:case-round-bold-duotone"],
  ["Skills", "/skills", "solar:widget-5-bold-duotone"],
  ["Resume", "/resume", "solar:document-text-bold-duotone"],
  ["Coding", "/#coding", "solar:code-square-bold-duotone"],
  ["GitHub", "/dashboard/github", "mdi:github"],
  ["Contact", "/contact", "solar:letter-bold-duotone"],
];
export default function Navbar() {
  const loc = useLocation(),
    [open, setOpen] = useState(false);
  return (
    <>
      <aside className="portfolio-rail">
        <Link to="/" className="brand-mark">
          <span>YA</span>
          <b>Yeshwanth A</b>
        </Link>
        <nav className="rail-nav">
          {links.map(([label, to, icon]) => (
            <Link
              key={label}
              to={to}
              onClick={() => setOpen(false)}
              className={`rail-link ${loc.pathname === to || (label === "Home" && loc.pathname === "/") ? "active" : ""}`}
            >
              <Icon icon={icon} width="20" />
              <span>{label}</span>
            </Link>
          ))}
        </nav>
        <div className="rail-bottom">
          <span className="availability-dot" /> Available for opportunities
        </div>
        <div className="rail-copy">
          © {new Date().getFullYear()} Yeshwanth A
        </div>
      </aside>
      <header className="mobile-topbar">
        <Link to="/" className="brand-mark">
          <span>YA</span>
          <b>Yeshwanth A</b>
        </Link>
        <button onClick={() => setOpen(!open)} aria-label="Toggle navigation">
          <Icon
            icon={
              open ? "solar:close-circle-linear" : "solar:hamburger-menu-linear"
            }
            width="25"
          />
        </button>
      </header>
      {open && (
        <div className="mobile-menu">
          {links.map(([label, to, icon]) => (
            <Link key={label} to={to} onClick={() => setOpen(false)}>
              <Icon icon={icon} width="19" />
              {label}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
