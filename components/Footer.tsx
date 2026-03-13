"use client";
import { motion } from "framer-motion";
import styles from "./Footer.module.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* En stor, dramatisk sektion för att stänga sajten */}
       

        <div className={styles.divider} />

        <div className={styles.bottomBar}>
          <div className={styles.brandSide}>
            <p className={styles.logo}>ZETTER <span>MEDIA.</span></p>
            <p className={styles.tagline}>Cinematic Excellence × Tech Forward</p>
          </div>
          
          <div className={styles.legalSide}>
            <div className={styles.links}>
              <a href="#">Instagram</a>
              <a href="#">LinkedIn</a>
              <a href="mailto:hello@zetter.se">hello@zettermedia.se</a>
            </div>
            <p className={styles.copyright}>
              © {currentYear} — Utvecklat med passion i Skåne
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;