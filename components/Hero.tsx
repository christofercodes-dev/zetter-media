"use client";
import { motion, useScroll, useTransform, Variants} from "framer-motion";
import styles from "./Hero.module.css";
import Link from "next/link";
import MagneticButton from "@/components/MagneticButton";

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 800], [0, 200]);
  const y2 = useTransform(scrollY, [0, 800], [0, -150]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  // Animation-variants för själva raderna
  const lineVariants: Variants = {
    initial: { y: "120%" },
    animate: (i: number) => ({
      y: 0,
      transition: {
        duration: 1.2,
        delay: 0.6 + i * 0.15, // Varje rad kommer lite efter den andra
        ease: [0.16, 1, 0.3, 1], // Den lyxiga Apple-easingen
      },
    }),
  };

  return (
    <section className={styles.wrapper}>
      <motion.div style={{ y: y1, opacity }} className={styles.glowBlue} />
      <motion.div style={{ y: y2, opacity }} className={styles.glowPurple} />

      <div className={styles.container}>
        <div className={styles.content}>
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className={styles.badge}
          >
            VIDEOGRAPHY | WEB DEVELOPMENT | PHOTOGRAPHY | EDITING
          </motion.span>

          {/* Rubrik med Masking */}
          <h1 className={styles.mainTitle}>
            <div className={styles.mask}>
              <motion.span 
                variants={lineVariants} 
                initial="initial" 
                animate="animate" 
                custom={0}
              >
                Vi bygger morgondagens
              </motion.span>
            </div>
            <div className={styles.mask}>
              <motion.span 
                variants={lineVariants} 
                initial="initial" 
                animate="animate" 
                custom={1}
                className={styles.gradientText}
              >
                visuella upplevelser.
              </motion.span>
            </div>
          </h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className={styles.subText}
          >
            Zetter Media förenar cinematisk kvalitet med modern teknik för att 
            lyfta ditt varumärke till nästa nivå.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.8 }}
            className={styles.actions}
          >
            <Link href="projects">
            <MagneticButton className={styles.primaryBtnWrapper}>
              <button className={styles.primaryBtnInner}>Våra projekt</button>
            </MagneticButton>
            </Link>
            

            <Link href="about">
            <MagneticButton className={styles.secondaryBtnWrapper}>
              <button className={styles.secondaryBtnInner}>
                Läs mer om oss <span className={styles.arrow}>→</span>
              </button>
            </MagneticButton>
            </Link>
            
          </motion.div>
        </div>
      </div>
      
      <motion.div 
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        style={{ opacity }}
        className={styles.scrollIndicator}
      />
    </section>
  );
};

export default Hero;