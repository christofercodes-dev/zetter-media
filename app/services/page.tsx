"use client";
import { motion } from "framer-motion";
import styles from "./Services.module.css";

const services = [
  {
    title: "Cinematic Production",
    desc: "Vi skapar visuella berättelser som fångar varumärkets själ genom avancerad lins-estetik och regi.",
    icon: "01"
  },
  {
    title: "Digital Experience",
    desc: "Design och utveckling som suddar ut gränsen mellan teknik och konst. Optimerat för framtiden.",
    icon: "02"
  },
  {
    title: "Motion Design",
    desc: "Dynamisk grafik och animationer som ger liv åt statiska koncept och förstärker budskapet.",
    icon: "03"
  }
];

export default function Services() {
  return (
    <section className={styles.servicesSection} id="services">
      <div className={styles.container}>
        <div className={styles.header}>
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className={styles.badge}
          >
            EXPERTISE
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className={styles.title}
          >
            Våra <span className={styles.gradientText}>Tjänster</span>
          </motion.h2>
        </div>

        <div className={styles.grid}>
          {services.map((service, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className={styles.card}
            >
              <span className={styles.cardNumber}>{service.icon}</span>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDesc}>{service.desc}</p>
              <div className={styles.cardGlow} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}