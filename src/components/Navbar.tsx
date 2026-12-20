"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { navLinks } from "@/constants";
import { ThemeToggle } from "@/components/ThemeToggle";
import { TigerMark } from "@/components/ConnectedMascot";
import styles from "./Navbar.module.css";

const Navbar = () => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isActiveLink = (href: string) =>
    href === pathname ||
    (href === "/home" && pathname === "/") ||
    (href === "/work" && pathname === "/work") ||
    (href === "/resume" && pathname === "/resume");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <nav className={styles.nav} aria-label="Primary navigation">
        <Link href="/new-home" className={styles.brand} onClick={closeMenu}>
          <span className={styles.brandMark} aria-hidden="true">
            <TigerMark />
          </span>
          <span>Priyanshu</span>
          <b aria-hidden="true">.</b>
        </Link>

        <div className={styles.desktopLinks}>
          <span className={styles.navLabel}>Index</span>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`${styles.navLink} ${isActiveLink(link.href) ? styles.active : ""}`}
              aria-current={isActiveLink(link.href) ? "page" : undefined}
            >
              {link.title}
            </Link>
          ))}
          <ThemeToggle className={styles.themeToggle} />
        </div>

        <div className={styles.mobileControls}>
          <ThemeToggle className={styles.themeToggle} />
          <button
            type="button"
            className={styles.menuButton}
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div id="mobile-navigation" className={styles.mobilePanel}>
          <div className={styles.mobilePanelHeader}>
            <span>Site index</span>
            <span>Priyanshu / 2026</span>
          </div>
          <div className={styles.mobileLinks}>
            {navLinks.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                className={`${styles.mobileLink} ${isActiveLink(link.href) ? styles.mobileActive : ""}`}
                onClick={closeMenu}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                {link.title}
                <ArrowUpRight aria-hidden="true" />
              </Link>
            ))}
          </div>
          <p className={styles.mobileNote}>
            Full-stack and DevOps engineering, from interface to infrastructure.
          </p>
        </div>
      )}
    </header>
  );
};

export default Navbar;
