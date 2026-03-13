"use client";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import styles from "./FeatureStatement.module.css";
import { useRef, useEffect } from "react";

const FeatureStatement = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Smooth mouse move för texten
  const mouseX = useSpring(0, { stiffness: 50, damping: 20 });
  const mouseY = useSpring(0, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      mouseX.set((e.clientX / window.innerWidth - 0.5) * 50);
      mouseY.set((e.clientY / window.innerHeight - 0.5) * 50);
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, [mouseX, mouseY]);

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1.1, 0.9]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section ref={containerRef} className={styles.immersiveSection}>
      <motion.div style={{ scale, opacity }} className={styles.visualContainer}>
        <video autoPlay muted loop playsInline className={styles.bgVideo} src="/videos/showreel-clip.mp4" />
        <div className={styles.overlay} />
        
        {/* Vårt nya tech-lager! */}
        
      </motion.div>

      <div className={styles.content}>
        <motion.div style={{ x: mouseX, y: mouseY }} className={styles.massiveText}>
          <h2>TECH × ART</h2>
        </motion.div>

        <div className={styles.descriptionBox}>
          <motion.p 
            initial={{ opacity: 0 }} 
            whileInView={{ opacity: 1 }} 
            transition={{ delay: 0.5 }}
          >
            Vi raderar gränsen mellan <br />
            <strong>fantasi</strong> och <strong>funktion</strong>.
          </motion.p>
        </div>

        <motion.div 
          style={{ x: useTransform(mouseX, (v) => v * -1.2), y: useTransform(mouseY, (v) => v * -1.2) }} 
          className={styles.massiveTextRight}
        >
          <h2>EVOLUTION</h2>
        </motion.div>
      </div>
    </section>
  );
};

export default FeatureStatement;