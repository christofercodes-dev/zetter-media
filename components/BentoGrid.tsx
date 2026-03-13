"use client";
import { motion, Variants } from "framer-motion";
import Link from "next/link";
import styles from "./BentoGrid.module.css";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
  }
};

const BentoGrid = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className={styles.grid}
        >
          {/* 1. STORT VIDEO-CASE */}
          <motion.div variants={itemVariants} className={`${styles.card} ${styles.large} ${styles.videoCard}`}>
            <video autoPlay muted loop playsInline className={styles.videoBg}>
              <source src="/images/img2.jpg" type="image" />
            </video>
            <div className={styles.content}>
              <span className={styles.badge}>FILM</span>
              <h2 className={styles.title}>Volvo Recharge — Global Launch</h2>
            </div>
            <div className={styles.overlay} />
          </motion.div>

          {/* 2. STATISTIK / EFFEKT */}
          <motion.div variants={itemVariants} className={`${styles.card} ${styles.small} ${styles.blueGlow}`}>
            <span className={styles.label}>PRESTANDA</span>
            <div className={styles.stat}>99</div>
            <p>PageSpeed Score</p>
          </motion.div>

          {/* 3. TJÄNST: KOD */}
          <motion.div variants={itemVariants} className={`${styles.card} ${styles.small}`}>
            <span className={styles.label}>FULLSTACK UTVECKLING</span>
            <h3>Next.js Architecture</h3>
            <p className={styles.desc}>Blixtsnabb frontend för moderna varumärken.</p>
          </motion.div>

          {/* 4. DESIGN-BILD */}
          <motion.div 
            variants={itemVariants} 
            className={`${styles.card} ${styles.medium} ${styles.imageCard}`}
            style={{ backgroundImage: "url('/images/img2.jpg')" }}
          >
            <div className={styles.content}>
              <span className={styles.labelWhite}>UI/UX</span>
              <h3 className={styles.titleWhite}>Minimalistiska gränssnitt</h3>
            </div>
            <div className={styles.imageOverlay} />
          </motion.div>

          {/* 5. KONTAKT / PILL */}
          <motion.div 
            variants={itemVariants} 
            whileHover={{ scale: 0.99 }}
            className={`${styles.card} ${styles.pill}`}
          >
            <div className={styles.pillText}>
              <h3>Redo för nästa nivå?</h3>
              <p>Låt oss bygga något spektakulärt tillsammans.</p>
            </div>
            <Link href="contact">
            <div className={styles.arrowCircle}>→</div>

            </Link>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

export default BentoGrid;