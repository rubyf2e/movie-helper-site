"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { APP_CONFIG } from "../services/constants";
import { MovieIcon, HamburgerIcon } from "./Icons";

const pages = [
  { href: "/", label: "首頁" },
  { href: "/popular", label: "熱門電影" },
  { href: "/coming-soon", label: "即將上映" },
  { href: "/search", label: "電影搜尋" },
  { href: "/watchlist", label: "待看清單" },
  { href: "/chat", label: "AI 聊天室" },
  { href: "/about", label: "關於我們" },
];

export default function HeaderNav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const appTitle = APP_CONFIG.REACT_APP_TITLE;

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header>
      <div className="header-inner">
        <Link className="logo" href="/" onClick={handleNavClick}>
          <span className="logo-icon">
            <MovieIcon />
          </span>
          <span className="logo-text">{appTitle}</span>
        </Link>

        <nav>
          <ul className={menuOpen ? "show" : ""}>
            {pages.map((page) => (
              <li key={page.href}>
                <Link
                  href={page.href}
                  className={pathname === page.href ? "active" : ""}
                  onClick={handleNavClick}
                >
                  {page.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          className="menu-toggle"
          type="button"
          aria-label="開啟選單"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((current) => !current)}
        >
          <HamburgerIcon isOpen={menuOpen} />
        </button>
      </div>
    </header>
  );
}
