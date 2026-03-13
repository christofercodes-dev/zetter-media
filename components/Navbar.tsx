"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import styles from "./Navbar.module.css";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Stäng menyn när man klickar på en länk
  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: "Projekt", href: "/projects" },
    { name: "Tjänster", href: "/services" },
    { name: "Om oss", href: "/about" },
  ];

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.container}>
        <Link href="/">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={styles.logo}
          >
            ZETTER <span>MEDIA.</span>
          </motion.div>
        </Link>

        {/* Desktop-länkar */}
        <div className={styles.links}>
          {navLinks.map((link, i) => (
            <Link key={link.name} href={link.href} className={styles.navLink}>
              {link.name}
              <span className={styles.underline} />
            </Link>
          ))}
        </div>

        <div className={styles.navActions}>
          <Link href="/contact" className={styles.desktopBtn}>
            <button className={styles.contactBtn}>Kontakt</button>
          </Link>

          {/* Hamburgarknapp */}
          <button 
            className={`${styles.hamburger} ${isOpen ? styles.hamburgerActive : ""}`} 
            onClick={toggleMenu}
            aria-label="Meny"
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Mobilmeny Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={styles.mobileMenu}
          >
            <div className={styles.mobileLinks}>
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link href={link.href} onClick={toggleMenu} className={styles.mobileNavLink}>
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <Link href="/contact" onClick={toggleMenu}>
                <button className={styles.mobileContactBtn}>Kontakt</button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;