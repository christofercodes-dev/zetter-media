"use client";
import { motion } from "framer-motion";
import styles from "./Projects.module.css";

const projects = [
  {
    title: "The Midnight Chase",
    category: "Commercial / Cinematic",
    image: "/images/img2.jpg", 
    year: "2024"
  },
  {
    title: "Digital Frontiers",
    category: "Tech / Brand Film",
    image: "/images/img2.jpg",
    year: "2023"
  },
  {
    title: "Urban Pulse",
    category: "Music Video / Motion",
    image: "/images/img2.jpg",
    year: "2024"
  }
];

export default function Projects() {
  return (
    <section className={styles.projectSection} id="work">
      <div className={styles.container}>
        <div className={styles.header}>
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className={styles.badge}
          >
            SELECTED WORK
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className={styles.title}
          >
            Utvalda <span className={styles.gradientText}>Projekt</span>
          </motion.h2>
        </div>

        <div className={styles.stack}>
          {projects.map((project, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true, margin: "-10%" }}
              className={styles.bigCard}
            >
              <div className={styles.imageWrapper}>
                {/* Själva bilden som zoomar lite vid hover */}
                <motion.div 
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.8 }}
                  className={styles.image}
                  style={{ backgroundImage: `url(${project.image})` }}
                />
                
                {/* Overlay som knyter ihop texten med bilden */}
                <div className={styles.overlay} />

                {/* Texten som ligger "i" kortet */}
                <div className={styles.cardContent}>
                  <div className={styles.meta}>
                    <span className={styles.category}>{project.category}</span>
                    <span className={styles.year}>{project.year}</span>
                  </div>
                  <h3 className={styles.projectTitle}>{project.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}