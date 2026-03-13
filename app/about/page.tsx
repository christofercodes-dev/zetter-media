"use client";
import { motion } from "framer-motion";
import styles from "./About.module.css";

export default function About() {
  return (
    <section className={styles.aboutSection} id="about">
      <div className={styles.container}>
        {/* Intro-del med stor typografi */}
        <div className={styles.intro}>
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className={styles.badge}
          >
            OUR STORY
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={styles.mainTitle}
          >
            Vi förenar teknisk precision med <br />
            <span className={styles.gradientText}>cinematiskt berättande.</span>
          </motion.h2>
        </div>

        {/* Filosofi-sektion med två kolumner */}
        <div className={styles.contentGrid}>
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className={styles.description}
          >
            <p>
              ZETTER MEDIA föddes ur passionen för att fånga det som inte kan sägas med ord. 
              Vi tror att varje varumärke har en unik rytm, och vårt jobb är att hitta den 
              och förstärka den genom bild, ljud och rörelse.
            </p>
            <p>
              Från första koncept till slutgiltig render arbetar vi nära våra klienter 
              för att skapa upplevelser som inte bara syns, utan känns.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className={styles.stats}
          >
            <div className={styles.statItem}>
              <span className={styles.statNumber}>100+</span>
              <span className={styles.statLabel}>Projekt färdigställda</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>10+</span>
              <span className={styles.statLabel}>Års erfarenhet</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>∞</span>
              <span className={styles.statLabel}>Passion för detaljer</span>
            </div>
          </motion.div>
        </div>

        {/* Studio Image / Team Placeholder */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className={styles.studioImageWrapper}
        >
          <div className={styles.studioImage}>
            <div className={styles.imageOverlay} />
            <div className={styles.studioTag}>MALMÖ BASED STUDIO</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}